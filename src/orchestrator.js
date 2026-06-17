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
    this.currentStrategy = null;
    this.queue = [];
    this.log = [];
    this.skipCurrent = false;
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
      current_strategy: this.currentStrategy,
      tasks_remaining: this.queue.length,
      stats: this.stats,
      recent_log: this.log.slice(0, 50),
    };
  }

  getStrategies() {
    return [
      { id: 1, name: 'PE Platform Map', desc: '103 known PE-owned MSPs', tasks: 1, cost: 'Free' },
      { id: 4, name: 'Google Maps', desc: '50 cities × 5 queries', tasks: 250, cost: '~$8 Google API' },
      { id: 3, name: 'Job Boards', desc: 'Indeed keyword scraping', tasks: 2, cost: 'Free' },
      { id: 8, name: 'Cert Transparency', desc: 'crt.sh org lookups', tasks: 5, cost: 'Free' },
    ];
  }

  buildQueue(strategyIds) {
    this.queue = [];

    if (strategyIds.includes(1)) {
      this.queue.push({ strategy: 1, name: 'PE Platform Map', fn: () => this.runPE() });
    }

    if (strategyIds.includes(4)) {
      const cities = googleMaps.getTopCities();
      for (const q of ['managed IT services', 'managed service provider', 'IT support company', 'outsourced IT support', 'cybersecurity managed services']) {
        for (const loc of cities) {
          this.queue.push({ strategy: 4, name: `Google Maps: "${q}" in ${loc.city}, ${loc.state}`, fn: () => this.runGoogleMaps(loc.city, loc.state, q) });
        }
      }
    }

    if (strategyIds.includes(3)) {
      this.queue.push({ strategy: 3, name: 'Job Boards: RMM/PSA Tools', fn: () => this.runJobBoards(['ConnectWise', 'Autotask', 'Datto RMM', 'NinjaRMM', 'Kaseya VSA', 'Syncro', 'IT Glue', 'HaloPSA', 'Acronis']) });
      this.queue.push({ strategy: 3, name: 'Job Boards: MSP Roles', fn: () => this.runJobBoards(['NOC Technician', 'vCIO', 'Managed Services Engineer', 'Service Desk Engineer', 'Escalation Engineer']) });
    }

    if (strategyIds.includes(8)) {
      for (const org of ['managed services', 'managed IT', 'MSP', 'IT support', 'network operations center']) {
        this.queue.push({ strategy: 8, name: `Cert Transparency: "${org}"`, fn: () => this.runCert(org) });
      }
    }

    this.stats.tasks_remaining = this.queue.length;
    this.addLog(`Queue built: ${this.queue.length} tasks for strategies [${strategyIds.join(', ')}]`);
  }

  async start(strategyIds) {
    if (this.running) {
      this.addLog('Already running');
      return;
    }
    if (!strategyIds || !strategyIds.length) {
      this.addLog('No strategies selected');
      return;
    }

    this.running = true;
    this.skipCurrent = false;
    this.addLog('=== DISCOVERY ENGINE STARTED ===');
    this.buildQueue(strategyIds);

    const failCounts = {};
    const skipStrategies = new Set();

    while (this.queue.length > 0 && this.running) {
      const task = this.queue.shift();
      this.currentTask = task.name;
      this.currentStrategy = task.strategy;
      this.stats.tasks_remaining = this.queue.length;

      // Check if user wants to skip this strategy
      if (this.skipCurrent && this.skipTarget === task.strategy) {
        continue;
      }
      // Reset skip flag when we hit a new strategy
      if (this.skipCurrent && task.strategy !== this.skipTarget) {
        this.skipCurrent = false;
        this.skipTarget = null;
      }

      if (skipStrategies.has(task.strategy)) continue;

      this.addLog(`Starting: ${task.name}`);

      try {
        await task.fn();
        this.stats.strategies_run++;
        failCounts[task.strategy] = 0;
      } catch (err) {
        this.addLog(`ERROR: ${err.message}`);
        failCounts[task.strategy] = (failCounts[task.strategy] || 0) + 1;
        if (failCounts[task.strategy] >= 3) {
          const remaining = this.queue.filter(t => t.strategy === task.strategy).length;
          this.queue = this.queue.filter(t => t.strategy !== task.strategy);
          skipStrategies.add(task.strategy);
          this.addLog(`⚠ Strategy ${task.strategy} failed 3x — skipping ${remaining} remaining tasks`);
          this.stats.tasks_remaining = this.queue.length;
        }
      }

      if (this.queue.length > 0 && this.running) {
        await new Promise(r => setTimeout(r, 1500));
      }
    }

    this.currentTask = null;
    this.currentStrategy = null;
    this.running = false;
    this.addLog('=== DISCOVERY COMPLETE ===');
    try {
      const { rows } = await this.pool.query('SELECT COUNT(*) as c FROM msps WHERE is_duplicate = false');
      this.addLog(`Total unique MSPs in database: ${rows[0].c}`);
    } catch (e) {}
  }

  stop() {
    this.running = false;
    this.addLog('Engine stopped');
  }

  skip() {
    if (!this.running || !this.currentStrategy) return;
    const strat = this.currentStrategy;
    const remaining = this.queue.filter(t => t.strategy === strat).length;
    this.skipCurrent = true;
    this.skipTarget = strat;
    this.queue = this.queue.filter(t => t.strategy !== strat);
    this.stats.tasks_remaining = this.queue.length;
    this.addLog(`⏭ Skipping strategy ${strat} — dropped ${remaining} remaining tasks, moving to next`);
  }

  async runPE() {
    const results = await peLoader.load(this.insertMSP);
    await this.logRun(1, 'PE Platform Mapping', 'pe-data-loader', results.inserted, results.total);
    this.stats.total_discovered += results.inserted;
    this.addLog(`PE Map: ${results.inserted} new, ${results.updated} existing, ${results.total} total`);
  }

  async runGoogleMaps(city, state, query) {
    const results = await googleMaps.search(city, state, query, this.insertMSP);
    await this.logRun(4, 'Google Business Mining', `gmaps:${city},${state}:${query}`, results.inserted, results.total);
    this.stats.total_discovered += results.inserted;
    this.addLog(`Google Maps ${city}, ${state}: ${results.inserted} new of ${results.total} found`);
  }

  async runJobBoards(keywords) {
    const results = await jobBoards.search(keywords, null, this.insertMSP);
    await this.logRun(3, 'Job Board Reverse Lookup', `indeed:${keywords.slice(0,3).join(',')}`, results.inserted, results.total);
    this.stats.total_discovered += results.inserted;
    this.addLog(`Job Boards [${keywords.slice(0,3).join(', ')}...]: ${results.inserted} new of ${results.total} found`);
  }

  async runCert(org) {
    const results = await certTransparency.search(org, this.insertMSP);
    await this.logRun(8, 'Cert Transparency', `crt.sh:${org}`, results.inserted, results.total);
    this.stats.total_discovered += results.inserted;
    this.addLog(`Cert Transparency "${org}": ${results.inserted} new of ${results.total} found`);
  }
}

module.exports = Orchestrator;
