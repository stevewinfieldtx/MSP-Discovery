# MSP Discovery Business Plan
## WinTech Partners × Bizcise Engagement
### Finding 12,000 Managed Service Providers — The Delta Layer Strategy (12 Discovery Strategies)

---

## Engagement Overview

WinTech Partners is engaged alongside Bizcise to identify 12,000 MSPs for a vendor client. The vendor sells a Windows 10 to Windows 11 migration solution. Bizcise handles standard firmographic and technographic discovery. WinTech's role is twofold: (1) surface the MSPs that standard data platforms miss — the "delta layer" — and (2) execute AI-powered outreach via the DRiX engine stack (TDE, CPP, TrueGraph) to convert identified MSPs into booked meetings.

---

## Three-Layer Architecture

This engagement is built as a sequential pipeline. Each layer filters the output of the previous layer, narrowing from the broadest possible universe to the vendor's ideal buyer.

**Layer 1 — Discovery (this document).** Cast the widest net. Find everything that walks, talks, or operates like an MSP — including companies in adjacent industries (data centers, copier/print dealers, telecoms, security integrators) that have added managed services as a business function but don't self-identify as MSPs. The 12 discovery strategies below are designed to produce the maximum raw universe of MSP and MSP-adjacent companies.

**Layer 2 — Revenue Qualification.** Once the raw universe is assembled, apply signals to identify MSPs operating at $1M+ annual revenue. This is a separate methodology involving employee count proxies, RMM seat volume estimates, office footprint, job posting frequency and role seniority, vendor tier status, and other indicators that correlate to revenue without requiring database access. Layer 2 is outside the scope of this document and will be developed as a follow-on workstream.

**Layer 3 — Migration Relevance.** From the revenue-qualified set, identify MSPs whose client bases are likely still running Windows 10 endpoints and who need migration tooling to execute at scale. Relevance signals include client industry verticals, endpoint fleet size estimates, compliance requirements (HIPAA, PCI-DSS, SOC 2 all require supported operating systems), and whether the MSP has publicly discussed Windows migration challenges. Layer 3 is outside the scope of this document and will be developed as a follow-on workstream.

**This document covers Layer 1 — Discovery — exclusively.** Layers 2 and 3 will be built on top of the discovery output.

---

## The Discovery Gap — Why Standard Methods Fall Short

Standard firmographic/technographic platforms (Apollo, ZoomInfo, and equivalent) miss MSPs for four structural reasons:

**Identity masking.** Many MSPs don't self-identify as MSPs. They registered as "IT consulting," "technology solutions," or "computer services." Their NAICS/SIC codes don't reflect managed services. Firmographic classifiers miss them entirely.

**Scale invisibility.** Micro-MSPs (2–10 employees, 50–300 managed endpoints) fall below data vendor thresholds. They have minimal web presence, no PR footprint, and don't appear in business databases. They are real businesses with real recurring revenue that vendors want to reach.

**Structural concealment.** PE-backed roll-up platforms acquire MSPs that continue operating under their original brand. A firmographic scan finds "Wolf Consulting" without knowing it's part of a billion-dollar platform (Lyra/Evergreen). The ownership graph of the MSP industry is invisible to standard databases.

**Adjacent industry convergence.** The MSP function has been adopted by companies in data centers/colocation, copier/print dealerships, telecom/ISP, physical security integration, accounting/business services, and traditional VARs. These companies manage endpoints, sell monthly contracts, and run RMM tools — but their NAICS code, brand identity, and industry classification say something else entirely. No MSP-focused database, directory, or ranking captures them because they don't use the label. This is the largest and fastest-growing blind spot in MSP discovery.

WinTech's 12 discovery strategies are designed to penetrate each of these blind spots.

---

## Discovery Strategy 1: PE-Backed Platform & Holding Company Mapping

**What it is:** Build a comprehensive ownership graph of every PE-backed MSP platform, their portfolio companies, and acquisition history.

