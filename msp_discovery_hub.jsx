import { useState, useMemo } from "react";

const STRATEGIES = [
  {
    id: 1, name: "PE Platform Mapping", phase: 1, confidence: "Very High", yield: "500-800", found: 104, status: "active",
    summary: "Map every PE-backed MSP holding company and their portfolio companies.",
    methodology: "Crawl press releases, Crunchbase, PitchBook, ChannelE2E M&A tracker, CT Acquisitions PE Roll-Up Tracker, M&A Signal, and each platform's own news page. Track pre-merger brand names (Evergreen had Lyra, Westwood, Helix before unification).",
    sources: [
      { name: "CT Acquisitions PE MSP Tracker", url: "ctacquisitions.com/guides/private-equity-msp-2026/", status: "scraped" },
      { name: "ChannelE2E M&A List", url: "channele2e.com/mergers-and-acquisitions-2024", status: "scraped" },
      { name: "Lyra Technology Group News", url: "lyratechgroup.com/news/", status: "scraped" },
      { name: "Evergreen Services Group", url: "evergreensg.com", status: "scraped" },
      { name: "PrivSource Deal Database", url: "privsource.com", status: "scraped" },
      { name: "Tracxn Acquisitions Tracker", url: "tracxn.com", status: "scraped" },
      { name: "Crunchbase", url: "crunchbase.com", status: "planned" },
      { name: "PitchBook", url: "pitchbook.com", status: "planned" },
    ],
    keywords: ["Evergreen/Lyra (100+ MSPs)", "Thrive (27 acquisitions)", "New Charter (20+)", "Ntiva", "Integris", "Coretelligent (7)", "Magna5 (9)", "The 20 MSP (35+)", "Dataprise (9)", "Sourcepass (11+)", "Brightworks IT", "Fulcrum IT", "Corsica Technologies", "Medicus IT", "XTIUM"],
  },
  {
    id: 2, name: "Vendor Partner Locator Exhaustion", phase: 1, confidence: "High", yield: "3,000-5,000", found: 0, status: "planned",
    summary: "Systematically crawl 30+ partner directories from vendors whose partners are predominantly MSPs.",
    methodology: "Automated crawling where possible, manual extraction where necessary. Deduplicate across all sources. Tag each MSP with which directories they appear in — this becomes tool stack intelligence for outreach.",
    sources: [
      { name: "Pax8 Partner Locator", url: "pax8.com", status: "planned", notes: "MSP-only cloud distributor" },
      { name: "Sherweb Partner Directory", url: "sherweb.com", status: "planned", notes: "MSP-only cloud distributor" },
      { name: "Ingram Micro Cloud", url: "ingrammicrocloud.com", status: "planned", notes: "Cloud marketplace" },
      { name: "ConnectWise Partner Locator", url: "connectwise.com/partner", status: "planned", notes: "RMM/PSA — largest MSP tool vendor" },
      { name: "Datto/Kaseya Partner Pages", url: "datto.com/partners", status: "planned", notes: "RMM/PSA/BCDR — overtook CW for market share 2024" },
      { name: "NinjaOne Partner Locator", url: "ninjaone.com", status: "planned", notes: "RMM — fast-growing" },
      { name: "Syncro Partner Directory", url: "syncromsp.com", status: "planned", notes: "PSA/RMM for small MSPs" },
      { name: "Atera Partner Pages", url: "atera.com", status: "planned", notes: "All-in-one RMM/PSA" },
      { name: "HaloPSA / Autotask", url: "halopsa.com", status: "planned", notes: "PSA platform" },
      { name: "Huntress Partner Locator", url: "huntress.com/partners", status: "planned", notes: "Security — MSP-heavy" },
      { name: "SentinelOne MSSP Partners", url: "sentinelone.com", status: "planned", notes: "EDR/XDR — MSSP program" },
      { name: "ThreatLocker Partners", url: "threatlocker.com", status: "planned", notes: "Zero trust — MSP-focused" },
      { name: "Blackpoint Cyber Partners", url: "blackpointcyber.com", status: "planned", notes: "MDR — MSP channel only" },
      { name: "Acronis Partner Locator", url: "acronis.com/partners", status: "planned", notes: "Backup/security" },
      { name: "Sophos MSP Program", url: "sophos.com/msp", status: "planned", notes: "Security — large MSP program" },
      { name: "Fortinet MSSP Program", url: "fortinet.com", status: "planned", notes: "Firewall/security" },
      { name: "Axcient Partner Pages", url: "axcient.com", status: "planned", notes: "BCDR — MSP-only" },
      { name: "Veeam VCSP Directory", url: "veeam.com/cloud-service-providers", status: "planned", notes: "Cloud & Service Provider program" },
      { name: "Cove Data Protection (N-able)", url: "n-able.com", status: "planned", notes: "Backup — MSP-focused" },
      { name: "IT Glue Users", url: "itglue.com", status: "planned", notes: "Documentation — almost exclusively MSPs" },
      { name: "Hudu Users", url: "hudu.com", status: "planned", notes: "Documentation platform" },
      { name: "Liongard Partners", url: "liongard.com", status: "planned", notes: "Configuration monitoring" },
      { name: "Microsoft Solution Partner (MSP competencies)", url: "partner.microsoft.com", status: "planned", notes: "Filter for managed services competencies" },
      { name: "Cisco Meraki MSP Program", url: "meraki.cisco.com", status: "planned", notes: "Networking — MSP program" },
      { name: "Dell Technologies MSP Partners", url: "dell.com/partners", status: "planned", notes: "MSP partner track" },
      { name: "HP Amplify MSP Track", url: "hp.com", status: "planned", notes: "Device management program" },
      { name: "Lenovo Partner Portal (MSP segment)", url: "lenovo.com/partners", status: "planned", notes: "Relevant to vendor client" },
    ],
    keywords: [],
  },
  {
    id: 3, name: "Job Board Reverse Lookup", phase: 2, confidence: "Very High", yield: "1,500-3,000", found: 0, status: "planned",
    summary: "Scrape job postings for companies hiring MSP-definitive roles with MSP-specific tool keywords.",
    methodology: "Scrape Indeed, LinkedIn, ZipRecruiter, Glassdoor for current and historical postings. Extract company name, location, posting date. A company posting for 'ConnectWise Administrator' or 'NOC Technician' IS an MSP — behavioral identification.",
    sources: [
      { name: "Indeed", url: "indeed.com", status: "planned" },
      { name: "LinkedIn Jobs", url: "linkedin.com/jobs", status: "planned" },
      { name: "ZipRecruiter", url: "ziprecruiter.com", status: "planned" },
      { name: "Glassdoor", url: "glassdoor.com", status: "planned" },
    ],
    keywords: [
      "ConnectWise", "Autotask", "Datto RMM", "NinjaRMM", "Kaseya VSA", "Syncro", "IT Glue", "Acronis", "Axcient", "HaloPSA",
      "NOC Technician", "NOC Engineer L1", "NOC Engineer L2", "NOC Engineer L3",
      "vCIO", "Virtual CIO", "Service Desk Engineer", "Managed Services Engineer",
      "Client Technology Manager", "Escalation Engineer", "Help Desk Dispatcher",
      "managed services + help desk", "RMM + monitoring", "PSA + ticketing",
      "endpoint management", "managed security analyst",
    ],
  },
  {
    id: 4, name: "Google Business Profile Mining", phase: 2, confidence: "Medium-High", yield: "2,000-4,000", found: 0, status: "planned",
    summary: "Search Google Maps for MSP-related terms across every US metro — surface invisible micro-MSPs.",
    methodology: "Automated Google Maps API queries across all ~380 US MSAs. Extract business name, address, phone, website, review count. Filter for managed services mentions in reviews.",
    sources: [
      { name: "Google Maps API", url: "maps.google.com", status: "planned" },
      { name: "Google Places API", url: "developers.google.com/maps/documentation/places", status: "planned" },
    ],
    keywords: [
      "managed IT services [city]", "IT support [city]", "managed service provider [city]",
      "outsourced IT [city]", "business IT support [city]", "computer support for business [city]",
      "IT managed services near me", "managed network services [city]",
    ],
  },
  {
    id: 5, name: "Industry List & Community Aggregation", phase: 1, confidence: "Very High", yield: "1,500-2,500", found: 0, status: "planned",
    summary: "Aggregate every publicly available MSP ranking, award list, membership directory, and event roster.",
    methodology: "Scrape each list, extract company names, deduplicate. Multi-year historical lists increase coverage. Near 100% confidence — these companies self-identified as MSPs.",
    sources: [
      { name: "Channel Futures MSP 501 (all years)", url: "channelfutures.com/msp-501", status: "planned", notes: "Premier ranking. Published annually." },
      { name: "CRN MSP 500 (Pioneer 250 + Elite 150)", url: "crn.com/msp500", status: "planned", notes: "Published annually by The Channel Company." },
      { name: "ASCII Group Membership", url: "ascii.com", status: "planned", notes: "MSP peer group" },
      { name: "CompTIA MSP Community / ISAO", url: "comptia.org", status: "planned", notes: "Industry association" },
      { name: "Robin Robins Tech Marketing Toolkit", url: "technologymarketingtoolkit.com", status: "planned", notes: "Testimonials, case studies, event photos" },
      { name: "ChannelPro SMB Forum Attendees", url: "channelpronetwork.com", status: "planned", notes: "Event programs often online" },
      { name: "IT Nation Connect Sponsors/Attendees", url: "connectwise.com/theitnation", status: "planned", notes: "Historical programs available" },
      { name: "DattoCon Sponsors/Attendees", url: "datto.com/dattocon", status: "planned", notes: "Now Kaseya Connect" },
      { name: "Pax8 Beyond Attendees", url: "pax8.com/beyond", status: "planned", notes: "MSP-only event" },
      { name: "CharTec Academy Participants", url: "chartec.net", status: "planned" },
      { name: "ConnectWise Peer Groups (ex-HTG)", url: "connectwise.com", status: "planned" },
      { name: "TruMethods Members", url: "trumethods.com", status: "planned" },
      { name: "GlassHive User Base", url: "glasshive.com", status: "planned" },
      { name: "MSP Alliance Members", url: "mspalliance.com", status: "planned" },
      { name: "ChannelE2E Top Vertical MSPs", url: "channele2e.com/top-msp-list-2024", status: "planned" },
    ],
    keywords: [],
  },
  {
    id: 6, name: "Community & Social Signal Mining", phase: 3, confidence: "Medium", yield: "300-800", found: 0, status: "planned",
    summary: "Extract MSP identity signals from online communities where owners and techs self-identify.",
    methodology: "Monitor posts where users mention company-identifying details (region + tool stack + client count). Cross-reference to find the company.",
    sources: [
      { name: "Reddit r/msp", url: "reddit.com/r/msp", status: "planned", notes: "180K+ members. Most active MSP community." },
      { name: "Reddit r/sysadmin", url: "reddit.com/r/sysadmin", status: "planned", notes: "MSP crossover posts" },
      { name: "Facebook MSP Owners Group", url: "facebook.com/groups", status: "planned" },
      { name: "IT Nation Community (Facebook)", url: "facebook.com/groups", status: "planned" },
      { name: "Spiceworks MSP Section", url: "spiceworks.com", status: "planned" },
      { name: "MSP-focused Slack/Discord", url: "various", status: "planned" },
      { name: "LinkedIn MSP Groups", url: "linkedin.com/groups", status: "planned" },
    ],
    keywords: ["my MSP", "our clients", "we manage", "endpoints under management", "monthly recurring", "our RMM", "our PSA", "NOC team", "help desk tickets"],
  },
  {
    id: 7, name: "Podcast & Content Guest Mining", phase: 3, confidence: "Very High", yield: "500-1,000", found: 0, status: "planned",
    summary: "Extract MSP company names from podcast guests, webinar speakers, and vendor case studies.",
    methodology: "Crawl episode listings and show notes. Extract guest company names and locations. Every MSP owner on a podcast is a confirmed, identified MSP.",
    sources: [
      { name: "MSP Voice Podcast", url: "mspvoice.com", status: "planned" },
      { name: "The MSP Show", url: "various", status: "planned" },
      { name: "Paul Green's MSP Marketing Podcast", url: "mspmarketingedge.com", status: "planned" },
      { name: "Uncle Marv's IT Business Podcast", url: "unclemarv.com", status: "planned" },
      { name: "ASCII Edge Podcast", url: "ascii.com", status: "planned" },
      { name: "ChannelPro Weekly Podcast", url: "channelpronetwork.com", status: "planned" },
      { name: "ConnectWise Case Studies", url: "connectwise.com/resources", status: "planned" },
      { name: "Datto/Kaseya Case Studies", url: "datto.com/resources", status: "planned" },
      { name: "Huntress Case Studies", url: "huntress.com/resources", status: "planned" },
      { name: "SentinelOne Case Studies", url: "sentinelone.com/resources", status: "planned" },
      { name: "YouTube MSP Channel Interviews", url: "youtube.com", status: "planned" },
    ],
    keywords: [],
  },
  {
    id: 8, name: "DNS / Cert / Infrastructure Fingerprinting", phase: 3, confidence: "Very High", yield: "500-1,500", found: 0, status: "planned",
    summary: "Use technical infrastructure signals to identify companies managing client environments.",
    methodology: "crt.sh for SSL cert provisioning patterns. SecurityTrails for DNS/MX clustering. Reverse IP lookup for hosting patterns. A company whose infra is associated with dozens of unrelated domains is managing those environments.",
    sources: [
      { name: "crt.sh (Certificate Transparency)", url: "crt.sh", status: "planned", notes: "Free. Query by organization name." },
      { name: "SecurityTrails", url: "securitytrails.com", status: "planned", notes: "Passive DNS. Historical records." },
      { name: "Shodan", url: "shodan.io", status: "planned", notes: "Internet-connected device search." },
      { name: "Censys", url: "censys.io", status: "planned", notes: "Internet infrastructure data." },
      { name: "DNSdumpster", url: "dnsdumpster.com", status: "planned", notes: "Free DNS recon tool." },
      { name: "ViewDNS Reverse IP", url: "viewdns.info", status: "planned", notes: "Reverse IP lookup." },
    ],
    keywords: ["Look for: single org issuing certs for 20+ unrelated domains", "MX records pointing 30+ SMB domains to one company", "Shared nameserver clusters", "Reverse IP showing multiple client sites on one provider"],
  },
  {
    id: 9, name: "State Business Registration Mining", phase: 3, confidence: "Medium-High", yield: "500-1,000", found: 0, status: "planned",
    summary: "Query Secretary of State databases for MSP-indicative keywords in business names and DBAs.",
    methodology: "Query SOS databases state by state (most searchable online). Filter for active businesses. Cross-reference against master list.",
    sources: [
      { name: "OpenCorporates", url: "opencorporates.com", status: "planned", notes: "Aggregated corporate records. 200M+ companies." },
      { name: "SEC EDGAR", url: "sec.gov/edgar", status: "planned", notes: "For PE-backed entities with filings." },
      { name: "Individual State SOS Sites", url: "various", status: "planned", notes: "All 50 states — most have online search." },
    ],
    keywords: ["managed services", "managed IT", "IT solutions", "technology management", "network management", "IT support services", "managed technology", "information technology services"],
  },
  {
    id: 10, name: "Reverse Ad Intelligence", phase: 2, confidence: "High", yield: "1,000-2,000", found: 0, status: "planned",
    summary: "Identify companies actively bidding on MSP-related Google Ads keywords.",
    methodology: "Use SEMrush, SpyFu, or Ahrefs to reverse-lookup all advertisers bidding on MSP terms. A company spending ad dollars to position as an MSP is behaviorally self-identifying. Stronger signal than any database entry.",
    sources: [
      { name: "SEMrush", url: "semrush.com", status: "planned", notes: "Advertising Research → Competitors on keywords" },
      { name: "SpyFu", url: "spyfu.com", status: "planned", notes: "Competitor keyword analysis" },
      { name: "Ahrefs", url: "ahrefs.com", status: "planned", notes: "Site Explorer → Competing domains" },
      { name: "Google Ads Transparency Center", url: "adstransparency.google.com", status: "planned", notes: "See who's running ads" },
    ],
    keywords: [
      "managed IT services [city]", "outsourced IT support", "monthly IT support",
      "IT managed services near me", "small business IT support", "managed service provider [city]",
      "IT support company [city]", "outsourced help desk", "managed network services",
      "cybersecurity managed services", "cloud managed services",
    ],
  },
  {
    id: 11, name: "Glassdoor Language Classification", phase: 3, confidence: "Medium", yield: "300-700", found: 0, status: "planned",
    summary: "Analyze employee reviews for language patterns that identify MSP operations.",
    methodology: "Search Glassdoor/Indeed for IT services companies. Analyze review text for MSP-indicative language clusters. MSP employees say 'tickets, SLAs, on-call, client onboarding, endpoints.' VAR employees say 'deals, quota, partner margins.'",
    sources: [
      { name: "Glassdoor Reviews", url: "glassdoor.com", status: "planned", notes: "Search IT services sector. Analyze review language." },
      { name: "Indeed Company Reviews", url: "indeed.com/companies", status: "planned", notes: "Cross-reference with Glassdoor." },
    ],
    keywords: [
      "MSP-positive signals: tickets, SLAs, client onboarding, after-hours on-call, endpoint management, NOC, RMM, PSA, managed services, monthly recurring, help desk, service desk, patch management, client site visits",
      "VAR/non-MSP signals: deals, quota, partner margins, resale, project-based, implementation, one-time, commission",
    ],
  },
  {
    id: 12, name: "Adjacent Industry Convergence", phase: 2, confidence: "Medium-High", yield: "1,500-3,000", found: 34, status: "active",
    summary: "Find data centers, copier dealers, telecoms, and security integrators functioning as MSPs.",
    methodology: "For each adjacent industry, crawl trade association directories and publications. Cross-reference with managed services language on company websites. Companies matching both criteria are flagged as MSP-adjacent.",
    sources: [
      { name: "DataCenterHawk", url: "datacenterhawk.com", status: "scraped", notes: "US data center directory" },
      { name: "Cloudscene", url: "cloudscene.com", status: "planned", notes: "Global DC directory" },
      { name: "BTA Member Directory", url: "bta.org", status: "planned", notes: "Office technology dealers" },
      { name: "The Imaging Channel", url: "theimagingchannel.com", status: "planned", notes: "Copier→MSP convergence" },
      { name: "WISPA Members", url: "wispa.org", status: "planned", notes: "Wireless ISPs" },
      { name: "NTCA Members", url: "ntca.org", status: "planned", notes: "Rural broadband" },
      { name: "SDM Top Integrators", url: "sdmmag.com", status: "planned", notes: "Security integrators" },
      { name: "SIA Directory", url: "securityindustry.org", status: "planned", notes: "Security Industry Association" },
    ],
    keywords: ["Data Centers (18 found)", "Copier/Print Dealers (10 found)", "Telecom/ISP/WISP (4 found)", "Security/AV Integrators (2 found)"],
  },
];

