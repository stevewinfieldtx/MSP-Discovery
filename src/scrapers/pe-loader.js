// Strategy 1: PE Platform Mapping - Load known PE-owned MSPs
// This is our pre-researched dataset of 100+ MSPs owned by PE platforms

const PE_MSPS = [
  // Evergreen / Lyra - Original Lyra
  { name: "Wolf Consulting", city: "Pittsburgh", state: "PA", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", pe_acquisition_date: "2017-12", confidence: "high" },
  { name: "Tech-Keys", state: "NY", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", confidence: "high" },
  { name: "JENLOR Integrations", state: "NJ", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", confidence: "high" },
  { name: "Beringer Technology Group", state: "NJ", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", confidence: "high" },
  { name: "Xpert Technologies", country: "CA", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", confidence: "high" },
  { name: "Starport Managed Services", state: "IL", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", confidence: "high" },
  // Evergreen - Westwood
  { name: "Executech", city: "South Jordan", state: "UT", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", confidence: "high" },
  { name: "Interlaced", city: "San Francisco", state: "CA", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", confidence: "high" },
  { name: "Integritek", state: "GA", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", confidence: "high" },
  { name: "Nucleus", state: "CA", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", confidence: "high" },
  { name: "Prototype:IT", city: "Lewisville", state: "TX", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", confidence: "high" },
  { name: "Sentant", city: "San Francisco", state: "CA", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", confidence: "high" },
  { name: "Z7 Networks", city: "Seattle", state: "WA", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", confidence: "high" },
  // Evergreen - Helix/NetGain
  { name: "NetGain Technologies", city: "Lexington", state: "KY", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", confidence: "high" },
  { name: "4EOS", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", confidence: "high" },
  { name: "Cyber Solutions", city: "Anderson", state: "SC", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", confidence: "high" },
  // Evergreen - Standalone / Post-unification
  { name: "VirtualArmour", city: "Denver", state: "CO", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", pe_acquisition_date: "2021", confidence: "high" },
  { name: "Telco Experts", city: "New York", state: "NY", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", pe_acquisition_date: "2021-07", confidence: "high" },
  { name: "High Touch Technologies", state: "KS", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", pe_acquisition_date: "2024", confidence: "high" },
  { name: "DKBinnovative", city: "Dallas", state: "TX", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", pe_acquisition_date: "2024-06", confidence: "high" },
  { name: "Optimising IT", country: "GB", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", pe_acquisition_date: "2025", confidence: "high" },
  { name: "PCH Technologies", city: "Philadelphia", state: "PA", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", pe_acquisition_date: "2025-06", confidence: "high" },
  { name: "REDD", city: "Brisbane", country: "AU", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", pe_acquisition_date: "2025-06", confidence: "high" },
  { name: "ImageQuest", city: "Nashville", state: "TN", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", pe_acquisition_date: "2025-07", confidence: "high" },
  { name: "LAN Solutions Corp", country: "CA", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", pe_acquisition_date: "2025-09", confidence: "high" },
  { name: "Corporate Networks", country: "CA", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", pe_acquisition_date: "2025-09", confidence: "high" },
  { name: "The ITeam", country: "CA", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", pe_acquisition_date: "2025-09", confidence: "high" },
  { name: "CT Group", city: "Perth", country: "AU", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", pe_acquisition_date: "2025", confidence: "high" },
  { name: "Lancom Technology", city: "Auckland", country: "NZ", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", pe_acquisition_date: "2025", confidence: "high" },
  { name: "Blackbird IT", country: "AU", pe_parent: "Evergreen / Lyra", pe_sponsor: "Alpine Investors", pe_acquisition_date: "2025-10", confidence: "high" },

  // Thrive Networks
  { name: "SouthTech", state: "FL", pe_parent: "Thrive", pe_sponsor: "Court Square + Berkshire", pe_acquisition_date: "2022-03", confidence: "high" },
  { name: "Preemo IT Support", city: "Miami", state: "FL", pe_parent: "Thrive", pe_sponsor: "Court Square + Berkshire", pe_acquisition_date: "2022", confidence: "high" },
  { name: "DSM", state: "FL", pe_parent: "Thrive", pe_sponsor: "Court Square + Berkshire", pe_acquisition_date: "2022", confidence: "high" },
  { name: "Edge Technology Group", pe_parent: "Thrive", pe_sponsor: "Court Square + Berkshire", pe_acquisition_date: "2022", confidence: "high" },
  { name: "Custard Technical Services", country: "GB", pe_parent: "Thrive", pe_sponsor: "Court Square + Berkshire", pe_acquisition_date: "2022-11", confidence: "high" },
  { name: "Storagepipe Solutions", city: "Toronto", country: "CA", pe_parent: "Thrive", pe_sponsor: "Court Square + Berkshire", pe_acquisition_date: "2023", confidence: "high" },
  { name: "4IT", city: "Miami", state: "FL", pe_parent: "Thrive", pe_sponsor: "Court Square + Berkshire", pe_acquisition_date: "2023-11", confidence: "high" },
  { name: "Safety Net", state: "MI", pe_parent: "Thrive", pe_sponsor: "Court Square + Berkshire", pe_acquisition_date: "2024-10", confidence: "high" },
  { name: "Secured Network Services", state: "NH", pe_parent: "Thrive", pe_sponsor: "Court Square + Berkshire", pe_acquisition_date: "2025-02", confidence: "high" },
  { name: "Abacode", pe_parent: "Thrive", pe_sponsor: "Court Square + Berkshire", pe_acquisition_date: "2025-07", confidence: "high" },
  { name: "Baroan Technologies", state: "NJ", pe_parent: "Thrive", pe_sponsor: "Court Square + Berkshire", pe_acquisition_date: "2025-07", confidence: "high" },
  { name: "VitalCORE", state: "MI", pe_parent: "Thrive", pe_sponsor: "Court Square + Berkshire", pe_acquisition_date: "2025-09", confidence: "high" },
  { name: "Worksighted", city: "Holland", state: "MI", pe_parent: "Thrive", pe_sponsor: "Court Square + Berkshire", pe_acquisition_date: "2025-11", confidence: "high" },

  // New Charter Technologies
  { name: "ADNET Technologies", city: "Rocky Hill", state: "CT", pe_parent: "New Charter", pe_sponsor: "Oval Partners", pe_acquisition_date: "2021-09", confidence: "high" },
  { name: "TECH II Business Services", pe_parent: "New Charter", pe_sponsor: "Oval Partners", confidence: "high" },
  { name: "Sage CAD Applications", pe_parent: "New Charter", pe_sponsor: "Oval Partners", confidence: "high" },
  { name: "Vested Technologies", pe_parent: "New Charter", pe_sponsor: "Oval Partners", confidence: "high" },
  { name: "GraVoc", pe_parent: "New Charter", pe_sponsor: "Oval Partners", pe_acquisition_date: "2024", confidence: "high" },
  { name: "ICG", pe_parent: "New Charter", pe_sponsor: "Oval Partners", pe_acquisition_date: "2024", confidence: "high" },
  { name: "Dynamic Edge", city: "Ann Arbor", state: "MI", pe_parent: "New Charter", pe_sponsor: "Oval Partners", pe_acquisition_date: "2024-08", confidence: "high" },
  { name: "Netropole", city: "Portland", state: "OR", pe_parent: "New Charter", pe_sponsor: "Oval Partners", pe_acquisition_date: "2024-10", confidence: "high" },
  { name: "Verus", pe_parent: "New Charter", pe_sponsor: "Oval Partners", pe_acquisition_date: "2025-01", confidence: "high" },
  { name: "ProTech IT Solutions", city: "Melville", state: "NY", pe_parent: "New Charter", pe_sponsor: "Oval Partners", pe_acquisition_date: "2025-01", confidence: "high" },
  { name: "Computer Transition Services", city: "Lubbock", state: "TX", pe_parent: "New Charter", pe_sponsor: "Oval Partners", pe_acquisition_date: "2025-01", confidence: "high" },
  { name: "Orchestrate AI Labs", pe_parent: "New Charter", pe_sponsor: "Oval Partners", pe_acquisition_date: "2025-02", confidence: "high" },
  { name: "Element Technologies", pe_parent: "New Charter", pe_sponsor: "Oval Partners", pe_acquisition_date: "2025-03", confidence: "high" },
  { name: "Stronghold Data", city: "Joplin", state: "MO", pe_parent: "New Charter", pe_sponsor: "Oval Partners", confidence: "high" },
  { name: "DS Tech", city: "Escanaba", state: "MI", pe_parent: "New Charter", pe_sponsor: "Oval Partners", confidence: "high" },
  { name: "NetSource One", state: "MI", pe_parent: "New Charter", pe_sponsor: "Oval Partners", confidence: "high" },
  { name: "Olmec Systems", state: "NJ", pe_parent: "New Charter", pe_sponsor: "Oval Partners", confidence: "high" },
  { name: "Biz Technology Solutions", city: "Mooresville", state: "NC", pe_parent: "New Charter", pe_sponsor: "Oval Partners", confidence: "high" },

  // Coretelligent
  { name: "SoundView IT Solutions", pe_parent: "Coretelligent", pe_sponsor: "Norwest Equity", pe_acquisition_date: "2019-11", confidence: "high" },
  { name: "United Technology Group", pe_parent: "Coretelligent", pe_sponsor: "Norwest Equity", pe_acquisition_date: "2020", confidence: "high" },
  { name: "Soundshore Technology Group", city: "Stamford", state: "CT", pe_parent: "Coretelligent", pe_sponsor: "Norwest Equity", pe_acquisition_date: "2021", confidence: "high" },
  { name: "Lighthouse Technology Partners", city: "Greenwich", state: "CT", pe_parent: "Coretelligent", pe_sponsor: "Norwest Equity", pe_acquisition_date: "2022", confidence: "high" },
  { name: "Chateaux", city: "Norwalk", state: "CT", pe_parent: "Coretelligent", pe_sponsor: "Norwest Equity", pe_acquisition_date: "2022", confidence: "high" },
  { name: "NetCom Systems", city: "Roswell", state: "GA", pe_parent: "Coretelligent", pe_sponsor: "Norwest Equity", pe_acquisition_date: "2023", confidence: "high" },
  { name: "Advanced Network Products", city: "Philadelphia", state: "PA", pe_parent: "Coretelligent", pe_sponsor: "Norwest Equity", pe_acquisition_date: "2023-09", confidence: "high" },

  // Ntiva
  { name: "The Purple Guys", pe_parent: "Ntiva", pe_sponsor: "PSP Capital (Pritzker)", pe_acquisition_date: "2023", confidence: "high" },
  { name: "Middleground Technologies", pe_parent: "Ntiva", pe_sponsor: "PSP Capital (Pritzker)", pe_acquisition_date: "2023-12", confidence: "high" },

  // Sourcepass
  { name: "Suite3", pe_parent: "Sourcepass", pe_sponsor: "Metropolitan Partners", pe_acquisition_date: "2022-03", confidence: "high" },
  { name: "CompuWorks", pe_parent: "Sourcepass", pe_sponsor: "Metropolitan Partners", pe_acquisition_date: "2022", confidence: "high" },
  { name: "A.D.B.", pe_parent: "Sourcepass", pe_sponsor: "Metropolitan Partners", pe_acquisition_date: "2022", confidence: "high" },
  { name: "SSD Technology Partners", city: "Wilmington", state: "DE", pe_parent: "Sourcepass", pe_sponsor: "Metropolitan Partners", pe_acquisition_date: "2022-07", confidence: "high" },
  { name: "Total Technology Solutions", city: "New York", state: "NY", pe_parent: "Sourcepass", pe_sponsor: "Metropolitan Partners", pe_acquisition_date: "2022-07", confidence: "high" },
  { name: "machineLOGIC", pe_parent: "Sourcepass", pe_sponsor: "Metropolitan Partners", pe_acquisition_date: "2023-05", confidence: "high" },
  { name: "Proxios", pe_parent: "Sourcepass", pe_sponsor: "Metropolitan Partners", pe_acquisition_date: "2023-05", confidence: "high" },
  { name: "Infinity Computer Systems", pe_parent: "Sourcepass", pe_sponsor: "Metropolitan Partners", pe_acquisition_date: "2023", confidence: "high" },
  { name: "Big Green IT", city: "Rocklin", state: "CA", pe_parent: "Sourcepass", pe_sponsor: "Metropolitan Partners", pe_acquisition_date: "2024-02", confidence: "high" },
  { name: "Liberty Technology", state: "GA", pe_parent: "Sourcepass", pe_sponsor: "Metropolitan Partners", pe_acquisition_date: "2025", confidence: "high" },

  // Dataprise
  { name: "Wireless Watchdogs", pe_parent: "Dataprise", pe_sponsor: "Trinity Hunt", pe_acquisition_date: "2021", confidence: "high" },
  { name: "Global Data Vault", pe_parent: "Dataprise", pe_sponsor: "Trinity Hunt", pe_acquisition_date: "2021", confidence: "high" },
  { name: "Cohere Cyber Secure", city: "New York", state: "NY", pe_parent: "Dataprise", pe_sponsor: "Trinity Hunt", pe_acquisition_date: "2023-09", confidence: "high" },
  { name: "PEI", city: "Boulder", state: "CO", pe_parent: "Dataprise", pe_sponsor: "Trinity Hunt", pe_acquisition_date: "2023-11", confidence: "high" },
  { name: "Hooks Systems", city: "Wilmington", state: "NC", pe_parent: "Dataprise", pe_sponsor: "Trinity Hunt", pe_acquisition_date: "2024-05", confidence: "high" },
  { name: "Phoenix IT", city: "Phoenix", state: "AZ", pe_parent: "Dataprise", pe_sponsor: "Trinity Hunt", pe_acquisition_date: "2024-08", confidence: "high" },
  { name: "360IT Partners", city: "Virginia Beach", state: "VA", pe_parent: "Dataprise", pe_sponsor: "Trinity Hunt", pe_acquisition_date: "2024-10", confidence: "high" },
  { name: "Reboot Networks", state: "CA", pe_parent: "Dataprise", pe_sponsor: "Trinity Hunt", pe_acquisition_date: "2024", confidence: "high" },

  // The 20 MSP
  { name: "Dallas Network Services", city: "Dallas", state: "TX", pe_parent: "The 20 MSP", pe_acquisition_date: "2023-02", confidence: "high" },
  { name: "Integrated Business Technologies", pe_parent: "The 20 MSP", pe_acquisition_date: "2023-02", confidence: "high" },
  { name: "Data Tech Cafe", pe_parent: "The 20 MSP", pe_acquisition_date: "2024-02", confidence: "high" },
  { name: "Drivetech", pe_parent: "The 20 MSP", pe_acquisition_date: "2024-03", confidence: "high" },
  { name: "Accurate Computer Solutions", pe_parent: "The 20 MSP", pe_acquisition_date: "2024-03", confidence: "high" },
  { name: "Blue Cactus Consulting", pe_parent: "The 20 MSP", pe_acquisition_date: "2024-03", confidence: "high" },
  { name: "UNI Computers", state: "KS", pe_parent: "The 20 MSP", pe_acquisition_date: "2024-04", confidence: "high" },
  { name: "CyberSecure IT Solutions", state: "FL", pe_parent: "The 20 MSP", pe_acquisition_date: "2024-04", confidence: "high" },
  { name: "The Computing Edge", state: "OK", pe_parent: "The 20 MSP", pe_acquisition_date: "2024-04", confidence: "high" },
  { name: "Collabrance", city: "Cedar Rapids", state: "IA", pe_parent: "The 20 MSP", pe_acquisition_date: "2024-08", confidence: "high" },

  // Magna5
  { name: "Apogee IT Services", city: "Pittsburgh", state: "PA", pe_parent: "Magna5", pe_sponsor: "AEA Investors", confidence: "high" },
  { name: "TCG Network Services", city: "Boston", state: "MA", pe_parent: "Magna5", pe_sponsor: "AEA Investors", confidence: "high" },

  // Integris
  { name: "TechMD / 1nteger Security", pe_parent: "Integris", pe_sponsor: "OMERS Private Equity", pe_acquisition_date: "2025-06", confidence: "high" },

  // XTIUM
  { name: "ASTG", pe_parent: "XTIUM", pe_acquisition_date: "2024", confidence: "high" },
  { name: "Evolve IP", pe_parent: "XTIUM", pe_acquisition_date: "2024", confidence: "high" },
];

module.exports = {
  async load(insertMSP) {
    let inserted = 0, updated = 0;

    for (const msp of PE_MSPS) {
      const result = await insertMSP({
        name: msp.name,
        city: msp.city || null,
        state: msp.state || null,
        country: msp.country || 'US',
        category: 'pe_subsidiary',
        confidence: msp.confidence || 'high',
        pe_parent: msp.pe_parent,
        pe_sponsor: msp.pe_sponsor || null,
        pe_acquisition_date: msp.pe_acquisition_date || null,
        strategy_id: 1,
        source_name: 'pe-data-loader',
      });

      if (result.action === 'inserted') inserted++;
      else if (result.action === 'updated') updated++;
    }

    return { total: PE_MSPS.length, inserted, updated };
  }
};
