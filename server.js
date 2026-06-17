require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { Pool } = require('pg');
const { stringify } = require('csv-stringify/sync');
const Orchestrator = require('./src/orchestrator');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

// ============================================================
// CORE: Insert MSP with dedup
// ============================================================
async function insertMSP(mspData) {
  const domainNorm = (mspData.domain || '').toLowerCase().replace('www.', '').replace(/https?:\/\//, '').trim();
  const nameNorm = (mspData.name || '').toLowerCase().trim();
  if (!nameNorm) return { action: 'skipped' };

  let existing = null;
  if (domainNorm) {
    const { rows } = await pool.query('SELECT id, discovery_strategies, discovery_sources FROM msps WHERE domain_normalized = $1 LIMIT 1', [domainNorm]);
    if (rows.length) existing = rows[0];
  }
  if (!existing) {
    const { rows } = await pool.query('SELECT id, discovery_strategies, discovery_sources FROM msps WHERE name_normalized = $1 LIMIT 1', [nameNorm]);
    if (rows.length) existing = rows[0];
  }

  if (existing) {
    const strats = existing.discovery_strategies || [];
    const sources = existing.discovery_sources || [];
    if (mspData.strategy_id && !strats.includes(mspData.strategy_id)) strats.push(mspData.strategy_id);
    if (mspData.source_name && !sources.includes(mspData.source_name)) sources.push(mspData.source_name);
    await pool.query('UPDATE msps SET discovery_strategies=$1, discovery_sources=$2, updated_at=NOW() WHERE id=$3', [strats, sources, existing.id]);
    return { action: 'updated', id: existing.id };
  }

  const { rows } = await pool.query(`
    INSERT INTO msps (name,domain,website,phone,address,city,state,country,category,confidence,pe_parent,pe_sponsor,pe_acquisition_date,employee_count,tools_detected,verticals,discovery_strategies,discovery_sources)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18) RETURNING id`,
    [mspData.name, mspData.domain||null, mspData.website||null, mspData.phone||null, mspData.address||null,
     mspData.city||null, mspData.state||null, mspData.country||'US', mspData.category||'traditional_msp',
     mspData.confidence||'medium', mspData.pe_parent||null, mspData.pe_sponsor||null, mspData.pe_acquisition_date||null,
     mspData.employee_count||null, mspData.tools_detected||[], mspData.verticals||[],
     mspData.strategy_id?[mspData.strategy_id]:[], mspData.source_name?[mspData.source_name]:[]]);
  return { action: 'inserted', id: rows[0].id };
}

async function logRun(stratId, stratName, source, newCount, totalCount) {
  await pool.query(
    `INSERT INTO discovery_runs (strategy_id,strategy_name,source_name,status,msps_found,msps_new,started_at,completed_at)
     VALUES ($1,$2,$3,'complete',$4,$5,NOW(),NOW())`,
    [stratId, stratName, source, totalCount, newCount]);
}

// ============================================================
// ORCHESTRATOR
// ============================================================
const orchestrator = new Orchestrator(pool, insertMSP, logRun);

// ============================================================
// API: Discovery Control
// ============================================================
app.get('/api/discover/strategies', (req, res) => {
  res.json({ strategies: orchestrator.getStrategies() });
});

app.post('/api/discover/start', (req, res) => {
  const { strategies } = req.body || {};
  const ids = strategies || [1, 4, 3, 8]; // default: all
  if (orchestrator.running) return res.json({ status: 'already_running', ...orchestrator.getStatus() });
  orchestrator.start(ids);
  res.json({ status: 'started', strategies: ids, ...orchestrator.getStatus() });
});

app.post('/api/discover/stop', (req, res) => {
  orchestrator.stop();
  res.json({ status: 'stopped', ...orchestrator.getStatus() });
});

app.post('/api/discover/skip', (req, res) => {
  orchestrator.skip();
  res.json({ status: 'skipped', ...orchestrator.getStatus() });
});

app.get('/api/discover/status', (req, res) => {
  res.json(orchestrator.getStatus());
});

// Manual single-strategy triggers still available
app.post('/api/discover/pe-map', async (req, res) => {
  try {
    const peLoader = require('./src/scrapers/pe-loader');
    const results = await peLoader.load(insertMSP);
    await logRun(1, 'PE Platform Mapping', 'pe-data-loader', results.inserted, results.total);
    res.json({ success: true, ...results });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/discover/google-maps', async (req, res) => {
  try {
    const { city, state, query = 'managed IT services' } = req.body;
    if (!city || !state) return res.status(400).json({ error: 'city and state required' });
    const googleMaps = require('./src/scrapers/google-maps');
    const results = await googleMaps.search(city, state, query, insertMSP);
    await logRun(4, 'Google Business Mining', `gmaps:${city},${state}`, results.inserted, results.total);
    res.json({ success: true, ...results });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/discover/job-boards', async (req, res) => {
  try {
    const { keywords = ['ConnectWise', 'NOC Technician'], location } = req.body;
    const jb = require('./src/scrapers/job-boards');
    const results = await jb.search(keywords, location, insertMSP);
    await logRun(3, 'Job Board Reverse Lookup', `jobs:${keywords.join(',')}`, results.inserted, results.total);
    res.json({ success: true, ...results });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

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
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ============================================================
// API: Read & Export
// ============================================================
app.get('/api/health', (req, res) => res.json({ status: 'ok', version: '1.0.0', discovery: orchestrator.running ? 'running' : 'idle' }));

app.get('/api/stats', async (req, res) => {
  try {
    const { rows: [s] } = await pool.query(`SELECT
      COUNT(*) FILTER (WHERE NOT is_duplicate) AS total_unique,
      COUNT(*) FILTER (WHERE NOT is_duplicate AND category='traditional_msp') AS traditional,
      COUNT(*) FILTER (WHERE NOT is_duplicate AND category='pe_subsidiary') AS pe_subsidiary,
      COUNT(*) FILTER (WHERE NOT is_duplicate AND category='datacenter_msp') AS datacenter,
      COUNT(*) FILTER (WHERE NOT is_duplicate AND category='copier_msp') AS copier,
      COUNT(*) FILTER (WHERE NOT is_duplicate AND category='telecom_msp') AS telecom,
      COUNT(*) FILTER (WHERE NOT is_duplicate AND confidence='high') AS high_confidence,
      COUNT(DISTINCT pe_parent) FILTER (WHERE pe_parent IS NOT NULL AND NOT is_duplicate) AS pe_platforms,
      COUNT(DISTINCT state) FILTER (WHERE NOT is_duplicate) AS states_covered
    FROM msps`);
    const { rows: runs } = await pool.query('SELECT * FROM discovery_runs ORDER BY created_at DESC LIMIT 10');
    res.json({ stats: s, recent_runs: runs, discovery: orchestrator.getStatus() });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/msps', async (req, res) => {
  try {
    const { category, state, confidence, pe_parent, search, limit = 100, offset = 0 } = req.query;
    const conds = ['is_duplicate = false']; const params = []; let idx = 1;
    if (category) { conds.push(`category=$${idx++}`); params.push(category); }
    if (state) { conds.push(`state=$${idx++}`); params.push(state); }
    if (confidence) { conds.push(`confidence=$${idx++}`); params.push(confidence); }
    if (pe_parent) { conds.push(`pe_parent=$${idx++}`); params.push(pe_parent); }
    if (search) { conds.push(`(name ILIKE $${idx} OR domain ILIKE $${idx} OR city ILIKE $${idx})`); params.push(`%${search}%`); idx++; }
    const where = conds.join(' AND ');
    const countR = await pool.query(`SELECT COUNT(*) FROM msps WHERE ${where}`, params);
    params.push(parseInt(limit), parseInt(offset));
    const { rows } = await pool.query(`SELECT * FROM msps WHERE ${where} ORDER BY created_at DESC LIMIT $${idx++} OFFSET $${idx++}`, params);
    res.json({ msps: rows, total: parseInt(countR.rows[0].count) });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/export', async (req, res) => {
  try {
    const { category, state, confidence } = req.query;
    const conds = ['is_duplicate = false']; const params = []; let idx = 1;
    if (category) { conds.push(`category=$${idx++}`); params.push(category); }
    if (state) { conds.push(`state=$${idx++}`); params.push(state); }
    if (confidence) { conds.push(`confidence=$${idx++}`); params.push(confidence); }
    const { rows } = await pool.query(`SELECT * FROM msps WHERE ${conds.join(' AND ')} ORDER BY name`, params);
    const csv = stringify(rows.map(m => ({
      name:m.name, domain:m.domain, website:m.website, phone:m.phone, city:m.city, state:m.state,
      category:m.category, confidence:m.confidence, pe_parent:m.pe_parent||'', pe_sponsor:m.pe_sponsor||'',
      employee_count:m.employee_count||'', tools:(m.tools_detected||[]).join('; '), sources:(m.discovery_sources||[]).join('; '),
    })), { header: true });
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=msp_export.csv');
    res.send(csv);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/runs', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM discovery_runs ORDER BY created_at DESC LIMIT 50');
    res.json({ runs: rows });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ============================================================
// DB Init & Start
// ============================================================
async function initDB() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS msps (
        id SERIAL PRIMARY KEY, name TEXT NOT NULL, domain TEXT, website TEXT, phone TEXT,
        address TEXT, city TEXT, state TEXT, country TEXT DEFAULT 'US',
        category TEXT DEFAULT 'traditional_msp', confidence TEXT DEFAULT 'medium',
        msp_confirmed BOOLEAN DEFAULT false, pe_parent TEXT, pe_sponsor TEXT, pe_acquisition_date TEXT,
        employee_count INTEGER, revenue_estimate TEXT, tools_detected TEXT[] DEFAULT '{}',
        verticals TEXT[] DEFAULT '{}', discovery_strategies INTEGER[] DEFAULT '{}',
        discovery_sources TEXT[] DEFAULT '{}', domain_normalized TEXT, name_normalized TEXT,
        dedup_hash TEXT, is_duplicate BOOLEAN DEFAULT false, duplicate_of INTEGER REFERENCES msps(id),
        created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW());
      CREATE TABLE IF NOT EXISTS discovery_runs (
        id SERIAL PRIMARY KEY, strategy_id INTEGER NOT NULL, strategy_name TEXT NOT NULL,
        source_name TEXT NOT NULL, status TEXT DEFAULT 'pending', msps_found INTEGER DEFAULT 0,
        msps_new INTEGER DEFAULT 0, error_message TEXT, config JSONB,
        started_at TIMESTAMPTZ, completed_at TIMESTAMPTZ, created_at TIMESTAMPTZ DEFAULT NOW());
      CREATE INDEX IF NOT EXISTS idx_msps_domain ON msps(domain_normalized);
      CREATE INDEX IF NOT EXISTS idx_msps_name ON msps(name_normalized);
      CREATE INDEX IF NOT EXISTS idx_msps_category ON msps(category);
      CREATE INDEX IF NOT EXISTS idx_msps_state ON msps(state);
      CREATE INDEX IF NOT EXISTS idx_msps_pe ON msps(pe_parent);
      CREATE INDEX IF NOT EXISTS idx_msps_dedup ON msps(is_duplicate);`);
    await pool.query(`
      CREATE OR REPLACE FUNCTION normalize_msp() RETURNS TRIGGER AS $$
      BEGIN
        NEW.domain_normalized := LOWER(TRIM(REPLACE(REPLACE(COALESCE(NEW.domain,''),'www.',''),'https://','')));
        NEW.name_normalized := LOWER(TRIM(COALESCE(NEW.name,'')));
        NEW.dedup_hash := MD5(NEW.domain_normalized || '|' || NEW.name_normalized);
        NEW.updated_at := NOW();
        RETURN NEW;
      END; $$ LANGUAGE plpgsql;
      DROP TRIGGER IF EXISTS trg_normalize_msp ON msps;
      CREATE TRIGGER trg_normalize_msp BEFORE INSERT OR UPDATE ON msps FOR EACH ROW EXECUTE FUNCTION normalize_msp();`);
    console.log('Database initialized');
  } catch (err) { console.error('DB init error:', err.message); }
}

const PORT = process.env.PORT || 3000;
initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`MSP Discovery Engine live on port ${PORT}`);
    console.log(`Dashboard: http://localhost:${PORT}`);
    console.log(`Start discovery: POST /api/discover/start`);
    console.log(`Watch progress: GET /api/discover/status`);
  });
});
