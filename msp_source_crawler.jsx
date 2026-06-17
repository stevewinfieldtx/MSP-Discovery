import { useState, useMemo } from "react";

const SOURCES = [
  // Strategy 2: Vendor Partner Locators
  { strategy: 2, name: "Pax8", type: "Cloud Distributor", url: "pax8.com", status: "not_started", priority: "critical", notes: "MSP-only. Every partner is an MSP.", est: 3000 },
  { strategy: 2, name: "Sherweb", type: "Cloud Distributor", url: "sherweb.com", status: "not_started", priority: "critical", notes: "MSP-only cloud distributor.", est: 2000 },
  { strategy: 2, name: "Ingram Micro Cloud", type: "Cloud Distributor", url: "ingrammicrocloud.com", status: "not_started", priority: "high", notes: "Large cloud marketplace.", est: 5000 },
  { strategy: 2, name: "ConnectWise Partner Locator", type: "RMM/PSA", url: "connectwise.com", status: "not_started", priority: "critical", notes: "Largest MSP tool vendor.", est: 5000 },
  { strategy: 2, name: "Datto/Kaseya Partners", type: "RMM/PSA", url: "datto.com", status: "not_started", priority: "critical", notes: "Overtook CW for market share 2024.", est: 5000 },
  { strategy: 2, name: "NinjaOne", type: "RMM/PSA", url: "ninjaone.com", status: "not_started", priority: "high", notes: "Fast-growing RMM.", est: 2000 },
  { strategy: 2, name: "Syncro", type: "RMM/PSA", url: "syncromsp.com", status: "not_started", priority: "medium", notes: "Small MSP focused.", est: 1000 },
  { strategy: 2, name: "Atera", type: "RMM/PSA", url: "atera.com", status: "not_started", priority: "medium", notes: "All-in-one platform.", est: 1500 },
  { strategy: 2, name: "HaloPSA", type: "RMM/PSA", url: "halopsa.com", status: "not_started", priority: "medium", est: 800 },
  { strategy: 2, name: "Huntress", type: "Security", url: "huntress.com", status: "not_started", priority: "high", notes: "MSP-heavy channel.", est: 3000 },
  { strategy: 2, name: "SentinelOne MSSP", type: "Security", url: "sentinelone.com", status: "not_started", priority: "high", est: 1500 },
  { strategy: 2, name: "ThreatLocker", type: "Security", url: "threatlocker.com", status: "not_started", priority: "high", notes: "MSP-focused zero trust.", est: 2000 },
  { strategy: 2, name: "Blackpoint Cyber", type: "Security", url: "blackpointcyber.com", status: "not_started", priority: "high", notes: "Channel-only MDR.", est: 1500 },
  { strategy: 2, name: "Acronis", type: "Security/Backup", url: "acronis.com", status: "not_started", priority: "medium", est: 3000 },
  { strategy: 2, name: "Sophos MSP", type: "Security", url: "sophos.com", status: "not_started", priority: "medium", est: 4000 },
  { strategy: 2, name: "Axcient", type: "BCDR", url: "axcient.com", status: "not_started", priority: "high", notes: "MSP-only BCDR.", est: 1500 },
  { strategy: 2, name: "Veeam VCSP", type: "BCDR", url: "veeam.com", status: "not_started", priority: "high", notes: "Cloud & Service Provider list.", est: 3000 },
  { strategy: 2, name: "N-able/Cove", type: "RMM/Backup", url: "n-able.com", status: "not_started", priority: "medium", est: 2000 },
  { strategy: 2, name: "IT Glue", type: "Documentation", url: "itglue.com", status: "not_started", priority: "high", notes: "Almost exclusively MSPs.", est: 3000 },
  { strategy: 2, name: "Hudu", type: "Documentation", url: "hudu.com", status: "not_started", priority: "medium", est: 1000 },
  { strategy: 2, name: "Liongard", type: "Config Monitoring", url: "liongard.com", status: "not_started", priority: "medium", est: 800 },
  { strategy: 2, name: "Microsoft Solution Partner", type: "Major Vendor", url: "partner.microsoft.com", status: "not_started", priority: "high", notes: "Filter MSP competencies.", est: 5000 },
  { strategy: 2, name: "Cisco Meraki MSP", type: "Major Vendor", url: "meraki.cisco.com", status: "not_started", priority: "medium", est: 2000 },
  { strategy: 2, name: "Dell MSP Partners", type: "Major Vendor", url: "dell.com", status: "not_started", priority: "medium", est: 1500 },
  { strategy: 2, name: "HP Amplify MSP", type: "Major Vendor", url: "hp.com", status: "not_started", priority: "medium", est: 1000 },
  { strategy: 2, name: "Lenovo Partners (MSP)", type: "Major Vendor", url: "lenovo.com", status: "not_started", priority: "high", notes: "Directly relevant to vendor client.", est: 1000 },

  // Strategy 3: Job Boards
  { strategy: 3, name: "Indeed", type: "Job Board", url: "indeed.com", status: "not_started", priority: "critical", notes: "Largest job board. Historical postings available.", est: 2000 },
  { strategy: 3, name: "LinkedIn Jobs", type: "Job Board", url: "linkedin.com/jobs", status: "not_started", priority: "critical", notes: "Professional roles. Company profiles linkable.", est: 1500 },
  { strategy: 3, name: "ZipRecruiter", type: "Job Board", url: "ziprecruiter.com", status: "not_started", priority: "medium", est: 800 },
  { strategy: 3, name: "Glassdoor Jobs", type: "Job Board", url: "glassdoor.com", status: "not_started", priority: "medium", notes: "Also feeds Strategy 11.", est: 500 },

  // Strategy 4: Google Business
  { strategy: 4, name: "Google Maps/Places API", type: "Local Search", url: "maps.google.com", status: "not_started", priority: "critical", notes: "~380 US MSAs to query.", est: 3000 },

  // Strategy 5: Industry Lists
  { strategy: 5, name: "Channel Futures MSP 501 (2025)", type: "Ranking", url: "channelfutures.com/msp-501", status: "not_started", priority: "critical", notes: "Top 5: Ensono, Zayo, Expedient, Assured Data Protection, Personified Tech. 501 total.", est: 501 },
  { strategy: 5, name: "Channel Futures MSP 501 (2024)", type: "Ranking", url: "channelfutures.com", status: "not_started", priority: "high", notes: "Prior year — catches MSPs that rotated off.", est: 501 },
  { strategy: 5, name: "Channel Futures MSP 501 (2023)", type: "Ranking", url: "channelfutures.com", status: "not_started", priority: "medium", est: 501 },
  { strategy: 5, name: "CRN MSP 500 (2025/2026)", type: "Ranking", url: "crn.com/msp500", status: "not_started", priority: "critical", notes: "Pioneer 250 (SMB) + Elite 150 (mid/enterprise) + Security 100.", est: 500 },
  { strategy: 5, name: "CRN MSP 500 (2024)", type: "Ranking", url: "crn.com/msp500", status: "not_started", priority: "high", est: 500 },
  { strategy: 5, name: "ASCII Group Members", type: "Peer Group", url: "ascii.com", status: "not_started", priority: "high", est: 500 },
  { strategy: 5, name: "CompTIA MSP Community", type: "Association", url: "comptia.org", status: "not_started", priority: "medium", est: 300 },
  { strategy: 5, name: "Robin Robins TMT Members", type: "Coaching", url: "technologymarketingtoolkit.com", status: "not_started", priority: "medium", notes: "Testimonials, case studies, Boot Camp photos.", est: 500 },
  { strategy: 5, name: "IT Nation Connect Sponsors", type: "Event", url: "connectwise.com/theitnation", status: "not_started", priority: "medium", notes: "Historical programs online.", est: 200 },
  { strategy: 5, name: "Kaseya Connect Sponsors", type: "Event", url: "kaseya.com", status: "not_started", priority: "medium", notes: "Formerly DattoCon.", est: 200 },
  { strategy: 5, name: "Pax8 Beyond Attendees", type: "Event", url: "pax8.com/beyond", status: "not_started", priority: "medium", notes: "MSP-only event.", est: 300 },
  { strategy: 5, name: "CharTec Academy", type: "Training", url: "chartec.net", status: "not_started", priority: "low", est: 150 },
  { strategy: 5, name: "TruMethods Members", type: "Coaching", url: "trumethods.com", status: "not_started", priority: "low", est: 200 },
  { strategy: 5, name: "MSP Alliance Members", type: "Association", url: "mspalliance.com", status: "not_started", priority: "low", est: 200 },
  { strategy: 5, name: "ChannelE2E Top Vertical MSPs", type: "Ranking", url: "channele2e.com/top-msp-list-2024", status: "not_started", priority: "medium", est: 250 },

  // Strategy 7: Podcasts
  { strategy: 7, name: "MSP Voice Podcast", type: "Podcast", url: "mspvoice.com", status: "not_started", priority: "medium", est: 100 },
  { strategy: 7, name: "Paul Green MSP Marketing", type: "Podcast", url: "mspmarketingedge.com", status: "not_started", priority: "medium", est: 200 },
  { strategy: 7, name: "Uncle Marv IT Business", type: "Podcast", url: "unclemarv.com", status: "not_started", priority: "medium", est: 100 },
  { strategy: 7, name: "ASCII Edge Podcast", type: "Podcast", url: "ascii.com", status: "not_started", priority: "low", est: 50 },
  { strategy: 7, name: "ChannelPro Weekly", type: "Podcast", url: "channelpronetwork.com", status: "not_started", priority: "low", est: 80 },
  { strategy: 7, name: "ConnectWise Case Studies", type: "Vendor Content", url: "connectwise.com/resources", status: "not_started", priority: "medium", est: 100 },
  { strategy: 7, name: "Huntress Case Studies", type: "Vendor Content", url: "huntress.com/resources", status: "not_started", priority: "medium", est: 50 },

  // Strategy 8: Technical
  { strategy: 8, name: "crt.sh", type: "Cert Transparency", url: "crt.sh", status: "not_started", priority: "high", notes: "Free. Query by org name.", est: 500 },
  { strategy: 8, name: "SecurityTrails", type: "Passive DNS", url: "securitytrails.com", status: "not_started", priority: "high", est: 300 },
  { strategy: 8, name: "Shodan", type: "Device Search", url: "shodan.io", status: "not_started", priority: "medium", est: 200 },
  { strategy: 8, name: "Censys", type: "Infra Data", url: "censys.io", status: "not_started", priority: "medium", est: 200 },

  // Strategy 9: Business Registrations
  { strategy: 9, name: "OpenCorporates", type: "Corporate Registry", url: "opencorporates.com", status: "not_started", priority: "high", notes: "200M+ companies. Keyword searchable.", est: 500 },

  // Strategy 10: Ad Intelligence
  { strategy: 10, name: "SEMrush", type: "Ad Intel", url: "semrush.com", status: "not_started", priority: "high", notes: "Advertising Research → competitors on keywords.", est: 1000 },
  { strategy: 10, name: "SpyFu", type: "Ad Intel", url: "spyfu.com", status: "not_started", priority: "high", est: 800 },
  { strategy: 10, name: "Google Ads Transparency", type: "Ad Intel", url: "adstransparency.google.com", status: "not_started", priority: "medium", est: 500 },

  // Strategy 11: Employee Reviews
  { strategy: 11, name: "Glassdoor Reviews", type: "Employee Reviews", url: "glassdoor.com", status: "not_started", priority: "medium", notes: "Language pattern analysis.", est: 400 },
  { strategy: 11, name: "Indeed Reviews", type: "Employee Reviews", url: "indeed.com/companies", status: "not_started", priority: "medium", est: 300 },
];

