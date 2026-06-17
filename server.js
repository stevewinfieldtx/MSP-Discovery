require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const { stringify } = require('csv-stringify/sync');

const app = express();
app.use(cors());
app.use(express.json());

// PostgreSQL on Railway
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

// Import scrapers
const peLoader = require('./src/scrapers/pe-loader');
const googleMaps = require('./src/scrapers/google-maps');
const certTransparency = require('./src/scrapers/cert-transparency');
const webScraper = require('./src/scrapers/web-scraper');
const jobBoards = require('./src/scrapers/job-boards');

// ============================================================
// ROOT & HEALTH
// ============================================================

app.get('/', async (req, res) => {
  let dbStatus = 'disconnected';
  let mspCount = 0;
  try {
    const { rows } = await pool.query('SELECT COUNT(*) AS count FROM msps WHERE is_duplicate = false');
    mspCount = parseInt(rows[0].count);
    dbStatus = 'connected';
  } catch (e) { dbStatus = 'error: ' + e.message; }

  res.json({
    service: 'MSP Discovery Engine',
    version: '1.0.0',
    database: dbStatus,
    msps_in_database: mspCount,
    endpoints: {
      discovery: {
        'POST /api/discover/pe-map': 'Load 103 PE-owned MSPs (instant)',
        'POST /api/discover/google-maps': 'Search one city {city, state, query}',
        'POST /api/discover/google-maps/batch': 'Search multiple cities {cities: [{city,state}]}',
        'POST /api/discover/job-boards': 'Search job postings {keywords, location}',
        'POST /api/discover/vendor-directory': 'Scrape partner page {url, vendor_name}',
        'POST /api/discover/cert-transparency': 'Search crt.sh {organization}',
        'POST /api/msps': 'Add MSPs manually (array or single)',
      },
      read: {
        'GET /api/stats': 'Dashboard stats + recent runs',
        'GET /api/msps': 'List MSPs ?category=&state=&confidence=&search=&limit=&offset=',
        'GET /api/export': 'Export CSV ?category=&state=&confidence=',
        'GET /api/runs': 'Discovery run history',
      }
    }
  });
});

// ============================================================
// CORE: Insert MSP with dedup
// ============================================================
async function insertMSP(mspData) {
  const domainNorm = (mspData.domain || '').toLowerCase().replace('www.', '').replace(/https?:\/\//, '').trim();
  const nameNorm = (mspData.name || '').toLowerCase().trim();

  if (!nameNorm) return { action: 'skipped' };

  // Check for existing by normalized domain or name
  let existing = null;
  if (domainNorm) {
    const { rows } = await pool.query(
      'SELECT id, discovery_strategies, discovery_sources FROM msps WHERE domain_normalized = $1 LIMIT 1',
      [domainNorm]
    );
    if (rows.length) existing = rows[0];
  }

  if (!existing) {
    const { rows } = await pool.query(
      'SELECT id, discovery_strategies, discovery_sources FROM msps WHERE name_normalized = $1 LIMIT 1',
      [nameNorm]
    );
    if (rows.length) existing = rows[0];
  }

  if (existing) {
    // Merge new strategy/source into existing record
    const strats = existing.discovery_strategies || [];
    const sources = existing.discovery_sources || [];
    if (mspData.strategy_id && !strats.includes(mspData.strategy_id)) strats.push(mspData.strategy_id);
    if (mspData.source_name && !sources.includes(mspData.source_name)) sources.push(mspData.source_name);

    await pool.query(
      'UPDATE msps SET discovery_strategies = $1, discovery_sources = $2, updated_at = NOW() WHERE id = $3',
      [strats, sources, existing.id]
    );
    return { action: 'updated', id: existing.id };
  }

  // Insert new
  const { rows } = await pool.query(`
    INSERT INTO msps (name, domain, website, phone, address, city, state, country,
      category, confidence, pe_parent, pe_sponsor, pe_acquisition_date,
      employee_count, tools_detected, verticals, discovery_strategies, discovery_sources)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18)
    RETURNING id
  `, [
    mspData.name,
    mspData.domain || null,
    mspData.website || null,
    mspData.phone || null,
    mspData.address || null,
    mspData.city || null,
    mspData.state || null,
    mspData.country || 'US',
    mspData.category || 'traditional_msp',
    mspData.confidence || 'medium',
    mspData.pe_parent || null,
    mspData.pe_sponsor || null,
    mspData.pe_acquisition_date || null,
    mspData.employee_count || null,
    mspData.tools_detected || [],
    mspData.verticals || [],
    mspData.strategy_id ? [mspData.strategy_id] : [],
    mspData.source_name ? [mspData.source_name] : [],
  ]);

  return { action: 'inserted', id: rows[0].id };
}

// ============================================================
// API ROUTES
// ============================================================

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'msp-discovery-engine', version: '1.0.0' });
});

