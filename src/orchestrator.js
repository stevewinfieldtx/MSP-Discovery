// Discovery Orchestrator — runs all strategies automatically
// This is the brain. It queues up work and executes it.

const peLoader = require('./scrapers/pe-loader');
const googleMaps = require('./scrapers/google-maps');
const certTransparency = require('./scrapers/cert-transparency');
const jobBoards = require('./scrapers/job-boards');

class Orchestrator {
  constructor(pool, insertMSP, logRun) {
    this.pool = pool;
    this.insertMSP = insertMSP;
    this.logRun = logRun;
    this.running = false;
    this.currentTask = null;
    this.queue = [];
    this.log = [];
    this.stats = { total_discovered: 0, strategies_run: 0, tasks_remaining: 0 };
  }

  addLog(msg) {
    const entry = { time: new Date().toISOString(), msg };
    this.log.unshift(entry);
    if (this.log.length > 200) this.log.pop();
    console.log(`[DISCOVERY] ${msg}`);
  }

  getStatus() {
    return {
      running: this.running,
      current_task: this.currentTask,
      tasks_remaining: this.queue.length,
      stats: this.stats,
      recent_log: this.log.slice(0, 50),
    };
  }

  // Build the full discovery queue
  buildQueue() {
    this.queue = [];

    // Strategy 1: PE Map (instant)
    this.queue.push({ strategy: 1, name: 'PE Platform Map', fn: () => this.runPE() });

    // Strategy 4: Google Maps — all top cities
    const cities = googleMaps.getTopCities();
    for (const queries of [
      'managed IT services', 'managed service provider', 'IT support company',
      'outsourced IT support', 'cybersecurity managed services'
    ]) {
      for (const loc of cities) {
        this.queue.push({
          strategy: 4,
          name: `Google Maps: "${queries}" in ${loc.city}, ${loc.state}`,
          fn: () => this.runGoogleMaps(loc.city, loc.state, queries),
        });
      }
    }

    // Strategy 3: Job Boards — all keyword groups
    const toolKeywords = ['ConnectWise', 'Autotask', 'Datto RMM', 'NinjaRMM', 'Kaseya VSA', 'Syncro', 'IT Glue', 'HaloPSA', 'Acronis'];
    const roleKeywords = ['NOC Technician', 'vCIO', 'Managed Services Engineer', 'Service Desk Engineer', 'Escalation Engineer'];
    this.queue.push({ strategy: 3, name: 'Job Boards: RMM/PSA Tools', fn: () => this.runJobBoards(toolKeywords) });
    this.queue.push({ strategy: 3, name: 'Job Boards: MSP Roles', fn: () => this.runJobBoards(roleKeywords) });

    // Strategy 8: Cert Transparency — known MSP-adjacent orgs
    const certOrgs = ['managed services', 'managed IT', 'MSP', 'IT support', 'network operations center'];
    for (const org of certOrgs) {
      this.queue.push({ strategy: 8, name: `Cert Transparency: "${org}"`, fn: () => this.runCert(org) });
    }

    this.stats.tasks_remaining = this.queue.length;
    this.addLog(`Discovery queue built: ${this.queue.length} tasks across 4 strategies`);
  }

  // Start processing the queue
  async start() {
    if (this.running) {
      this.addLog('Already running — ignoring start request');
      return;
    }
    this.running = true;
    this.addLog('=== DISCOVERY ENGINE STARTED ===');
    this.buildQueue();

    while (this.queue.length > 0 && this.running) {
      const task = this.queue.shift();
      this.currentTask = task.name;
      this.stats.tasks_remaining = this.queue.length;
      this.addLog(`Starting: ${task.name}`);

      try {
        await task.fn();
        this.stats.strategies_run++;
      } catch (err) {
        this.addLog(`ERROR in ${task.name}: ${err.message}`);
      }

      // Rate limit between tasks
      if (this.queue.length > 0) {
        await new Promise(r => setTimeout(r, 1500));
      }
    }

    this.currentTask = null;
    this.running = false;
    this.addLog('=== DISCOVERY COMPLETE ===');
    
    // Get final count
    try {
      const { rows } = await this.pool.query('SELECT COUNT(*) as c FROM msps WHERE is_duplicate = false');
      this.addLog(`Total unique MSPs in database: ${rows[0].c}`);
    } catch (e) {}
  }

  stop() {
    this.running = false;
    this.addLog('Stop requested — finishing current task');
  }

  // Strategy runners
  async runPE() {
    const results = await peLoader.load(this.insertMSP);
    await this.logRun(1, 'PE Platform Mapping', 'pe-data-loader', results.inserted, results.total);
    this.stats.total_discovered += results.inserted;
    this.addLog(`PE Map: ${results.inserted} new, ${results.updated} existing, ${results.total} total`);
  }

  async runGoogleMaps(city, state, query) {
    try {
      const results = await googleMaps.search(city, state, query, this.insertMSP);
      await this.logRun(4, 'Google Business Mining', `gmaps:${city},${state}:${query}`, results.inserted, results.total);
      this.stats.total_discovered += results.inserted;
      this.addLog(`Google Maps ${city}, ${state} "${query}": ${results.inserted} new of ${results.total} found`);
    } catch (err) {
      this.addLog(`Google Maps ${city}, ${state} skipped: ${err.message}`);
    }
  }

  async runJobBoards(keywords) {
    try {
      const results = await jobBoards.search(keywords, null, this.insertMSP);
      await this.logRun(3, 'Job Board Reverse Lookup', `indeed:${keywords.slice(0,3).join(',')}`, results.inserted, results.total);
      this.stats.total_discovered += results.inserted;
      this.addLog(`Job Boards [${keywords.slice(0,3).join(', ')}...]: ${results.inserted} new of ${results.total} found`);
    } catch (err) {
      this.addLog(`Job Boards skipped: ${err.message}`);
    }
  }

  async runCert(org) {
    try {
      const results = await certTransparency.search(org, this.insertMSP);
      await this.logRun(8, 'Cert Transparency', `crt.sh:${org}`, results.inserted, results.total);
      this.stats.total_discovered += results.inserted;
      this.addLog(`Cert Transparency "${org}": ${results.inserted} new of ${results.total} found`);
    } catch (err) {
      this.addLog(`Cert "${org}" skipped: ${err.message}`);
    }
  }
}

module.exports = Orchestrator;