const JOB_KEYWORDS = {
  "Tool-Specific": ["ConnectWise Manage", "ConnectWise Automate", "Autotask PSA", "Datto RMM", "NinjaRMM", "Kaseya VSA", "Syncro MSP", "IT Glue", "Acronis Cyber Protect", "Axcient x360", "HaloPSA", "N-able N-central", "SentinelOne", "Huntress", "ThreatLocker"],
  "Role Titles": ["NOC Technician L1", "NOC Technician L2", "NOC Technician L3", "NOC Engineer", "vCIO", "Virtual CIO", "Service Desk Engineer", "Managed Services Engineer", "Client Technology Manager", "Escalation Engineer", "Help Desk Dispatcher", "Systems Administrator (MSP)", "Network Engineer (MSP)", "Solutions Architect (MSP)"],
  "Hybrid Signals": ["managed services + help desk", "RMM + monitoring + alerts", "PSA + ticketing + SLA", "endpoint management + patching", "managed security + SOC", "client onboarding + technology", "IT assessment + monthly"],
};

const GMAPS_QUERIES = [
  "managed IT services", "IT support company", "managed service provider",
  "outsourced IT support", "business IT support", "computer support for business",
  "managed network services", "IT managed services", "cybersecurity managed services",
];

const AD_KEYWORDS = [
  "managed IT services [city]", "outsourced IT support", "monthly IT support",
  "IT managed services near me", "small business IT support [city]",
  "managed service provider [city]", "cybersecurity managed services [city]",
  "cloud managed services [city]", "IT support company [city]",
];