**Why it works:** PE was involved in 72% of MSP acquisitions in 2025. Decentralized holding companies like Evergreen/Lyra (100+ MSPs), New Charter Technologies, Brightworks IT, and Fulcrum IT preserve acquired brands — meaning each subsidiary looks like an independent MSP to standard databases. Mapping ownership unlocks hundreds of confirmed MSPs and provides the vendor client with intelligence no one else delivers.

**Known active platforms to map:**
- Evergreen Services Group / Lyra Technology Group (100+ MSPs, $1B ARR, Alpine Investors)
- New Charter Technologies (Oval Partners)
- Thrive Networks (Court Square + Berkshire Partners, ~$400M revenue)
- Ntiva (PSP Capital / Pritzker)
- Dataprise
- Coretelligent (Norwest Equity Partners)
- Integris IT (OMERS Private Equity)
- Magna5 (AEA Investors)
- The 20 MSP
- Brightworks IT (Cloud Equity Group)
- Fulcrum IT
- Corsica Technologies
- Sourcepass
- Medicus IT (healthcare vertical)
- XTIUM (merger of ASTG + Evolve IP)

**Method:** Crawl press releases, Crunchbase, PitchBook references, SEC filings, ChannelE2E/Channel Futures acquisition coverage, and each platform's own news pages. Cross-reference with M&A trackers (CT Acquisitions PE Roll-Up Tracker, M&A Signal, Solganick).

**Estimated yield:** 500–800 individually identifiable MSPs.

**Bonus value:** This mapping is a deliverable in itself — the vendor client gets not just "here are MSPs" but "here's who owns them," which changes their partnership and pricing strategy.

---

## Discovery Strategy 2: Vendor Partner Locator Exhaustion

**What it is:** Systematically crawl the partner directories of every vendor, distributor, and tool provider whose partner base is predominantly or exclusively MSPs.

**Why it works:** MSPs register with their tool vendors and distributors. No single directory has all MSPs, but stacking 25–40 directories with deduplication produces deep coverage that no single data vendor can match.

**Target directories (MSP-heavy or MSP-only):**

*Cloud Distributors (MSP-only customer base):*
- Pax8
- Sherweb
- Ingram Micro Cloud

*RMM/PSA Vendors:*
- ConnectWise partner locator
- Datto/Kaseya partner pages
- NinjaOne/NinjaRMM
- Syncro
- Atera
- HaloPSA / Autotask

*Security Vendors (heavy MSP partner programs):*
- Huntress
- SentinelOne
- Threatlocker
- Blackpoint Cyber
- Acronis
- Sophos MSP program
- Fortinet MSSP program

*Backup & BCDR:*
- Axcient
- Veeam VCSP (Cloud & Service Provider)
- Datto (BCDR-specific)
- Cove Data Protection (N-able)

*Documentation & Operations:*
- IT Glue partner/user community
- Hudu
- Liongard

*Major Vendor MSP Programs:*
- Microsoft Solution Partner (MSP-specific competencies)
- Cisco Meraki MSP program
- Dell Technologies MSP partner program
- HP Amplify MSP track
- Lenovo partner portal (MSP segment)