const PHASE_COLORS = { 1: "text-amber-400", 2: "text-blue-400", 3: "text-gray-500" };
const STATUS_DOT = { active: "bg-emerald-400", planned: "bg-gray-600", complete: "bg-blue-400" };

export default function App() {
  const [selected, setSelected] = useState(null);
  const [phaseFilter, setPhaseFilter] = useState("all");

  const totalFound = STRATEGIES.reduce((s, st) => s + st.found, 0);
  const filtered = phaseFilter === "all" ? STRATEGIES : STRATEGIES.filter(s => s.phase === parseInt(phaseFilter));
  const sel = STRATEGIES.find(s => s.id === selected);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-6xl mx-auto px-3 py-5">
        {/* Header */}
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
            <span className="text-amber-400 font-bold text-sm">W</span>
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">MSP Discovery Hub</h1>
        </div>
        <p className="text-gray-500 text-xs ml-11 mb-4">WinTech Partners × Bizcise — 12 Strategies — {totalFound} MSPs found</p>

        {/* Pipeline */}
        <div className="flex items-center gap-2 text-[10px] mb-5 overflow-x-auto pb-1">
          <div className="flex-shrink-0 bg-amber-500/10 border border-amber-500/20 rounded px-3 py-1.5">
            <span className="text-amber-400 font-semibold">Layer 1: Discovery</span>
            <span className="text-amber-300/50 ml-2">{totalFound} found</span>
          </div>
          <span className="text-gray-700">→</span>
          <div className="flex-shrink-0 bg-gray-800/40 border border-gray-700/40 rounded px-3 py-1.5">
            <span className="text-gray-500">Layer 2: $1M+ Filter</span>
          </div>
          <span className="text-gray-700">→</span>
          <div className="flex-shrink-0 bg-gray-800/40 border border-gray-700/40 rounded px-3 py-1.5">
            <span className="text-gray-500">Layer 3: Win10→11 Fit</span>
          </div>
        </div>

        {/* Phase filter */}
        <div className="flex gap-1 mb-3">
          {[{v:"all",l:"All 12"},{v:"1",l:"Phase 1"},{v:"2",l:"Phase 2"},{v:"3",l:"Phase 3"}].map(f => (
            <button key={f.v} onClick={() => { setPhaseFilter(f.v); setSelected(null); }}
              className={`px-2.5 py-1 rounded text-[11px] font-medium ${phaseFilter === f.v ? "bg-amber-600 text-white" : "bg-gray-800/60 text-gray-500"}`}>
              {f.l}
            </button>
          ))}
        </div>

        <div className="flex gap-3" style={{minHeight: "70vh"}}>
          {/* Left: Strategy list */}
          <div className="w-full md:w-80 flex-shrink-0 space-y-1.5">
            {filtered.map(st => (
              <button key={st.id} onClick={() => setSelected(st.id === selected ? null : st.id)}
                className={`w-full text-left rounded-lg p-2.5 border transition-all ${selected === st.id ? "bg-amber-500/10 border-amber-500/30" : "bg-gray-900/40 border-gray-800/40 hover:border-gray-700"}`}>
                <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${STATUS_DOT[st.status]}`} />
                  <span className="text-amber-500/50 font-mono text-[10px]">#{st.id}</span>
                  <span className="text-xs font-medium text-white truncate">{st.name}</span>
                  <span className={`text-[10px] ml-auto flex-shrink-0 ${PHASE_COLORS[st.phase]}`}>P{st.phase}</span>
                </div>
                <div className="flex gap-3 mt-1 ml-4 text-[10px] text-gray-600">
                  <span>Yield: {st.yield}</span>
                  {st.found > 0 && <span className="text-emerald-500">Found: {st.found}</span>}
                  <span>{st.sources.length} sources</span>
                </div>
              </button>
            ))}
          </div>

          {/* Right: Detail panel */}
          <div className="hidden md:block flex-1 min-w-0">
            {sel ? (
              <div className="bg-gray-900/30 border border-gray-800/40 rounded-lg p-5 h-full overflow-y-auto">
                <div className="flex items-center gap-2 mb-1">
                  <div className={`w-2 h-2 rounded-full ${STATUS_DOT[sel.status]}`} />
                  <span className="text-amber-500/60 font-mono text-xs">Strategy #{sel.id}</span>
                  <span className={`text-[10px] ${PHASE_COLORS[sel.phase]}`}>Phase {sel.phase}</span>
                </div>
                <h2 className="text-lg font-bold text-white">{sel.name}</h2>
                <p className="text-sm text-gray-400 mt-1">{sel.summary}</p>

                <div className="grid grid-cols-3 gap-2 mt-4 mb-4">
                  <div className="bg-gray-800/40 rounded p-2 text-center">
                    <div className="text-lg font-bold text-amber-400">{sel.yield}</div>
                    <div className="text-[9px] text-gray-600 uppercase">Est. Yield</div>
                  </div>
                  <div className="bg-gray-800/40 rounded p-2 text-center">
                    <div className={`text-lg font-bold ${sel.found > 0 ? "text-emerald-400" : "text-gray-600"}`}>{sel.found}</div>
                    <div className="text-[9px] text-gray-600 uppercase">Found</div>
                  </div>
                  <div className="bg-gray-800/40 rounded p-2 text-center">
                    <div className="text-lg font-bold text-blue-400">{sel.confidence}</div>
                    <div className="text-[9px] text-gray-600 uppercase">Confidence</div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1.5">Methodology</div>
                  <p className="text-xs text-gray-300 leading-relaxed">{sel.methodology}</p>
                </div>

                <div className="mb-4">
                  <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1.5">
                    Sources to Crawl ({sel.sources.length})
                  </div>
                  <div className="space-y-1">
                    {sel.sources.map((src, i) => (
                      <div key={i} className="flex items-center gap-2 bg-gray-800/30 rounded px-2.5 py-1.5 text-xs">
                        <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${src.status === "scraped" ? "bg-emerald-500" : "bg-gray-600"}`} />
                        <span className="text-white font-medium">{src.name}</span>
                        <span className="text-gray-600 text-[10px] truncate">{src.url}</span>
                        {src.notes && <span className="text-gray-600 text-[10px] ml-auto flex-shrink-0">— {src.notes}</span>}
                      </div>
                    ))}
                  </div>
                </div>

                {sel.keywords.length > 0 && (
                  <div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1.5">
                      {sel.id === 3 || sel.id === 4 || sel.id === 10 ? "Search Terms" : sel.id === 11 ? "Language Patterns" : sel.id === 1 ? "Platforms Tracked" : "Keywords / Targets"}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {sel.keywords.map((kw, i) => (
                        <span key={i} className="text-[10px] px-2 py-1 rounded bg-gray-800/50 text-gray-400 border border-gray-700/30">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-700 text-sm">
                ← Select a strategy to see details
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 text-[10px] text-gray-700 text-center">
          WinTech Partners — MSP Discovery Hub — 12 Strategies — June 2026
        </div>
      </div>
    </div>
  );
}