const GLASSDOOR_SIGNALS = {
  "MSP Positive (high score = likely MSP)": ["tickets", "SLAs", "client onboarding", "after-hours on-call", "on-call rotation", "endpoint management", "NOC", "RMM", "PSA", "managed services", "monthly recurring", "help desk", "service desk", "patch management", "client site visits", "multiple clients", "break-fix", "escalation"],
  "VAR/Non-MSP (high score = likely NOT MSP)": ["deals", "quota", "partner margins", "resale", "project-based", "implementation only", "one-time revenue", "commission structure", "hardware sales", "licensing"],
};

const STRATEGY_NAMES = {
  2: "Vendor Partner Locators", 3: "Job Board Reverse Lookup", 4: "Google Business Mining",
  5: "Industry Lists", 7: "Podcast/Content Mining", 8: "DNS/Cert Fingerprinting",
  9: "Business Registration", 10: "Reverse Ad Intelligence", 11: "Glassdoor Classification",
};

const STATUS_STYLES = {
  not_started: { dot: "bg-gray-600", label: "Not Started" },
  in_progress: { dot: "bg-amber-500", label: "In Progress" },
  complete: { dot: "bg-emerald-500", label: "Complete" },
};

const PRIORITY_STYLES = {
  critical: "bg-red-500/15 text-red-400 border-red-500/20",
  high: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  medium: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  low: "bg-gray-500/10 text-gray-500 border-gray-500/20",
};

