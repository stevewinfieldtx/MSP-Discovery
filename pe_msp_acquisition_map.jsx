import { useState, useMemo } from "react";

const PE_DATA = [
  {
    platform: "Evergreen / Lyra Technology Group",
    sponsor: "Alpine Investors",
    tier: "Apex",
    hq: "San Francisco, CA",
    revenue: "$1B+ ARR",
    totalAcquisitions: "100+",
    model: "Decentralized",
    notes: "Largest MSP consolidator globally. 47 acquisitions in 2025 alone. Unified under Lyra brand Feb 2024 from three prior regional groups: Westwood Technology Group (Western US), Helix Technology Partners (Midwest/Southeast), and original Lyra (Northeast/Midwest/Eastern Canada). Also operates Pine Services Group (ERP) and Cedar Solutions Group (Gov IT). $5B revenue goal by 2030.",
    subGroups: [
      {
        name: "Original Lyra Technology Group",
        region: "Northeast/Midwest US + Eastern Canada",
        ceo: "Elliott Hyman",
        notes: "Formed Oct 2023 with 6 founding MSPs. Now leads unified Lyra.",
      },
      {
        name: "Westwood Technology Group",
        region: "Western US",
        ceo: "DJ Dorff (now leading new Evergreen vertical)",
        notes: "HQ South Jordan, UT. Had 11+ partner brands. Merged into Lyra Feb 2024.",
      },
      {
        name: "Helix Technology Partners",
        region: "Midwest/Southeast US",
        ceo: "Tim Burke (now Partner at Evergreen)",
        notes: "Parent of NetGain Technologies + 13 other MSPs (14 total). Merged into Lyra Feb 2024.",
      },
    ],
    acquisitions: [
      // Original Lyra founding MSPs
      { name: "Wolf Consulting", location: "Pittsburgh, PA", date: "2017-12", status: "confirmed", group: "Lyra (original)", notes: "Evergreen's very first MSP acquisition. Founder Lloyd Wolf." },
      { name: "Tech-Keys", location: "Northeast US", date: "2018", status: "confirmed", group: "Lyra (original)" },
      { name: "JENLOR Integrations", location: "Northeast US", date: "2019", status: "confirmed", group: "Lyra (original)" },
      { name: "Beringer Technology Group", location: "Northeast US", date: "2019", status: "confirmed", group: "Lyra (original)" },
      { name: "Xpert Technologies", location: "Eastern Canada", date: "2020", status: "confirmed", group: "Lyra (original)" },
      { name: "Starport Managed Services", location: "Midwest US", date: "2020", status: "confirmed", group: "Lyra (original)" },

      // Westwood partner brands
      { name: "Executech", location: "South Jordan, UT", date: "2020", status: "confirmed", group: "Westwood", notes: "Rocky Mountain regional platform. Made own sub-acquisitions." },
      { name: "Interlaced", location: "San Francisco, CA", date: "2021", status: "confirmed", group: "Westwood" },
      { name: "Integritek", location: "Southeast US", date: "2021", status: "confirmed", group: "Westwood" },
      { name: "Nucleus", location: "Western US", date: "2021", status: "confirmed", group: "Westwood" },
      { name: "Prototype:IT", location: "Lewisville, TX (DFW)", date: "2022", status: "confirmed", group: "Westwood", notes: "49 employees. MSP serving Dallas-Fort Worth." },
      { name: "Sentant", location: "San Francisco, CA", date: "2022-11", status: "confirmed", group: "Westwood", notes: "31 employees. MSSP — cybersecurity, pen testing, HIPAA/PCI compliance." },
      { name: "Z7 Networks", location: "Seattle, WA", date: "2021-12", status: "confirmed", group: "Westwood", notes: "Acquired by Executech sub-platform. Pacific Northwest foothold." },
      { name: "~5 unknown Westwood MSPs", location: "Western US", date: "2021-2023", status: "gap", group: "Westwood", notes: "Sentant was 11th partner — 5 remain unidentified." },

      // Helix / NetGain partner brands
      { name: "NetGain Technologies", location: "Lexington, KY", date: "2021", status: "confirmed", group: "Helix", notes: "Founded 1984. 85 engineers, 250 certifications. Offices: Louisville, Cincinnati, Chattanooga, Little Rock, St. Louis." },
      { name: "4EOS", location: "US", date: "2021", status: "confirmed", group: "Helix", notes: "Tucked into NetGain Technologies." },
      { name: "Cyber Solutions", location: "Anderson, SC", date: "2022", status: "confirmed", group: "Helix", notes: "32 employees. Founded 1999. Tucked into NetGain." },
      { name: "~11 unknown Helix MSPs", location: "Midwest/Southeast US", date: "2018-2023", status: "gap", group: "Helix", notes: "Helix had 14 MSPs total. Only 3 identified (NetGain, 4EOS, Cyber Solutions)." },

      // Standalone Evergreen / post-unification Lyra
      { name: "VirtualArmour", location: "Denver, CO (global)", date: "2021-Q2", status: "confirmed", group: "Standalone", notes: "Global MSSP. Evergreen's entry into managed security." },
      { name: "Telco Experts", location: "New York, NY", date: "2021-07", status: "confirmed", group: "Standalone", notes: "Telecom services. Works with hundreds of IT service provider partners." },
      { name: "High Touch Technologies", location: "Midwest US", date: "2024", status: "confirmed", group: "Post-unification Lyra" },
      { name: "DKBinnovative", location: "Dallas-Fort Worth, TX", date: "2024-06", status: "confirmed", group: "Post-unification Lyra", notes: "Cybersecurity-focused MSP. Founded 2004." },
      { name: "Optimising IT", location: "United Kingdom", date: "2025", status: "confirmed", group: "Post-unification Lyra", notes: "First UK B Corp acquisition. Consumer/retail/professional services." },
      { name: "PCH Technologies", location: "Philadelphia, PA", date: "2025-06", status: "confirmed", group: "Post-unification Lyra", notes: "CRN MSP 500, Channel Futures MSP 501. Nearly 30 years." },
      { name: "REDD", location: "Brisbane, Australia", date: "2025-06", status: "confirmed", group: "Post-unification Lyra", notes: "100th MSP acquisition milestone. Founded 2016." },
      { name: "ImageQuest", location: "Nashville, TN", date: "2025-07", status: "confirmed", group: "Post-unification Lyra", notes: "MSP + MSSP. Financial services vertical." },
      { name: "LAN Solutions Corp", location: "Alberta, Canada", date: "2025-09", status: "confirmed", group: "Post-unification Lyra" },
      { name: "Corporate Networks", location: "Alberta, Canada", date: "2025-09", status: "confirmed", group: "Post-unification Lyra" },
      { name: "The ITeam", location: "Alberta, Canada", date: "2025-09", status: "confirmed", group: "Post-unification Lyra" },
      { name: "CT Group", location: "Perth, Australia", date: "2025", status: "confirmed", group: "Post-unification Lyra" },
      { name: "Lancom Technology", location: "Auckland, New Zealand", date: "2025", status: "confirmed", group: "Post-unification Lyra" },
      { name: "Blackbird IT", location: "South Australia", date: "2025-10", status: "confirmed", group: "Post-unification Lyra", notes: "Founded as LeetGeek 2007. Apple-centric MSP." },
      { name: "~65 undisclosed acquisitions", location: "Global", date: "2018-2025", status: "gap", group: "Various", notes: "100+ total minus ~35 identified = ~65 undisclosed. Two-thirds of 2025 deals were not publicly announced." },
    ]
  },
  {
    platform: "Thrive Networks",
    sponsor: "Court Square Capital + Berkshire Partners",
    tier: "Apex",
    hq: "Foxborough, MA",
    revenue: "~$400M",
    totalAcquisitions: "27",
    model: "Integrated",
    notes: "27 acquisitions since founding (2000). Security-first strategy. Fully integrates within 9-12 months under Thrive brand. ServiceNow-powered. Targeting $1B revenue. Berkshire invested Jan 2025 alongside existing Court Square.",
    acquisitions: [
      { name: "SouthTech", location: "Florida", date: "2022-03", status: "confirmed", group: "Core" },
      { name: "Preemo IT Support", location: "Miami, FL", date: "2022", status: "confirmed", group: "Core" },
      { name: "DSM", location: "Florida", date: "2022", status: "confirmed", group: "Core", notes: "Managed IT for government agencies." },
      { name: "Edge Technology Group", location: "US", date: "2022", status: "confirmed", group: "Core", notes: "Global financial markets focus. Thrive surpassed 1,000 employees." },
      { name: "Custard Technical Services", location: "United Kingdom", date: "2022-11", status: "confirmed", group: "International", notes: "UK-based IT support company." },
      { name: "Storagepipe Solutions", location: "Toronto, Canada", date: "2023", status: "confirmed", group: "International", notes: "37 employees. Backup, DR, cloud, cyber. 6th acquisition in 2022-23 cycle." },
      { name: "4IT", location: "Miami, FL", date: "2023-11", status: "confirmed", group: "Core", notes: "Award-winning MSP. 20th acquisition overall. 4th in Florida." },
      { name: "Safety Net", location: "Michigan", date: "2024-10", status: "confirmed", group: "Core", notes: "MSP 501 #383. Midwest expansion." },
      { name: "Secured Network Services (SNS)", location: "New Hampshire", date: "2025-02", status: "confirmed", group: "Core", notes: "Healthcare, non-profit, municipal gov. New England deepening." },
      { name: "Abacode", location: "US", date: "2025-07", status: "confirmed", group: "Strategic", notes: "GRC/compliance-focused. Deepens compliance capabilities." },
      { name: "Baroan Technologies", location: "New Jersey", date: "2025-07", status: "confirmed", group: "Core", notes: "NJ/Tri-state area footprint." },
      { name: "VitalCORE", location: "Midwest US", date: "2025-09", status: "confirmed", group: "Core", notes: "Managed security, tech valuations, advisory. Midwest expansion." },
      { name: "Worksighted", location: "Holland, MI", date: "2025-11", status: "confirmed", group: "Core", notes: "Founded 2000. Most recent acquisition. Midwest footprint." },
      { name: "~14 earlier acquisitions (2016-2021)", location: "US", date: "2016-2021", status: "gap", group: "Core", notes: "27 total minus 13 identified. Earlier deals need research." },
    ]
  },
  {
    platform: "New Charter Technologies",
    sponsor: "Oval Partners",
    tier: "Growth",
    hq: "Denver, CO",
    revenue: "$75M-250M est.",
    totalAcquisitions: "20+",
    model: "Decentralized",
    notes: "CRN 2025 MSP 500 (Elite 150). Inc. 5000 #1,986 (2025). CEO Peter Melby. Aggressive national expansion. Acquired Orchestrate AI Labs for AI capabilities. Ryan Barton (Orchestrate) now Chief Innovation Officer.",
    acquisitions: [
      { name: "ADNET Technologies", location: "Rocky Hill, CT", date: "2021-09", status: "confirmed", group: "Core", notes: "Manages IT, cloud, cybersecurity. Top 250 Public Cloud MSPs." },
      { name: "TECH II Business Services", location: "US", date: "2022", status: "confirmed", group: "Core" },
      { name: "Sage CAD Applications", location: "US", date: "2022", status: "confirmed", group: "Core" },
      { name: "Vested Technologies", location: "US", date: "2023", status: "confirmed", group: "Core" },
      { name: "GraVoc", location: "US", date: "2024", status: "confirmed", group: "Core", notes: "Geographic reach expansion." },
      { name: "ICG", location: "US", date: "2024", status: "confirmed", group: "Core", notes: "Technical capabilities expansion." },
      { name: "Dynamic Edge", location: "Ann Arbor, MI", date: "2024-08", status: "confirmed", group: "Core" },
      { name: "Netropole", location: "Portland, OR", date: "2024-10", status: "confirmed", group: "Core", notes: "MSP 501 #36. 30+ years. Pacific Northwest footprint." },
      { name: "Verus", location: "US", date: "2025-01", status: "confirmed", group: "Core" },
      { name: "ProTech IT Solutions", location: "Melville, NY", date: "2025-01", status: "confirmed", group: "Core" },
      { name: "CTSI / Computer Transition Services", location: "Lubbock, TX", date: "2025-01", status: "confirmed", group: "Core", notes: "Security-focused. West Texas + Eastern New Mexico." },
      { name: "Orchestrate AI Labs", location: "US", date: "2025-02", status: "confirmed", group: "Strategic", notes: "AI/automation. CEO Ryan Barton became NCT Chief Innovation Officer." },
      { name: "Element Technologies", location: "US", date: "2025-03", status: "confirmed", group: "Core", notes: "Cybersecurity, AI, document mgmt. Legal sector focus." },
      { name: "Stronghold Data", location: "Joplin, MO", date: "2025", status: "confirmed", group: "Core" },
      { name: "DS Tech", location: "Escanaba, MI", date: "2025", status: "confirmed", group: "Core", notes: "Managed IT, cybersecurity, DR, voice, cloud hosting." },
      { name: "NetSource One", location: "Michigan", date: "2025", status: "confirmed", group: "Core", notes: "700+ clients, 75 employees. Regulated industries, security-first." },
      { name: "Olmec Systems", location: "NJ/NYC + Atlanta, GA", date: "2025", status: "confirmed", group: "Core", notes: "34-year MSP. 5,000+ endpoints." },
      { name: "Biz Technology Solutions (BTS)", location: "Mooresville, NC", date: "2025", status: "confirmed", group: "Core", notes: "Southeast expansion." },
    ]
  },
  {
    platform: "Ntiva",
    sponsor: "PSP Capital (Pritzker)",
    tier: "Growth",
    hq: "McLean, VA",
    revenue: "$100M+ est.",
    totalAcquisitions: "15+",
    model: "Integrated",
    notes: "800+ professionals, 2,000+ clients. #11 MSP 501 2025. Rebrands under Ntiva. DC/MD/VA/IL/CO/NY/WV/SoCal. Prior sponsor: Southfield Capital.",
    acquisitions: [
      { name: "The Purple Guys", location: "US", date: "2023", status: "confirmed", group: "Core", notes: "Major platform combination." },
      { name: "Middleground Technologies", location: "Midwest US", date: "2023-12", status: "confirmed", group: "Core", notes: "Enterprise helpdesk capability, Midwest expansion." },
    ]
  },
  {
    platform: "Integris",
    sponsor: "OMERS Private Equity",
    tier: "Growth",
    hq: "US National",
    revenue: "$75M-150M est.",
    totalAcquisitions: "10+",
    model: "Integrated",
    notes: "Prior: Frontenac Company (4-company merger + 4 add-ons). OMERS majority 2024. Expanding to APAC.",
    acquisitions: [
      { name: "TechMD / 1nteger Security", location: "US", date: "2025-06", status: "confirmed", group: "Core", notes: "Largest acquisition to date. Security division." },
      { name: "First Focus", location: "Australia / NZ / Philippines", date: "2026-04", status: "announced", group: "International", notes: "Largest SMB MSP in ANZ. Pending close." },
    ]
  },
  {
    platform: "Coretelligent",
    sponsor: "Norwest Equity Partners",
    tier: "Growth",
    hq: "Needham, MA",
    revenue: "$75M-150M est.",
    totalAcquisitions: "7",
    model: "Integrated",
    notes: "Founded 2006 by CEO Kevin Routhier. Prior: VSS Capital (2016-2021, revenue/EBITDA grew 150%+). Norwest acquired Oct 2021. Financial services, life sciences, legal, professional services verticals. 500+ clients.",
    acquisitions: [
      { name: "SoundView IT Solutions", location: "Northeast US", date: "2019-11", status: "confirmed", group: "Core" },
      { name: "United Technology Group", location: "Southeast US", date: "2020", status: "confirmed", group: "Core", notes: "Geographic expansion into Southeast." },
      { name: "Soundshore Technology Group", location: "Stamford, CT", date: "2021", status: "confirmed", group: "Core", notes: "22-year-old MSP. Hedge funds, PE, RIAs, family offices." },
      { name: "Lighthouse Technology Partners", location: "Greenwich, CT", date: "2022", status: "confirmed", group: "Core" },
      { name: "Chateaux", location: "Norwalk, CT", date: "2022", status: "confirmed", group: "Core", notes: "30-year-old technology services provider." },
      { name: "NetCom Systems", location: "Roswell, GA", date: "2023", status: "confirmed", group: "Core", notes: "36-year-old MSP. Southeast expansion." },
      { name: "Advanced Network Products (ANP)", location: "Philadelphia, PA", date: "2023-09", status: "confirmed", group: "Core", notes: "39-year-old. Financial services, healthcare, professional services. 7th acquisition." },
    ]
  },
  {
    platform: "Magna5",
    sponsor: "AEA Investors",
    tier: "Growth",
    hq: "Canonsburg, PA",
    revenue: "$50M-100M est.",
    totalAcquisitions: "9",
    model: "Integrated",
    notes: "Founded 2014. Prior: NewSpring Holdings (8 years, revenue grew 8x, workforce 6x to 265). AEA SBPE majority Feb 2026. 1,700+ customers. CEO Bob Farina. Healthcare, financial services, manufacturing, legal, construction, education.",
    acquisitions: [
      { name: "Apogee IT Services (US operations)", location: "Pittsburgh / Boston", date: "2024", status: "confirmed", group: "Core", notes: "Pittsburgh and Boston market expansion." },
      { name: "TCG Network Services", location: "Boston, MA", date: "2024", status: "confirmed", group: "Core", notes: "Cybersecurity, DR, cloud. Mid-market/enterprise." },
      { name: "Advanced Network", location: "US", date: "2023", status: "confirmed", group: "Core" },
      { name: "~6 earlier regional MSP acquisitions", location: "US", date: "2018-2023", status: "gap", group: "Core", notes: "9 total. 3 named, 6 need research." },
    ]
  },
  {
    platform: "The 20 MSP",
    sponsor: "Self-funded / Sunflower Bank",
    tier: "Growth",
    hq: "Plano, TX",
    revenue: "$50M-100M est.",
    totalAcquisitions: "35+",
    model: "Unified Network",
    notes: "Founded 1986. Rebrands acquisitions. 13 acquisitions in 2022 alone. Pinecrest Capital as M&A advisor.",
    acquisitions: [
      { name: "Dallas Network Services", location: "Dallas, TX", date: "2023-02", status: "confirmed", group: "Core" },
      { name: "Integrated Business Technologies (IBT)", location: "US", date: "2023-02", status: "confirmed", group: "Core" },
      { name: "Data Tech Café", location: "US", date: "2024-02", status: "confirmed", group: "Core" },
      { name: "Drivetech", location: "US", date: "2024-03", status: "confirmed", group: "Core" },
      { name: "Accurate Computer Solutions (ACS)", location: "US", date: "2024-03", status: "confirmed", group: "Core" },
      { name: "Blue Cactus Consulting", location: "US", date: "2024-03", status: "confirmed", group: "Core" },
      { name: "UNI Computers", location: "Kansas", date: "2024-04", status: "confirmed", group: "Core" },
      { name: "CyberSecure IT Solutions", location: "Florida", date: "2024-04", status: "confirmed", group: "Core" },
      { name: "The Computing Edge", location: "Oklahoma", date: "2024-04", status: "confirmed", group: "Core" },
      { name: "Collabrance", location: "Cedar Rapids, IA", date: "2024-08", status: "confirmed", group: "Core", notes: "Founded by GreatAmerica Financial. Office equipment sector MSP." },
      { name: "~25 earlier acquisitions", location: "US", date: "2022-2023", status: "gap", group: "Core", notes: "13 acquired in 2022 buying spree. Names need research." },
    ]
  },
  {
    platform: "Brightworks IT",
    sponsor: "Cloud Equity Group",
    tier: "Emerging",
    hq: "US",
    revenue: "Undisclosed",
    totalAcquisitions: "10+",
    model: "Decentralized",
    notes: "Acquired companies retain original names/logos with Brightworks IT brand addition.",
    acquisitions: []
  },
  {
    platform: "Fulcrum IT",
    sponsor: "PE-backed",
    tier: "Emerging",
    hq: "US",
    revenue: "Undisclosed",
    totalAcquisitions: "5+",
    model: "Decentralized",
    notes: "Long-term partnerships, strategic alignment focus.",
    acquisitions: []
  },
  {
    platform: "Corsica Technologies",
    sponsor: "PE-backed",
    tier: "Emerging",
    hq: "Southeast US",
    revenue: "Undisclosed",
    totalAcquisitions: "5+",
    model: "Integrated",
    notes: "Received PE backing 2023-2024. Building Southeast-focused platform.",
    acquisitions: []
  },
  {
    platform: "Sourcepass",
    sponsor: "Metropolitan Partners Group",
    tier: "Growth",
    hq: "New York, NY",
    revenue: "$50M+ est.",
    totalAcquisitions: "11+",
    model: "Integrated",
    notes: "Founded 2021 by CEO Chuck Canton. $135M total funding. CRN MSP 500 Elite 150 (2025 & 2026). ~$50M revenue run-rate. 300+ employees. SMB-focused. Fastest-growing MSP platform.",
    acquisitions: [
      { name: "Suite3", location: "Northeast US", date: "2022-03", status: "confirmed", group: "Core", notes: "Financial services focus. Expanded to 43 states." },
      { name: "CompuWorks", location: "US", date: "2022", status: "confirmed", group: "Core" },
      { name: "A.D.B.", location: "US", date: "2022", status: "confirmed", group: "Core" },
      { name: "SSD Technology Partners", location: "Wilmington, DE", date: "2022-07", status: "confirmed", group: "Core", notes: "DE/MD/South NJ/PA markets." },
      { name: "Total Technology Solutions", location: "New York, NY", date: "2022-07", status: "confirmed", group: "Core", notes: "SLED, municipalities, public safety, legal, manufacturing." },
      { name: "machineLOGIC", location: "Northeast US", date: "2023-05", status: "confirmed", group: "Core", notes: "Technical depth + client scale." },
      { name: "Proxios", location: "US", date: "2023-05", status: "confirmed", group: "Core", notes: "7th acquisition. Announced with $135M funding milestone." },
      { name: "Infinity Computer Systems", location: "US", date: "2023", status: "confirmed", group: "Core", notes: "Microsoft Dynamics 365 partner. ERP/CRM capabilities." },
      { name: "Big Green IT", location: "Rocklin, CA", date: "2024-02", status: "confirmed", group: "Strategic", notes: "11th acquisition. Microsoft cloud specialist. Sourcepass Microsoft Center of Excellence." },
      { name: "Liberty Technology", location: "Georgia", date: "2025", status: "confirmed", group: "Core", notes: "Southeast US expansion." },
    ]
  },
  {
    platform: "Dataprise",
    sponsor: "Trinity Hunt Partners",
    tier: "Growth",
    hq: "Rockville, MD",
    revenue: "$75M-150M est.",
    totalAcquisitions: "9",
    model: "Integrated",
    notes: "Founded 1995 by CEO David Eisner. Trinity Hunt acquired 2020. Top 200 MSSP. Sophos MSP Partner of Year. 469 employees. 1,000+ business customers. Active M&A since 2021.",
    acquisitions: [
      { name: "Wireless Watchdogs", location: "US", date: "2021", status: "confirmed", group: "Core", notes: "Mobility Managed Services, MDM, IoT." },
      { name: "Global Data Vault", location: "US", date: "2021", status: "confirmed", group: "Core", notes: "DRaaS. 2nd acquisition." },
      { name: "Cohere Cyber Secure", location: "New York, NY", date: "2023-09", status: "confirmed", group: "Core", notes: "Security-first MSP. 150+ client relationships. Financial services." },
      { name: "PEI", location: "Boulder, CO", date: "2023-11", status: "confirmed", group: "Core", notes: "~250 clients. Microsoft practice. Colorado expansion." },
      { name: "Hooks Systems", location: "Wilmington, NC", date: "2024-05", status: "confirmed", group: "Core", notes: "12 employees. Healthcare/small business networks. East Coast expansion." },
      { name: "Phoenix IT (phx-IT)", location: "Phoenix, AZ", date: "2024-08", status: "confirmed", group: "Core", notes: "Cyber incident response & remediation. Arizona footprint." },
      { name: "360IT Partners", location: "Virginia Beach, VA", date: "2024-10", status: "confirmed", group: "Core", notes: "~130 clients. Southeast Virginia." },
      { name: "Reboot Networks", location: "California / Boston", date: "2024", status: "confirmed", group: "Core", notes: "West Coast + Boston presence." },
    ]
  },
  {
    platform: "Medicus IT",
    sponsor: "PE-backed",
    tier: "Emerging",
    hq: "US",
    revenue: "Undisclosed",
    totalAcquisitions: "5+",
    model: "Integrated",
    notes: "Healthcare vertical MSP aggregator. HIPAA-specialized.",
    acquisitions: []
  },
  {
    platform: "XTIUM",
    sponsor: "PE-backed",
    tier: "Growth",
    hq: "US",
    revenue: "$50M-100M est.",
    totalAcquisitions: "2+",
    model: "Integrated",
    notes: "Created 2024 via merger of ASTG + Evolve IP. #9 MSP 501 2025.",
    acquisitions: [
      { name: "ASTG", location: "US", date: "2024", status: "confirmed", group: "Founding", notes: "Founding merger partner." },
      { name: "Evolve IP", location: "US", date: "2024", status: "confirmed", group: "Founding", notes: "Founding merger partner." },
    ]
  },
];

