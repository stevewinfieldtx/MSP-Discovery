import { useState, useMemo } from "react";

const CATEGORIES = [
  { id: "datacenter", label: "Data Centers / Colo", icon: "🏢", color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
  { id: "copier", label: "Copier / Print Dealers", icon: "🖨️", color: "text-violet-400", bg: "bg-violet-500/10 border-violet-500/20" },
  { id: "telecom", label: "Telecom / ISP / WISP", icon: "📡", color: "text-teal-400", bg: "bg-teal-500/10 border-teal-500/20" },
  { id: "security", label: "Security / AV Integrators", icon: "🔒", color: "text-red-400", bg: "bg-red-500/10 border-red-500/20" },
  { id: "var", label: "Evolved VARs", icon: "🔄", color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
  { id: "accounting", label: "Accounting / Business Svcs", icon: "📊", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
];

const MSP_SIGNALS = ["Managed Services", "Managed IT", "24/7 Monitoring", "NOC", "Endpoint Mgmt", "Cloud Mgmt", "Hybrid Cloud", "Managed Security", "Monthly Contract", "RMM", "Help Desk", "DR/BCP"];

const COMPANIES = [
  // DATA CENTERS offering managed services
  { name: "Rackspace Technology", location: "San Antonio, TX", category: "datacenter", size: "Enterprise", signals: ["Managed Services", "Managed IT", "Cloud Mgmt", "Managed Security", "24/7 Monitoring"], website: "rackspace.com", notes: "Publicly traded. Full managed services + colo. Multi-cloud managed services (AWS, Azure, GCP).", confidence: "high", mspFunction: true },
  { name: "Flexential", location: "Charlotte, NC", category: "datacenter", size: "Enterprise", signals: ["Managed Services", "Cloud Mgmt", "Hybrid Cloud", "24/7 Monitoring", "DR/BCP"], website: "flexential.com", notes: "40+ data centers. Managed hosting, hybrid IT, DRaaS. Serves mid-market heavily.", confidence: "high", mspFunction: true },
  { name: "DataBank", location: "Dallas, TX", category: "datacenter", size: "Large", signals: ["Managed Services", "Cloud Mgmt", "Managed Security", "24/7 Monitoring"], website: "databank.com", notes: "65+ data centers across US. Managed cloud, security, compliance services. Secondary/regional market focus.", confidence: "high", mspFunction: true },
  { name: "365 Data Centers", location: "Multiple US", category: "datacenter", size: "Mid-Market", signals: ["Managed Services", "24/7 Monitoring", "Cloud Mgmt", "Hybrid Cloud"], website: "365datacenters.com", notes: "Colo + network + managed services in-house. Single contract model. Governed enterprise AI services.", confidence: "high", mspFunction: true },
  { name: "TierPoint", location: "St. Louis, MO", category: "datacenter", size: "Large", signals: ["Managed Services", "Cloud Mgmt", "Managed Security", "DR/BCP", "24/7 Monitoring"], website: "tierpoint.com", notes: "40+ data centers. Managed IT, security, DR, cloud. Windstream Enterprise partnership.", confidence: "high", mspFunction: true },
  { name: "Expedient", location: "Pittsburgh, PA", category: "datacenter", size: "Mid-Market", signals: ["Managed Services", "Cloud Mgmt", "DR/BCP", "24/7 Monitoring"], website: "expedient.com", notes: "Cloud + colo. Push Button DR. VMware managed services. Regional focus: PA, OH, IN, MA, NJ, TN.", confidence: "high", mspFunction: true },
  { name: "Green House Data", location: "Cheyenne, WY", category: "datacenter", size: "Mid-Market", signals: ["Managed Services", "Cloud Mgmt", "Managed Security", "24/7 Monitoring"], website: "greenhousedata.com", notes: "Managed hosting, cloud, colo. SMB-friendly. Sustainability focus.", confidence: "high", mspFunction: true },
  { name: "phoenixNAP", location: "Phoenix, AZ", category: "datacenter", size: "Mid-Market", signals: ["Managed Services", "Cloud Mgmt", "Managed Security", "24/7 Monitoring"], website: "phoenixnap.com", notes: "Bare metal cloud, colo, managed services. Global reach. Channel partner program.", confidence: "high", mspFunction: true },
  { name: "Netrality", location: "Multiple US", category: "datacenter", size: "Large", signals: ["Managed Services", "24/7 Monitoring"], website: "netrality.com", notes: "18 carrier-hotel data centers. Explicitly serves MSPs as customers AND acts as MSP-adjacent provider.", confidence: "medium", mspFunction: true },
  { name: "Involta", location: "Cedar Rapids, IA", category: "datacenter", size: "Mid-Market", signals: ["Managed Services", "Cloud Mgmt", "Managed Security", "DR/BCP"], website: "involta.com", notes: "Multi-state colo + managed IT + cloud. Healthcare, finance, education verticals.", confidence: "high", mspFunction: true },
  { name: "ServerFarm", location: "Los Angeles, CA", category: "datacenter", size: "Mid-Market", signals: ["Managed Services", "24/7 Monitoring"], website: "serverfarm.com", notes: "InCommand data center management platform. Colo + managed infrastructure.", confidence: "medium", mspFunction: true },
  { name: "LightEdge Solutions", location: "Des Moines, IA", category: "datacenter", size: "Mid-Market", signals: ["Managed Services", "Cloud Mgmt", "Managed Security", "DR/BCP"], website: "lightedge.com", notes: "Colo + managed hosting + cloud + DRaaS. Compliance-focused (HIPAA, PCI, SOC).", confidence: "high", mspFunction: true },
  { name: "Contour Data Solutions", location: "US", category: "datacenter", size: "Small-Mid", signals: ["Managed Services", "Cloud Mgmt", "DR/BCP"], website: "contourds.com", notes: "Managed services layered on colo infrastructure.", confidence: "medium", mspFunction: true },
  { name: "Cyxtera Technologies", location: "Miami, FL", category: "datacenter", size: "Large", signals: ["Managed Services", "Managed Security", "24/7 Monitoring"], website: "cyxtera.com", notes: "60+ data centers globally. Colo + interconnection + managed security.", confidence: "medium", mspFunction: true },
  { name: "US Signal", location: "Grand Rapids, MI", category: "datacenter", size: "Mid-Market", signals: ["Managed Services", "Cloud Mgmt", "DR/BCP", "Managed Security"], website: "ussignal.com", notes: "Michigan-based. Colo + cloud + managed services + connectivity. SMB/mid-market focus.", confidence: "high", mspFunction: true },
  { name: "Ntirety (prev Hosting.com)", location: "Dallas, TX", category: "datacenter", size: "Mid-Market", signals: ["Managed Services", "Cloud Mgmt", "Managed Security", "24/7 Monitoring"], website: "ntirety.com", notes: "Fully managed compliant hosting. HIPAA, PCI, SOX. Acts as outsourced IT for compliance-heavy clients.", confidence: "high", mspFunction: true },
  { name: "Opus Interactive", location: "Portland, OR", category: "datacenter", size: "Small-Mid", signals: ["Managed Services", "Cloud Mgmt", "24/7 Monitoring"], website: "opusinteractive.com", notes: "Pacific Northwest. Managed cloud + colo. SMB-focused.", confidence: "medium", mspFunction: true },
  { name: "vXchnge", location: "Multiple US", category: "datacenter", size: "Mid-Market", signals: ["Managed Services", "Hybrid Cloud", "24/7 Monitoring"], website: "vxchnge.com", notes: "14+ edge data centers. Hybrid cloud + managed infrastructure.", confidence: "medium", mspFunction: true },

  // COPIER / PRINT DEALERS acting as MSPs
  { name: "Marco Technologies", location: "St. Cloud, MN", category: "copier", size: "Large", signals: ["Managed IT", "Managed Services", "Help Desk", "Cloud Mgmt", "Managed Security"], website: "marconet.com", notes: "Top imaging dealer turned full MSP. 1,500+ employees. Managed IT, cloud, security, phone. Acquisitive.", confidence: "high", mspFunction: true },
  { name: "Novatech", location: "Nashville, TN", category: "copier", size: "Large", signals: ["Managed IT", "Managed Services", "Help Desk", "Managed Security"], website: "novatech.net", notes: "Office equipment → full MSP. Acquired multiple Xerox dealers + MSPs. National footprint.", confidence: "high", mspFunction: true },
  { name: "Impact Networking", location: "Lake Forest, IL", category: "copier", size: "Large", signals: ["Managed IT", "Managed Services", "Managed Security", "Cloud Mgmt"], website: "impactmybiz.com", notes: "25+ years. One of the most successful copier-to-MSP transitions. Managed IT is now a core practice.", confidence: "high", mspFunction: true },
  { name: "Gordon Flesch Company", location: "Madison, WI", category: "copier", size: "Large", signals: ["Managed IT", "Managed Services", "Cloud Mgmt"], website: "gfrpress.com", notes: "Midwest print dealer with full managed IT services division. Multi-state.", confidence: "high", mspFunction: true },
  { name: "Loffler Companies", location: "Minneapolis, MN", category: "copier", size: "Large", signals: ["Managed IT", "Managed Services", "Help Desk", "Cloud Mgmt"], website: "loffler.com", notes: "Print + IT services. Acquired Reardon's office equipment (2020). Full MSP capability.", confidence: "high", mspFunction: true },
  { name: "Les Olson Company", location: "Salt Lake City, UT", category: "copier", size: "Mid-Market", signals: ["Managed IT", "Managed Services", "Help Desk"], website: "lesolson.com", notes: "Utah/Nevada. Print + managed IT + managed print services.", confidence: "high", mspFunction: true },
  { name: "ImageNet Consulting", location: "Oklahoma City, OK", category: "copier", size: "Mid-Market", signals: ["Managed IT", "Managed Services", "Help Desk", "Managed Security"], website: "imagenetconsulting.com", notes: "Office equipment dealer + MSP. Acquired PC LAN Techs (Florida MSP). Active MSP M&A.", confidence: "high", mspFunction: true },
  { name: "UBEO Business Services", location: "Austin, TX", category: "copier", size: "Mid-Market", signals: ["Managed IT", "Managed Services"], website: "ubeo.com", notes: "Print/copier/document mgmt company expanding into managed IT. Acquisitive.", confidence: "medium", mspFunction: true },
  { name: "Applied Innovation", location: "Grand Rapids, MI", category: "copier", size: "Mid-Market", signals: ["Managed IT", "Managed Services", "Cloud Mgmt"], website: "appliedimaging.com", notes: "Michigan office tech dealer with full managed IT division.", confidence: "high", mspFunction: true },
  { name: "Kelley Connect", location: "Salem, OR", category: "copier", size: "Mid-Market", signals: ["Managed IT", "Managed Services", "Managed Security"], website: "kelleyconnect.com", notes: "Pacific Northwest. Print + managed IT + cybersecurity.", confidence: "high", mspFunction: true },

  // TELECOM / ISP / WISP acting as MSPs
  { name: "Spectrotel", location: "Neptune, NJ", category: "telecom", size: "Large", signals: ["Managed Services", "24/7 Monitoring", "Cloud Mgmt"], website: "spectrotel.com", notes: "MSP 501 #33 in 2025. Transformed from telecom aggregator to managed network services. Poster child for telecom→MSP.", confidence: "high", mspFunction: true },
  { name: "Nitel", location: "Chicago, IL", category: "telecom", size: "Mid-Market", signals: ["Managed Services", "Cloud Mgmt", "24/7 Monitoring"], website: "nitelusa.com", notes: "NaaS provider. PE-backed (Cinven). Acquired WAN Dynamics. Managed SD-WAN + connectivity.", confidence: "medium", mspFunction: true },
  { name: "TelcoSolutions", location: "US", category: "telecom", size: "Mid-Market", signals: ["Managed Services", "24/7 Monitoring"], website: "telcosolutions.net", notes: "Telecom MSP. Audits carrier contracts, manages vendor relationships, handles outages. 300+ providers.", confidence: "medium", mspFunction: true },
  { name: "Associated Telecom / WISP IT", location: "US", category: "telecom", size: "Small-Mid", signals: ["Managed IT", "Managed Services", "Help Desk"], website: "associated-telecom.com", notes: "Telecom that acquired WISP IT (MSP) in 2024. Combined telecom + managed IT.", confidence: "high", mspFunction: true },

  // SECURITY / AV INTEGRATORS acting as MSPs
  { name: "Convergint Technologies", location: "Schaumburg, IL", category: "security", size: "Enterprise", signals: ["Managed Services", "24/7 Monitoring"], website: "convergint.com", notes: "Global physical security integrator. $3B+. Manages networked security systems = managing client IT infrastructure.", confidence: "medium", mspFunction: false },
  { name: "Securitas Technology (prev STANLEY Security)", location: "Multiple US", category: "security", size: "Enterprise", signals: ["Managed Services", "24/7 Monitoring"], website: "securitastechnology.com", notes: "Physical security + networked systems. Managing IP cameras, access control = managing switches, firewalls, VLANs.", confidence: "low", mspFunction: false },

  // EVOLVED VARs
  { name: "SHI International", location: "Somerset, NJ", category: "var", size: "Enterprise", signals: ["Managed Services", "Cloud Mgmt", "Help Desk"], website: "shi.com", notes: "$14B VAR with growing managed services division. Cloud management, end-user support.", confidence: "medium", mspFunction: true },
  { name: "Insight Enterprises", location: "Chandler, AZ", category: "var", size: "Enterprise", signals: ["Managed Services", "Cloud Mgmt", "Managed Security"], website: "insight.com", notes: "Solutions integrator/VAR with substantial managed services revenue. Hybrid IT management.", confidence: "medium", mspFunction: true },
];

const DISCOVERY_SOURCES = [
  { name: "DataCenterHawk", url: "datacenterhawk.com", type: "datacenter", notes: "US data center directory. Filter by managed services." },
  { name: "Cloudscene", url: "cloudscene.com", type: "datacenter", notes: "Global data center directory with service type filters." },
  { name: "Data Center Map", url: "datacentermap.com", type: "datacenter", notes: "Open directory of data centers worldwide." },
  { name: "BTA (Business Technology Association)", url: "bta.org", type: "copier", notes: "Member directory of office technology dealers — many now offer managed IT." },
  { name: "The Imaging Channel", url: "theimagingchannel.com", type: "copier", notes: "Trade publication community. Copier dealers transitioning to MSP." },
  { name: "The Cannata Report", url: "thecannatareport.com", type: "copier", notes: "Imaging industry intelligence. Tracks dealer→MSP convergence." },
  { name: "WISPA", url: "wispa.org", type: "telecom", notes: "Wireless ISP Association. Member directory of WISPs — many adding managed IT." },
  { name: "NTCA", url: "ntca.org", type: "telecom", notes: "Rural broadband association. Members increasingly bundle managed services." },
  { name: "SDM Magazine Top Integrators", url: "sdmmag.com", type: "security", notes: "Annual list of top security integrators. Many manage client networks." },
  { name: "SIA Member Directory", url: "securityindustry.org", type: "security", notes: "Security Industry Association. Integrators managing IP-based systems." },
  { name: "PSA Security Network", url: "psasecurity.com", type: "security", notes: "Security integrator cooperative. Members managing networked systems." },
];

export default function App() {
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [confFilter, setConfFilter] = useState("all");
  const [tab, setTab] = useState("companies");

  const filtered = useMemo(() => {
    return COMPANIES.filter(c => {
      const s = search.toLowerCase();
      const matchSearch = !s || c.name.toLowerCase().includes(s) || c.location.toLowerCase().includes(s) || c.notes.toLowerCase().includes(s);
      const matchCat = catFilter === "all" || c.category === catFilter;
      const matchConf = confFilter === "all" || c.confidence === confFilter;
      return matchSearch && matchCat && matchConf;
    });
  }, [search, catFilter, confFilter]);

  const catCounts = useMemo(() => {
    const counts = {};
    COMPANIES.forEach(c => { counts[c.category] = (counts[c.category] || 0) + 1; });
    return counts;
  }, []);

  const filteredSources = useMemo(() => {
    if (catFilter === "all") return DISCOVERY_SOURCES;
    return DISCOVERY_SOURCES.filter(s => s.type === catFilter);
  }, [catFilter]);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-3 md:p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
              <span className="text-blue-400 font-bold text-sm">12</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">Adjacent Industry MSP Finder</h1>
              <p className="text-gray-500 text-sm">Strategy 12 — Companies that function as MSPs without the label</p>
            </div>
          </div>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          <button onClick={() => setCatFilter("all")}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${catFilter === "all" ? "bg-amber-600 text-white" : "bg-gray-800 text-gray-500 hover:text-gray-300"}`}>
            All ({COMPANIES.length})
          </button>
          {CATEGORIES.map(cat => (
            <button key={cat.id} onClick={() => setCatFilter(cat.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition flex items-center gap-1.5 ${catFilter === cat.id ? "bg-amber-600 text-white" : "bg-gray-800 text-gray-500 hover:text-gray-300"}`}>
              <span>{cat.icon}</span> {cat.label} ({catCounts[cat.id] || 0})
            </button>
          ))}
        </div>

        {/* Search + filter */}
        <div className="flex gap-2 mb-4">
          <input type="text" placeholder="Search companies, locations, notes..."
            value={search} onChange={e => setSearch(e.target.value)}
            className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60" />
          <select value={confFilter} onChange={e => setConfFilter(e.target.value)}
            className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white">
            <option value="all">All Confidence</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-4">
          {[
            { id: "companies", label: `Companies (${filtered.length})` },
            { id: "sources", label: `Discovery Sources (${filteredSources.length})` },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${tab === t.id ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-400"}`}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === "companies" ? (
          <div className="space-y-2">
            {filtered.map((c, i) => {
              const cat = CATEGORIES.find(ct => ct.id === c.category);
              return (
                <div key={i} className={`border rounded-lg p-3 ${cat?.bg || "bg-gray-800 border-gray-700"}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm">{cat?.icon}</span>
                        <h3 className="text-sm font-semibold text-white">{c.name}</h3>
                        <span className="text-[10px] text-gray-500">{c.location}</span>
                        {c.mspFunction && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">MSP Function ✓</span>
                        )}
                      </div>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">{c.notes}</p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {c.signals.map(sig => (
                          <span key={sig} className="text-[9px] px-1.5 py-0.5 rounded bg-gray-800/60 text-gray-500">{sig}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                      <span className="text-[10px] text-gray-600">{c.size}</span>
                      <div className="flex items-center gap-1">
                        <div className={`w-1.5 h-1.5 rounded-full ${c.confidence === "high" ? "bg-emerald-500" : c.confidence === "medium" ? "bg-amber-500" : "bg-red-500"}`} />
                        <span className="text-[10px] text-gray-600">{c.confidence}</span>
                      </div>
                      <span className="text-[10px] text-gray-700">{c.website}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-xs text-gray-400 mb-3">Directories and trade publications to crawl for each adjacent industry. These are the sources where MSP-adjacent companies self-identify through membership, not through MSP-specific channels.</p>
            {filteredSources.map((s, i) => {
              const cat = CATEGORIES.find(c => c.id === s.type);
              return (
                <div key={i} className={`border rounded-lg p-3 ${cat?.bg || "bg-gray-800 border-gray-700"}`}>
                  <div className="flex items-center gap-2">
                    <span>{cat?.icon}</span>
                    <span className="text-sm font-medium text-white">{s.name}</span>
                    <span className="text-[10px] text-gray-600">{s.url}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{s.notes}</p>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-5 bg-gray-900/30 border border-blue-900/30 rounded-lg p-3">
          <div className="text-[10px] text-blue-400 uppercase tracking-widest mb-2">Methodology for Classification</div>
          <div className="text-xs text-gray-400 leading-relaxed">
            A company is classified as "MSP Function ✓" if it delivers recurring managed services (monitoring, endpoint management, help desk, cloud management, or security-as-a-service) under monthly/annual contracts — regardless of whether it self-identifies as an MSP. The confidence score reflects how central managed services are to the company's revenue: High = managed services is a primary revenue line; Medium = significant but secondary to core business (e.g., colo revenue &gt; managed services); Low = offers managed capabilities but primarily through a different business model.
          </div>
        </div>

        <div className="mt-3 text-[10px] text-gray-700 text-center">
          WinTech Partners — Strategy 12: Adjacent Industry Convergence Mapping — June 2026
        </div>
      </div>
    </div>
  );
}