export default function App() {
  const [stratFilter, setStratFilter] = useState("all");
  const [prioFilter, setPrioFilter] = useState("all");
  const [tab, setTab] = useState("sources");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return SOURCES.filter(s => {
      const matchStrat = stratFilter === "all" || s.strategy === parseInt(stratFilter);
      const matchPrio = prioFilter === "all" || s.priority === prioFilter;
      const matchSearch = !search || s.name.toLowerCase().includes(search.toLowerCase()) || (s.notes || "").toLowerCase().includes(search.toLowerCase());
      return matchStrat && matchPrio && matchSearch;
    });
  }, [stratFilter, prioFilter, search]);

  const stratCounts = useMemo(() => {
    const c = {};
    SOURCES.forEach(s => { c[s.strategy] = (c[s.strategy] || 0) + 1; });
    return c;
  }, []);

  const totalEst = filtered.reduce((s, src) => s + (src.est || 0), 0);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-3 md:p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
            <span className="text-emerald-400 font-bold text-xs">⛏</span>
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">MSP Source Crawler</h1>
            <p className="text-gray-500 text-xs">Strategies 2-5, 7-11 — Operational Execution Tracker</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 my-4">
          <div className="bg-gray-900/50 border border-gray-800 rounded p-2.5 text-center">
            <div className="text-xl font-bold text-white">{filtered.length}</div>
            <div className="text-[9px] text-gray-600 uppercase">Sources</div>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded p-2.5 text-center">
            <div className="text-xl font-bold text-amber-400">{totalEst.toLocaleString()}</div>
            <div className="text-[9px] text-gray-600 uppercase">Est. Raw MSPs</div>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded p-2.5 text-center">
            <div className="text-xl font-bold text-emerald-400">0</div>
            <div className="text-[9px] text-gray-600 uppercase">Scraped</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-3">
          {["sources","keywords","gmaps","ads","glassdoor"].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-2.5 py-1 rounded text-[11px] font-medium ${tab === t ? "bg-emerald-600 text-white" : "bg-gray-800/60 text-gray-500"}`}>
              {{sources:"Sources",keywords:"Job Keywords",gmaps:"GMaps Queries",ads:"Ad Keywords",glassdoor:"Glassdoor Signals"}[t]}
            </button>
          ))}
        </div>

        {tab === "sources" && (
          <>
            <div className="flex flex-wrap gap-2 mb-3">
              <select value={stratFilter} onChange={e => setStratFilter(e.target.value)}
                className="bg-gray-900 border border-gray-700 rounded px-2 py-1.5 text-xs text-white">
                <option value="all">All Strategies</option>
                {Object.entries(STRATEGY_NAMES).map(([k,v]) => (
                  <option key={k} value={k}>#{k} {v} ({stratCounts[k] || 0})</option>
                ))}
              </select>
              <select value={prioFilter} onChange={e => setPrioFilter(e.target.value)}
                className="bg-gray-900 border border-gray-700 rounded px-2 py-1.5 text-xs text-white">
                <option value="all">All Priorities</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
              <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)}
                className="flex-1 min-w-0 bg-gray-900 border border-gray-700 rounded px-3 py-1.5 text-xs text-white placeholder-gray-600" />
            </div>

            <div className="space-y-1">
              {filtered.map((s, i) => (
                <div key={i} className="flex items-center gap-2 bg-gray-900/30 border border-gray-800/30 rounded px-3 py-2 text-xs">
                  <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${STATUS_STYLES[s.status].dot}`} />
                  <span className="text-amber-500/50 font-mono w-5">#{s.strategy}</span>
                  <span className="text-white font-medium w-48 truncate">{s.name}</span>
                  <span className="text-gray-600 w-28 truncate">{s.type}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded border ${PRIORITY_STYLES[s.priority]} flex-shrink-0`}>{s.priority}</span>
                  <span className="text-gray-600 text-[10px] w-20 text-right">~{(s.est || 0).toLocaleString()} MSPs</span>
                  <span className="text-gray-700 text-[10px] flex-1 truncate ml-2">{s.notes || ""}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "keywords" && (
          <div className="space-y-4">
            <p className="text-xs text-gray-400">Strategy 3: Job Board Reverse Lookup — search these terms on Indeed, LinkedIn, ZipRecruiter, Glassdoor</p>
            {Object.entries(JOB_KEYWORDS).map(([cat, kws]) => (
              <div key={cat}>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1.5">{cat}</div>
                <div className="flex flex-wrap gap-1">
                  {kws.map(kw => (
                    <span key={kw} className="text-[10px] px-2 py-1 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20">{kw}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "gmaps" && (
          <div className="space-y-3">
            <p className="text-xs text-gray-400">Strategy 4: Google Business Mining — run each query across ~380 US Metropolitan Statistical Areas</p>
            <div className="text-[10px] text-gray-500 uppercase tracking-widest">Search Templates (append [city, ST])</div>
            <div className="flex flex-wrap gap-1">
              {GMAPS_QUERIES.map(q => (
                <span key={q} className="text-xs px-3 py-1.5 rounded bg-teal-500/10 text-teal-300 border border-teal-500/20">{q}</span>
              ))}
            </div>
            <div className="bg-gray-900/30 border border-gray-800 rounded p-3 mt-3">
              <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Execution Plan</div>
              <div className="text-xs text-gray-400 leading-relaxed">
                Run each of {GMAPS_QUERIES.length} queries × ~380 MSAs = ~{GMAPS_QUERIES.length * 380} total API calls. Extract: business name, address, phone, website, review count, review text snippets. Filter for reviews mentioning "managed services," "monthly contract," "IT support," "monitoring." Deduplicate against master list.
              </div>
            </div>
          </div>
        )}

        {tab === "ads" && (
          <div className="space-y-3">
            <p className="text-xs text-gray-400">Strategy 10: Reverse Ad Intelligence — find companies bidding on these keywords in Google Ads</p>
            <div className="text-[10px] text-gray-500 uppercase tracking-widest">Target Keywords for Reverse Lookup</div>
            <div className="flex flex-wrap gap-1">
              {AD_KEYWORDS.map(kw => (
                <span key={kw} className="text-xs px-3 py-1.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">{kw}</span>
              ))}
            </div>
            <div className="bg-gray-900/30 border border-gray-800 rounded p-3">
              <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Tools</div>
              <div className="text-xs text-gray-400">SEMrush → Advertising Research → Position Changes. SpyFu → Competitor Keywords. Ahrefs → Site Explorer → Competing Domains. Extract all domains bidding on these terms → deduplicate → validate as MSPs.</div>
            </div>
          </div>
        )}

        {tab === "glassdoor" && (
          <div className="space-y-4">
            <p className="text-xs text-gray-400">Strategy 11: Glassdoor Language Classification — score employee reviews for MSP vs non-MSP language patterns</p>
            {Object.entries(GLASSDOOR_SIGNALS).map(([cat, signals]) => (
              <div key={cat}>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1.5">{cat}</div>
                <div className="flex flex-wrap gap-1">
                  {signals.map(s => (
                    <span key={s} className={`text-[10px] px-2 py-1 rounded border ${cat.includes("Positive") ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/20" : "bg-red-500/10 text-red-300 border-red-500/20"}`}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
            <div className="bg-gray-900/30 border border-gray-800 rounded p-3">
              <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Scoring Method</div>
              <div className="text-xs text-gray-400">For each company's reviews, count MSP-positive terms vs VAR/non-MSP terms. Score = (MSP terms) / (MSP + VAR terms). Score &gt; 0.7 = likely MSP. Score 0.4-0.7 = investigate. Score &lt; 0.4 = likely not MSP.</div>
            </div>
          </div>
        )}

        <div className="mt-4 text-[10px] text-gray-700 text-center">
          WinTech Partners — MSP Source Crawler — Strategies 2-5, 7-11 — June 2026
        </div>
      </div>
    </div>
  );
}
ENDOFFILE