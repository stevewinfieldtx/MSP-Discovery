# MSP Discovery Engine

Find MSPs on demand for any vendor engagement. Spin up, run discovery across 12 strategies, export results.

## Architecture

- **Backend:** Node.js/Express on Railway
- **Database:** Supabase (PostgreSQL)
- **Scrapers:** Google Maps API, crt.sh, Cheerio/Firecrawl, Indeed

## Quick Start

1. Create a Supabase project. Run `migrations/001_schema.sql` in the SQL editor.
2. Copy `.env.example` to `.env`. Fill in your keys.
3. Deploy to Railway: `railway up`
4. Load PE data: `POST /api/discover/pe-map` — instantly loads 104 confirmed PE-owned MSPs.
5. Start city-by-city Google Maps discovery: `POST /api/discover/google-maps` with `{"city":"Dallas","state":"TX"}`
6. Export anytime: `GET /api/export?category=traditional_msp`

## API Endpoints

### Discovery (run these to find MSPs)

| Method | Endpoint | What it does |
|--------|----------|-------------|
| POST | `/api/discover/pe-map` | Loads 104 PE-owned MSPs (Strategy 1) |
| POST | `/api/discover/google-maps` | Search one city `{city, state, query}` (Strategy 4) |
| POST | `/api/discover/google-maps/batch` | Search multiple cities `{cities: [{city,state}]}` |
| POST | `/api/discover/cert-transparency` | Search crt.sh `{organization}` (Strategy 8) |
| POST | `/api/discover/vendor-directory` | Scrape a partner page `{url, vendor_name}` (Strategy 2) |
| POST | `/api/discover/job-boards` | Search job postings `{keywords, location}` (Strategy 3) |
| POST | `/api/msps` | Add MSPs manually (array or single object) |

### Read & Export

| Method | Endpoint | What it does |
|--------|----------|-------------|
| GET | `/api/stats` | Dashboard stats + recent runs |
| GET | `/api/msps?category=X&state=Y&search=Z` | List MSPs with filters |
| GET | `/api/export?category=X` | Export to CSV |
| GET | `/api/runs` | Discovery run history |

## Workflow for a New Vendor Engagement

```bash
# Step 1: Load PE data (one-time, instant)
curl -X POST https://your-app.railway.app/api/discover/pe-map

# Step 2: Run Google Maps across top 50 cities
curl -X POST https://your-app.railway.app/api/discover/google-maps/batch \
  -H "Content-Type: application/json" \
  -d '{"cities":[{"city":"Dallas","state":"TX"},{"city":"Houston","state":"TX"}]}'

# Step 3: Run job board searches
curl -X POST https://your-app.railway.app/api/discover/job-boards \
  -H "Content-Type: application/json" \
  -d '{"keywords":["ConnectWise","NOC Technician","Datto RMM"]}'

# Step 4: Check progress
curl https://your-app.railway.app/api/stats

# Step 5: Export
curl https://your-app.railway.app/api/export -o msps.csv
```

## MSP Categories

- `traditional_msp` — Self-identified MSPs
- `pe_subsidiary` — PE-owned MSP (mapped via Strategy 1)
- `datacenter_msp` — Data center offering managed services
- `copier_msp` — Copier/print dealer with managed IT
- `telecom_msp` — Telecom/ISP/WISP offering managed IT
- `security_integrator_msp` — Physical security company managing networks
- `var_evolved` — VAR that transitioned to managed services
- `accounting_msp` — Accounting firm offering tech services

## Adding New Strategies

Each scraper is a module in `src/scrapers/`. Create a new file, export a function that accepts `insertMSP`, and add a route in `server.js`. The dedup and database handling is automatic.

## Environment Variables

| Variable | Required | For |
|----------|----------|-----|
| SUPABASE_URL | Yes | Database |
| SUPABASE_SERVICE_KEY | Yes | Database |
| GOOGLE_PLACES_API_KEY | Strategy 4 | Google Maps mining |
| FIRECRAWL_API_KEY | Strategy 2 | Better vendor directory scraping |
| OPENROUTER_API_KEY | Optional | AI classification |
# MSP-Discovery