const TIER_COLORS = {
  Apex: { bg: "bg-red-950/50", border: "border-red-700", text: "text-red-400", badge: "bg-red-500/20 text-red-300 border border-red-500/30" },
  Growth: { bg: "bg-amber-950/50", border: "border-amber-700", text: "text-amber-400", badge: "bg-amber-500/20 text-amber-300 border border-amber-500/30" },
  Emerging: { bg: "bg-sky-950/50", border: "border-sky-700", text: "text-sky-400", badge: "bg-sky-500/20 text-sky-300 border border-sky-500/30" },
};

const GROUP_COLORS = {
  "Lyra (original)": "border-l-emerald-500",
  "Westwood": "border-l-violet-500",
  "Helix": "border-l-orange-500",
  "Standalone": "border-l-cyan-500",
  "Post-unification Lyra": "border-l-blue-500",
  "Core": "border-l-gray-600",
  "International": "border-l-teal-500",
  "Strategic": "border-l-pink-500",
  "Founding": "border-l-yellow-500",
  "Various": "border-l-gray-700",
};

export default function App() {
  const [search, setSearch] = useState("");
  const [tierFilter, setTierFilter] = useState("All");
  const [expanded, setExpanded] = useState(null);
  const [view, setView] = useState("platforms");
  const [showGaps, setShowGaps] = useState(false);

  const stats = useMemo(() => {
    let named = 0, gaps = 0;
    PE_DATA.forEach(p => p.acquisitions.forEach(a => {
      if (a.status === "gap") gaps++;
      else named++;
    }));
    const totalEst = PE_DATA.reduce((s, p) => s + parseInt(p.totalAcquisitions.replace("+","")) || 0, 0);
    return { platforms: PE_DATA.length, named, gaps, totalEst };
  }, []);

  const allAcqs = useMemo(() => {
    const list = [];
    PE_DATA.forEach(p => p.acquisitions.forEach(a => {
      if (!showGaps && a.status === "gap") return;
      list.push({ ...a, platform: p.platform, sponsor: p.sponsor, tier: p.tier });
    }));
    return list.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  }, [showGaps]);

  const filtered = useMemo(() => {
    return PE_DATA.filter(p => {
      const s = search.toLowerCase();
      const match = !s || p.platform.toLowerCase().includes(s) || p.sponsor.toLowerCase().includes(s) ||
        p.acquisitions.some(a => a.name.toLowerCase().includes(s) || a.location.toLowerCase().includes(s));
      return match && (tierFilter === "All" || p.tier === tierFilter);
    });
  }, [search, tierFilter]);

  const filteredAcqs = useMemo(() => {
    const s = search.toLowerCase();
    return allAcqs.filter(a => {
      const match = !s || a.name.toLowerCase().includes(s) || a.location.toLowerCase().includes(s) || a.platform.toLowerCase().includes(s);
      return match && (tierFilter === "All" || a.tier === tierFilter);
    });
  }, [search, tierFilter, allAcqs]);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-3 md:p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-5">
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">PE MSP Acquisition Map</h1>
          <p className="text-gray-500 mt-1 text-sm">Strategy 1 — WinTech Partners × Bizcise | Tracking Evergreen's 3 pre-merger brands: Lyra, Westwood, Helix</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-5">
          {[
            { label: "PE Platforms", val: stats.platforms, color: "text-red-400" },
            { label: "Named MSPs", val: stats.named, color: "text-emerald-400" },
            { label: "Research Gaps", val: stats.gaps, color: "text-amber-400" },
            { label: "Est. Total", val: `${stats.totalEst}+`, color: "text-blue-400" },
          ].map((s, i) => (
            <div key={i} className="bg-gray-900/80 border border-gray-800 rounded-lg p-3">
              <div className={`text-2xl font-bold ${s.color}`}>{s.val}</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row gap-2 mb-3">
          <input type="text" placeholder="Search platforms, MSPs, locations, sponsors..."
            value={search} onChange={e => setSearch(e.target.value)}
            className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/60" />
          <select value={tierFilter} onChange={e => setTierFilter(e.target.value)}
            className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none">
            <option value="All">All Tiers</option>
            <option value="Apex">Apex ($250M+)</option>
            <option value="Growth">Growth ($75-250M)</option>
            <option value="Emerging">Emerging</option>
          </select>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <div className="flex gap-1">
            {["platforms","acquisitions"].map(v => (
              <button key={v} onClick={() => setView(v)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${view === v ? "bg-amber-600 text-white" : "bg-gray-800 text-gray-400 hover:bg-gray-750"}`}>
                {v === "platforms" ? `Platforms (${filtered.length})` : `All MSPs (${filteredAcqs.length})`}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-1.5 text-xs text-gray-500 ml-auto cursor-pointer">
            <input type="checkbox" checked={showGaps} onChange={e => setShowGaps(e.target.checked)} className="rounded" />
            Show research gaps
          </label>
        </div>

        {view === "platforms" ? (
          <div className="space-y-2">
            {filtered.map((p, idx) => {
              const tc = TIER_COLORS[p.tier];
              const isOpen = expanded === idx;
              const confirmedCount = p.acquisitions.filter(a => a.status === "confirmed").length;
              const gapCount = p.acquisitions.filter(a => a.status === "gap").length;
              const visibleAcqs = p.acquisitions.filter(a => showGaps || a.status !== "gap");
              return (
                <div key={idx} className={`${tc.bg} border ${tc.border}/20 rounded-lg overflow-hidden`}>
                  <button onClick={() => setExpanded(isOpen ? null : idx)} className="w-full text-left p-3 md:p-4 flex items-start gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-white text-sm md:text-base">{p.platform}</h3>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${tc.badge}`}>{p.tier}</span>
                      </div>
                      <div className="text-xs text-gray-400 mt-0.5">{p.sponsor} • {p.model} • {p.hq}</div>
                      <div className="flex gap-3 mt-1.5 text-[11px] text-gray-500">
                        <span>{p.revenue}</span>
                        <span>{confirmedCount} confirmed{gapCount > 0 ? ` + ${gapCount} gaps` : ""}</span>
                        <span>({p.totalAcquisitions} est. total)</span>
                      </div>
                    </div>
                    <span className="text-gray-600 text-lg">{isOpen ? "▾" : "▸"}</span>
                  </button>
                  {isOpen && (
                    <div className="px-3 md:px-4 pb-4 border-t border-gray-800/30">
                      <p className="text-xs text-gray-300 mt-3 mb-3 leading-relaxed">{p.notes}</p>
                      {p.subGroups && (
                        <div className="mb-3 space-y-1.5">
                          <div className="text-[10px] text-gray-500 uppercase tracking-widest">Pre-Merger Regional Groups</div>
                          {p.subGroups.map((sg, si) => (
                            <div key={si} className="bg-gray-900/40 rounded px-3 py-2 text-xs">
                              <span className="text-white font-medium">{sg.name}</span>
                              <span className="text-gray-500 ml-2">({sg.region})</span>
                              <div className="text-gray-400 mt-0.5">{sg.notes}</div>
                            </div>
                          ))}
                        </div>
                      )}
                      {visibleAcqs.length > 0 && (
                        <div className="space-y-1">
                          <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-2">Portfolio Companies</div>
                          {visibleAcqs.map((a, ai) => (
                            <div key={ai} className={`flex items-start gap-2 rounded px-3 py-1.5 text-xs border-l-2 ${GROUP_COLORS[a.group] || "border-l-gray-700"} ${a.status === "gap" ? "bg-amber-950/20 opacity-60" : "bg-gray-900/30"}`}>
                              <div className={`w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0 ${a.status === "confirmed" ? "bg-emerald-500" : a.status === "announced" ? "bg-blue-500" : "bg-amber-500"}`} />
                              <div className="flex-1 min-w-0">
                                <span className={`font-medium ${a.status === "gap" ? "text-amber-300" : "text-white"}`}>{a.name}</span>
                                <span className="text-gray-500 ml-1.5">{a.location}</span>
                                {a.notes && <span className="text-gray-600 ml-1.5">— {a.notes}</span>}
                              </div>
                              <div className="flex items-center gap-1.5 flex-shrink-0">
                                <span className="text-[10px] text-gray-600">{a.group}</span>
                                <span className="text-[10px] text-gray-700">{a.date}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-gray-800 text-left">
                    <th className="px-3 py-2 text-gray-500 font-medium uppercase tracking-wider">MSP</th>
                    <th className="px-3 py-2 text-gray-500 font-medium uppercase tracking-wider">Location</th>
                    <th className="px-3 py-2 text-gray-500 font-medium uppercase tracking-wider">Parent</th>
                    <th className="px-3 py-2 text-gray-500 font-medium uppercase tracking-wider">Group</th>
                    <th className="px-3 py-2 text-gray-500 font-medium uppercase tracking-wider">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAcqs.map((a, i) => (
                    <tr key={i} className={`border-b border-gray-800/30 ${a.status === "gap" ? "opacity-50 bg-amber-950/10" : "hover:bg-gray-800/20"}`}>
                      <td className="px-3 py-2 text-white font-medium">{a.name}</td>
                      <td className="px-3 py-2 text-gray-400">{a.location}</td>
                      <td className="px-3 py-2 text-gray-400">{a.platform.split("/")[0].trim()}</td>
                      <td className="px-3 py-2 text-gray-500">{a.group}</td>
                      <td className="px-3 py-2 text-gray-500">{a.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="mt-4 bg-gray-900/30 border border-amber-900/30 rounded-lg p-3">
          <div className="text-[10px] text-amber-500 uppercase tracking-widest mb-2">Next Research Actions</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-gray-400">
            <div>
              <span className="text-amber-300 font-medium">Evergreen — 65+ undisclosed MSPs.</span> Search ChannelE2E for "Westwood acquires", "Helix acquires", "NetGain acquires". Crawl lyratechgroup.com/news exhaustively. Check Crunchbase/PitchBook. Helix had 14 MSPs — 11 unidentified. Westwood had 11 — 5 unidentified.
            </div>
            <div>
              <span className="text-amber-300 font-medium">Other platforms.</span> Coretelligent (7+ unnamed), Magna5 (9 unnamed), The 20 MSP (~25 from 2022 unnamed), Brightworks IT, Fulcrum IT, Corsica Technologies, Dataprise — all need individual acquisition research.
            </div>
          </div>
        </div>

        <div className="mt-3 text-[10px] text-gray-700 text-center">
          Sources: CT Acquisitions PE Tracker (May 2026) • ChannelE2E • Evergreen/Lyra/Westwood/Helix Press Releases • BusinessWire • Platform Sites
          <br/>WinTech Partners — Strategy 1: PE-Backed Platform & Holding Company Mapping — June 2026
        </div>
      </div>
    </div>
  );
}