**Method:** Automated crawling where possible, manual extraction where necessary. Deduplicate across all sources. Each MSP gets tagged with which directories they appeared in (this becomes enrichment data for outreach — knowing an MSP's tool stack before you contact them).

**Estimated yield:** 3,000–5,000 unique MSPs (with significant overlap reduction after dedup).

---

## Discovery Strategy 3: Job Board Reverse Lookup

**What it is:** Scrape job postings (current and historical) from Indeed, LinkedIn, ZipRecruiter, and Glassdoor for companies posting roles that contain MSP-definitive keywords.

**Why it works:** A company that posts a job for a "ConnectWise Administrator," "NOC Technician L2," "vCIO," or "Service Desk Engineer" using RMM/PSA tool names is an MSP. This is behavioral identification — not what the company says it is, but what it actually does. Break-fix shops and pure VARs don't hire these roles.

**Target keywords:**
- Tool-specific: ConnectWise, Autotask, Datto, NinjaRMM, Kaseya, Syncro, IT Glue, Acronis, Axcient, HaloPSA
- Role-specific: NOC Technician, vCIO, Service Desk Engineer, Managed Services Engineer, Client Technology Manager, Escalation Engineer
- Hybrid signals: "managed services" + "help desk," "RMM" + "monitoring," "PSA" + "ticketing"

**Method:** Scrape job boards with keyword filters. Extract company name, location, and posting date. Deduplicate against master list. Historical postings are valuable — catches MSPs not currently hiring.

**Estimated yield:** 1,500–3,000 unique MSPs (high confidence classification).

---

## Discovery Strategy 4: Google Business Profile Mining

**What it is:** Systematically search Google Maps for MSP-related service terms across every Metropolitan Statistical Area (MSA) and secondary market in the United States.

**Why it works:** The micro-MSPs that don't appear in any data vendor's database *do* have Google Business listings because local search is how they get customers. This is the only method that reliably surfaces 2–10 person MSPs in secondary and tertiary markets.

**Search terms to query per metro:**
- "managed IT services [city]"
- "IT support [city]"
- "managed service provider [city]"
- "outsourced IT [city]"
- "business IT support [city]"
- "computer support for business [city]"

**Method:** Automated Google Maps API queries across all ~380 US MSAs plus key secondary markets. Extract business name, address, phone, website URL, and review count. Filter for businesses with review content mentioning managed services, monthly contracts, or IT support.

**Estimated yield:** 2,000–4,000 unique MSPs (including high percentage of micro-MSPs invisible to other methods).

---

## Discovery Strategy 5: Industry List & Community Aggregation

**What it is:** Aggregate every publicly available MSP ranking, award list, membership directory, and event attendee roster.

**Why it works:** These are curated, validated lists of companies that have self-identified as MSPs through the act of applying, joining, or attending. The confidence level is near 100%.

**Target lists and communities:**
- Channel Futures MSP 501 (annual, all years available)
- CRN MSP 500 (Pioneer 250 + Elite 150)
- ASCII Group membership
- CompTIA MSP community / ISAO members
- Robin Robins' Technology Marketing Toolkit members (visible via testimonials, case studies, event photos)
- ChannelPro Network SMB Forum attendees
- IT Nation Connect attendee/sponsor lists (historical programs often online)
- DattoCon attendee/sponsor lists
- Pax8 Beyond attendee/sponsor lists
- CharTec Academy participants
- HTG Peer Groups (now ConnectWise) members
- TruMethods members
- GlassHive user base
- MSP Alliance members
- ChannelProNetwork readers/community

**Method:** Scrape each list, extract company names, deduplicate against master. Multi-year historical lists increase coverage since MSPs rotate on and off rankings.

**Estimated yield:** 1,500–2,500 unique MSPs (very high confidence).

---

## Discovery Strategy 6: Community & Social Signal Mining

**What it is:** Extract MSP identity signals from online communities where MSP owners and technicians self-identify through their participation.

**Why it works:** MSPs that are invisible to databases are active in peer communities. They discuss their tool stacks, client counts, revenue ranges, and regional markets in enough detail to identify and locate them.

**Target communities:**
- Reddit r/msp (~180K+ members)
- Reddit r/sysadmin (MSP crossover posts)
- MSP-focused Facebook groups (MSP Owners, IT Nation alumni groups)
- MSP-focused Slack/Discord communities
- LinkedIn MSP groups
- Spiceworks community (MSP section)

**Method:** Monitor and extract posts where users mention company-identifying details (region + tool stack + client count is usually enough to cross-reference). This is lower volume but surfaces MSPs that no other method catches.

**Estimated yield:** 300–800 unique MSPs (highest effort per MSP, but catches the otherwise invisible).

---

## Discovery Strategy 7: Podcast, Webinar & Content Guest Mining

**What it is:** Extract MSP company names from MSP-focused podcast guest lists, webinar speaker rosters, and vendor case studies.

**Why it works:** Every MSP owner who appears on a channel podcast or in a vendor case study is a confirmed, identifiable MSP. Show notes typically include company name and location.

**Target sources:**
- MSP Voice podcast
- The MSP Show
- Paul Green's MSP Marketing Podcast
- Uncle Marv's IT Business Podcast
- ASCII Edge podcast
- ChannelPro Weekly podcast
- Vendor case studies (ConnectWise, Datto, Huntress, SentinelOne, etc.)
- Vendor webinar speaker lists
- YouTube MSP channel interviews

**Method:** Crawl episode listings and show notes. Extract guest company names. Cross-reference with master list.

**Estimated yield:** 500–1,000 unique MSPs.

---

## Discovery Strategy 8: DNS / Certificate Transparency / Infrastructure Fingerprinting

**What it is:** Use technical infrastructure signals to identify companies operating as MSPs based on their actual operational footprint rather than their marketing claims.

**Why it works:** MSPs leave structural fingerprints in how they manage client infrastructure. These signals are invisible to firmographic databases but provably identify managed service operations.

**Methods:**

*Certificate Transparency (crt.sh):* MSPs provision SSL certificates for client domains. A company whose infrastructure is associated with certificates across dozens of unrelated business domains is managing those environments.

*DNS/MX Record Clustering:* If 30–50 small business domains all point to the same nameservers or MX records operated by one company, that company is almost certainly providing managed services. Tools: SecurityTrails, passive DNS databases.

*Reverse IP Clustering:* Multiple client websites or services hosted on infrastructure traceable to a single IT company signals managed hosting/services.

**Estimated yield:** 500–1,500 unique MSPs (high technical effort, very high confidence, catches the "accidental MSP" that manages infrastructure without calling itself an MSP).

---

## Discovery Strategy 9: State Business Registration & DBA Mining

**What it is:** Query Secretary of State databases for business registrations containing MSP-indicative keywords in business name or DBA filings.

**Why it works:** Companies that formalized their MSP identity legally (in their registered name or DBA) but never built a web presence are invisible to web scraping but visible in public records.

**Target keywords in registrations:**
- "managed services"
- "managed IT"
- "IT solutions"
- "technology management"
- "network management"
- "IT support services"

**Method:** Query SOS databases state by state (many are searchable online). Filter for active businesses. Cross-reference against master list.

**Estimated yield:** 500–1,000 unique MSPs.

---

## Discovery Strategy 10: Reverse Ad Intelligence

**What it is:** Use competitive intelligence platforms (SpyFu, SEMrush, Ahrefs) to identify companies actively bidding on MSP-related Google Ads keywords.

**Why it works:** A company spending money on "managed IT services [city]" or "outsourced IT support" is behaviorally identifying as an MSP through their advertising spend. This is intent data — stronger than any self-reported classification.

**Target keywords to reverse-lookup:**
- "managed IT services [city]"
- "outsourced IT support"
- "monthly IT support"
- "IT managed services near me"
- "small business IT support"

**Method:** Use SEMrush/SpyFu to identify all advertisers bidding on these terms. Extract company names and domains. Deduplicate.

**Estimated yield:** 1,000–2,000 unique MSPs.

---

## Discovery Strategy 11: Glassdoor & Employee Review Language Classification

**What it is:** Analyze employee reviews on Glassdoor and Indeed to identify companies where employee language patterns indicate MSP operations.

**Why it works:** MSP employees use distinctive language — "tickets," "SLAs," "client onboarding," "after-hours on-call," "endpoint management," "NOC." VAR employees talk about "deals," "quota," "partner margins." The language in reviews is an unintentional but reliable classifier, especially for companies whose public-facing identity doesn't clearly indicate MSP status.

**Method:** Search Glassdoor for companies in the IT services sector. Analyze review text for MSP-indicative language clusters. Flag companies with high MSP language density.

**Estimated yield:** 300–700 unique MSPs (supplementary method, good for confirming ambiguous companies).

---

## Discovery Strategy 12: Adjacent Industry Convergence Mapping

**What it is:** Identify companies in non-MSP industries that have functionally become managed service providers by adding recurring IT management to their core business — without ever adopting the MSP label, changing their NAICS/SIC code, or repositioning their brand.

**Why it works:** The term "MSP" is no longer a business type — it's a business function. That function is being bolted onto multiple adjacent industries. These companies are invisible to every MSP-focused database, directory, and ranking because they don't self-identify as MSPs. But they manage endpoints, sell monthly contracts, run RMM tools, and compete directly with traditional MSPs for the same SMB clients. They represent a significant untapped segment that the vendor client's competitors aren't reaching.

**Adjacent industries to map:**

*Data Centers & Colocation Providers:* Companies offering colocation combined with managed services — hybrid cloud management, 24/7 monitoring, disaster recovery, security management. Any data center with an NOC monitoring customer environments is functionally an MSP. Target companies advertising "managed hosting," "managed cloud," or "hybrid infrastructure management" alongside rack space. Sources: Data Center Map directories, colocation comparison sites, Cloudscene, DataCenterHawk.

*Copier/Print Dealers & Office Technology Companies:* The imaging channel has aggressively diversified into managed IT services. Companies like Marco Technologies, Novatech, Impact Networking, Gordon Flesch, Les Olson, and ImageNet Consulting operate as full MSPs but are classified as office equipment dealers. Their industry association is the BTA (Business Technology Association), their ERP is typically e-automate (ECI Software), and their trade publications are The Imaging Channel and The Cannata Report. Sources: BTA member directory, Imaging Channel community, ECI Software customer lists, Xerox/Ricoh/Canon dealer locators filtered for "IT services."

*Telecom Companies, ISPs & WISPs:* Regional telcos, wireless ISPs, and connectivity providers that layered managed IT services on top of their infrastructure business. Spectrotel ranked #33 on the 2025 MSP 501 despite being historically a telecom aggregator. Sources: WISPA (Wireless Internet Service Providers Association) member directory, state telecom association directories, NTCA (rural broadband) member lists, companies advertising "business IT support" alongside internet/phone services.

*Physical Security & AV Integrators:* Companies that install surveillance, access control, and audiovisual systems have moved into network management because their systems require managed switches, firewalls, and VLANs. They're functionally managing client IT infrastructure but classified as security integrators. Sources: SDM Magazine top integrator lists, Security Industry Association (SIA) member directory, PSA Security Network member directory, NSCA (National Systems Contractors Association).

*Accounting & Business Services Firms:* Tax and accounting firms serving SMBs that added "technology advisory" and evolved into endpoint management, backup, and security-as-a-service. Registered as accounting/consulting firms. Sources: Cross-reference CPA firm directories with technology service offerings on their websites.

*VARs That Evolved:* Traditional value-added resellers that added break-fix, then remote monitoring, then monthly managed contracts — without ever rebranding from "solutions provider" to "MSP." Their revenue model is recurring managed services but their identity hasn't caught up. Sources: Vendor VAR/partner directories filtered for companies offering "managed services" or "monthly support" alongside hardware sales.

**Method:** For each adjacent industry, identify the relevant trade associations, directories, and publications. Crawl member/dealer lists. Cross-reference with managed services language on company websites (keyword scan for "managed services," "monthly IT support," "24/7 monitoring," "endpoint management," "NOC"). Companies matching both criteria (adjacent industry membership + managed services language) are flagged as MSP-adjacent.

**Estimated yield:** 1,500–3,000 unique MSP-adjacent companies (medium-high confidence, requires website keyword verification to confirm managed services function).

---

## Yield Summary & Deduplication Strategy

| Strategy | Estimated Raw Yield | Confidence |
|---|---|---|
| 1. PE Platform Mapping | 500–800 | Very High |
| 2. Vendor Partner Locator Exhaustion | 3,000–5,000 | High |
| 3. Job Board Reverse Lookup | 1,500–3,000 | Very High |
| 4. Google Business Profile Mining | 2,000–4,000 | Medium-High |
| 5. Industry Lists & Communities | 1,500–2,500 | Very High |
| 6. Social Signal Mining | 300–800 | Medium |
| 7. Podcast/Content Guest Mining | 500–1,000 | Very High |
| 8. DNS/Cert/Infrastructure Fingerprinting | 500–1,500 | Very High |
| 9. State Business Registration | 500–1,000 | Medium-High |
| 10. Reverse Ad Intelligence | 1,000–2,000 | High |
| 11. Glassdoor Language Classification | 300–700 | Medium |
| 12. Adjacent Industry Convergence | 1,500–3,000 | Medium-High |
| **Raw Total (pre-dedup)** | **13,100–24,300** | |
| **Estimated unique after deduplication** | **6,000–11,000** | |

Combined with Bizcise's firmographic/technographic baseline, the joint engagement should comfortably exceed the 12,000 MSP target.

**Deduplication method:** All discovered MSPs are matched on domain, company name (fuzzy match), phone number, and address. Each MSP record is tagged with discovery source(s), which becomes enrichment metadata for outreach personalization via TDE.

**Note on Layer 2 impact:** The $1M+ revenue filter (Layer 2) will reduce this universe significantly. Micro-MSPs surfaced by Strategies 4, 6, and 9 are most likely to fall below the threshold. Strategies 1, 2, 3, 5, and 12 disproportionately surface MSPs at or above the $1M mark due to the nature of the signals (PE backing, vendor partner program participation, hiring activity, industry award recognition, and adjacent-industry diversification all correlate with scale).

---

## Execution Priority

**Phase 1 — Highest yield, fastest execution:**
- Strategy 5 (Industry Lists) — immediate, lists already exist
- Strategy 2 (Vendor Partner Locators) — highest volume
- Strategy 1 (PE Platform Mapping) — differentiated deliverable

**Phase 2 — High yield, moderate build required:**
- Strategy 3 (Job Board Reverse Lookup) — needs scraping infrastructure
- Strategy 4 (Google Business Mining) — needs API automation
- Strategy 10 (Reverse Ad Intelligence) — needs SEMrush/SpyFu access
- Strategy 12 (Adjacent Industry Convergence) — needs trade association directory crawling + website keyword verification

**Phase 3 — Supplementary and ongoing:**
- Strategy 7 (Podcast/Content Mining)
- Strategy 8 (DNS/Infrastructure Fingerprinting)
- Strategy 6 (Social Signal Mining)
- Strategy 9 (State Business Registrations)
- Strategy 11 (Glassdoor Classification)

---

## Deliverable to Vendor Client

The final deliverable is not just a list. It is a three-layer enriched MSP intelligence database.

**Layer 1 output (this plan) provides:**

1. **Company identity:** Name, DBA, domain, address, phone, primary contact
2. **MSP classification:** Traditional MSP, MSP-adjacent (with sub-type: data center, copier/print, telecom, security integrator, accounting, evolved VAR), or PE platform subsidiary
3. **Classification confidence:** Discovery source(s), number of corroborating sources, confidence score
4. **Ownership intelligence:** PE-backed platform affiliation (if any), parent company, acquisition date
5. **Tool stack signals:** Known RMM/PSA/security tools (from partner directory presence and job postings)

**Layer 2 output (future workstream) adds:**

6. **Revenue qualification:** Estimated revenue tier based on employee count, hiring activity, vendor tier status, office footprint, and other proxy signals — filtered to $1M+ annually

**Layer 3 output (future workstream) adds:**

7. **Migration relevance score:** Likelihood that the MSP's client base includes Windows 10 endpoints requiring migration, based on client industry verticals, endpoint fleet estimates, compliance exposure, and public migration-related content
8. **Engagement readiness:** DRiX-scored based on TDE decomposition, CPP communication profile, and TrueGraph relationship mapping

This transforms a commodity data pull into an intelligence asset that no competing provider can replicate.

---

*WinTech Partners | The Delta Layer*
*Prepared June 2026*