// Dashboard stats
app.get('/api/stats', async (req, res) => {
  try {
    const { rows: [stats] } = await pool.query(`
      SELECT
        COUNT(*) FILTER (WHERE NOT is_duplicate) AS total_unique,
        COUNT(*) FILTER (WHERE NOT is_duplicate AND category = 'traditional_msp') AS traditional,
        COUNT(*) FILTER (WHERE NOT is_duplicate AND category = 'pe_subsidiary') AS pe_subsidiary,
        COUNT(*) FILTER (WHERE NOT is_duplicate AND category = 'datacenter_msp') AS datacenter,
        COUNT(*) FILTER (WHERE NOT is_duplicate AND category = 'copier_msp') AS copier,
        COUNT(*) FILTER (WHERE NOT is_duplicate AND category = 'telecom_msp') AS telecom,
        COUNT(*) FILTER (WHERE NOT is_duplicate AND confidence = 'high') AS high_confidence,
        COUNT(DISTINCT pe_parent) FILTER (WHERE pe_parent IS NOT NULL AND NOT is_duplicate) AS pe_platforms,
        COUNT(DISTINCT state) FILTER (WHERE NOT is_duplicate) AS states_covered
      FROM msps
    `);
    const { rows: runs } = await pool.query(
      'SELECT * FROM discovery_runs ORDER BY created_at DESC LIMIT 10'
    );
    res.json({ stats, recent_runs: runs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// List MSPs with filters
app.get('/api/msps', async (req, res) => {
  try {
    const { category, state, confidence, pe_parent, search, limit = 100, offset = 0 } = req.query;
    const conditions = ['is_duplicate = false'];
    const params = [];
    let idx = 1;

    if (category) { conditions.push(`category = $${idx++}`); params.push(category); }
    if (state) { conditions.push(`state = $${idx++}`); params.push(state); }
    if (confidence) { conditions.push(`confidence = $${idx++}`); params.push(confidence); }
    if (pe_parent) { conditions.push(`pe_parent = $${idx++}`); params.push(pe_parent); }
    if (search) { conditions.push(`(name ILIKE $${idx} OR domain ILIKE $${idx} OR city ILIKE $${idx})`); params.push(`%${search}%`); idx++; }

    const where = conditions.join(' AND ');
    const countResult = await pool.query(`SELECT COUNT(*) FROM msps WHERE ${where}`, params);
    
    params.push(parseInt(limit), parseInt(offset));
    const { rows } = await pool.query(
      `SELECT * FROM msps WHERE ${where} ORDER BY created_at DESC LIMIT $${idx++} OFFSET $${idx++}`,
      params
    );

    res.json({ msps: rows, total: parseInt(countResult.rows[0].count) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Export to CSV
app.get('/api/export', async (req, res) => {
  try {
    const { category, state, confidence, min_revenue } = req.query;
    const conditions = ['is_duplicate = false'];
    const params = [];
    let idx = 1;

    if (category) { conditions.push(`category = $${idx++}`); params.push(category); }
    if (state) { conditions.push(`state = $${idx++}`); params.push(state); }
    if (confidence) { conditions.push(`confidence = $${idx++}`); params.push(confidence); }

    const { rows } = await pool.query(
      `SELECT * FROM msps WHERE ${conditions.join(' AND ')} ORDER BY name`,
      params
    );

    const csv = stringify(rows.map(m => ({
      name: m.name, domain: m.domain, website: m.website, phone: m.phone,
      city: m.city, state: m.state, category: m.category, confidence: m.confidence,
      pe_parent: m.pe_parent || '', pe_sponsor: m.pe_sponsor || '',
      employee_count: m.employee_count || '',
      tools: (m.tools_detected || []).join('; '),
      sources: (m.discovery_sources || []).join('; '),
    })), { header: true });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=msp_export.csv');
    res.send(csv);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// DISCOVERY ENDPOINTS
// ============================================================

app.post('/api/discover/pe-map', async (req, res) => {
  try {
    const run = await startRun(1, 'PE Platform Mapping', 'pe-data-loader');
    const results = await peLoader.load(insertMSP);
    await completeRun(run.id, results.inserted, results.total);
    res.json({ success: true, ...results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/discover/google-maps', async (req, res) => {
  try {
    const { city, state, query = 'managed IT services' } = req.body;
    if (!city || !state) return res.status(400).json({ error: 'city and state required' });
    const run = await startRun(4, 'Google Business Mining', `gmaps:${city},${state}`);
    const results = await googleMaps.search(city, state, query, insertMSP);
    await completeRun(run.id, results.inserted, results.total);
    res.json({ success: true, ...results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/discover/google-maps/batch', async (req, res) => {
  try {
    const { cities } = req.body;
    if (!cities || !cities.length) return res.status(400).json({ error: 'cities array required' });
    const allResults = { total: 0, inserted: 0, updated: 0, cities_processed: 0 };
    for (const loc of cities) {
      const run = await startRun(4, 'Google Business Mining', `gmaps:${loc.city},${loc.state}`);
      const results = await googleMaps.search(loc.city, loc.state, 'managed IT services', insertMSP);
      await completeRun(run.id, results.inserted, results.total);
      allResults.total += results.total;
      allResults.inserted += results.inserted;
      allResults.updated += (results.updated || 0);
      allResults.cities_processed++;
    }
    res.json({ success: true, ...allResults });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/discover/cert-transparency', async (req, res) => {
  try {
    const { organization } = req.body;
    if (!organization) return res.status(400).json({ error: 'organization required' });
    const run = await startRun(8, 'Cert Transparency', `crt.sh:${organization}`);
    const results = await certTransparency.search(organization, insertMSP);
    await completeRun(run.id, results.inserted, results.total);
    res.json({ success: true, ...results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/discover/vendor-directory', async (req, res) => {
  try {
    const { url, vendor_name } = req.body;
    if (!url) return res.status(400).json({ error: 'url required' });
    const run = await startRun(2, 'Vendor Partner Locator', `web:${vendor_name || url}`);
    const results = await webScraper.scrapePartnerDirectory(url, vendor_name, insertMSP);
    await completeRun(run.id, results.inserted, results.total);
    res.json({ success: true, ...results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/discover/job-boards', async (req, res) => {
  try {
    const { keywords = ['ConnectWise', 'NOC Technician'], location } = req.body;
    const run = await startRun(3, 'Job Board Reverse Lookup', `jobs:${keywords.join(',')}`);
    const results = await jobBoards.search(keywords, location, insertMSP);
    await completeRun(run.id, results.inserted, results.total);
    res.json({ success: true, ...results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Manual add
app.post('/api/msps', async (req, res) => {
  try {
    const msps = Array.isArray(req.body) ? req.body : [req.body];
    const results = { inserted: 0, updated: 0, errors: 0 };
    for (const msp of msps) {
      const result = await insertMSP(msp);
      if (result.action === 'inserted') results.inserted++;
      else if (result.action === 'updated') results.updated++;
      else results.errors++;
    }
    res.json({ success: true, ...results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/runs', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM discovery_runs ORDER BY created_at DESC LIMIT 50');
    res.json({ runs: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// Helpers
// ============================================================
async function startRun(strategyId, strategyName, sourceName) {
  const { rows } = await pool.query(
    `INSERT INTO discovery_runs (strategy_id, strategy_name, source_name, status, started_at)
     VALUES ($1, $2, $3, 'running', NOW()) RETURNING *`,
    [strategyId, strategyName, sourceName]
  );
  return rows[0];
}

async function completeRun(runId, newCount, totalCount) {
  await pool.query(
    `UPDATE discovery_runs SET status = 'complete', msps_found = $1, msps_new = $2, completed_at = NOW() WHERE id = $3`,
    [totalCount, newCount, runId]
  );
}

// Auto-run migration on startup
async function initDB() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS msps (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        domain TEXT,
        website TEXT,
        phone TEXT,
        address TEXT,
        city TEXT,
        state TEXT,
        country TEXT DEFAULT 'US',
        category TEXT DEFAULT 'traditional_msp',
        confidence TEXT DEFAULT 'medium',
        msp_confirmed BOOLEAN DEFAULT false,
        pe_parent TEXT,
        pe_sponsor TEXT,
        pe_acquisition_date TEXT,
        employee_count INTEGER,
        revenue_estimate TEXT,
        tools_detected TEXT[] DEFAULT '{}',
        verticals TEXT[] DEFAULT '{}',
        discovery_strategies INTEGER[] DEFAULT '{}',
        discovery_sources TEXT[] DEFAULT '{}',
        domain_normalized TEXT,
        name_normalized TEXT,
        dedup_hash TEXT,
        is_duplicate BOOLEAN DEFAULT false,
        duplicate_of INTEGER REFERENCES msps(id),
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS discovery_runs (
        id SERIAL PRIMARY KEY,
        strategy_id INTEGER NOT NULL,
        strategy_name TEXT NOT NULL,
        source_name TEXT NOT NULL,
        status TEXT DEFAULT 'pending',
        msps_found INTEGER DEFAULT 0,
        msps_new INTEGER DEFAULT 0,
        error_message TEXT,
        config JSONB,
        started_at TIMESTAMPTZ,
        completed_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE INDEX IF NOT EXISTS idx_msps_domain ON msps(domain_normalized);
      CREATE INDEX IF NOT EXISTS idx_msps_name ON msps(name_normalized);
      CREATE INDEX IF NOT EXISTS idx_msps_category ON msps(category);
      CREATE INDEX IF NOT EXISTS idx_msps_state ON msps(state);
      CREATE INDEX IF NOT EXISTS idx_msps_pe ON msps(pe_parent);
      CREATE INDEX IF NOT EXISTS idx_msps_dedup ON msps(is_duplicate);
    `);

    // Add normalize trigger
    await pool.query(`
      CREATE OR REPLACE FUNCTION normalize_msp() RETURNS TRIGGER AS $$
      BEGIN
        NEW.domain_normalized := LOWER(TRIM(REPLACE(REPLACE(COALESCE(NEW.domain, ''), 'www.', ''), 'https://', '')));
        NEW.name_normalized := LOWER(TRIM(COALESCE(NEW.name, '')));
        NEW.dedup_hash := MD5(NEW.domain_normalized || '|' || NEW.name_normalized);
        NEW.updated_at := NOW();
        RETURN NEW;
      END;
      $$ LANGUAGE plpgsql;

      DROP TRIGGER IF EXISTS trg_normalize_msp ON msps;
      CREATE TRIGGER trg_normalize_msp
      BEFORE INSERT OR UPDATE ON msps
      FOR EACH ROW EXECUTE FUNCTION normalize_msp();
    `);

    console.log('Database initialized');
  } catch (err) {
    console.error('DB init error:', err.message);
  }
}

// ============================================================
// Start
// ============================================================
const PORT = process.env.PORT || 3000;
initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`MSP Discovery Engine running on port ${PORT}`);
  });
});
