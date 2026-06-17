// Strategy 3: Job Board Reverse Lookup
// Find companies posting MSP-specific job roles
// Uses web scraping of Indeed search results

const axios = require('axios');
const cheerio = require('cheerio');

const MSP_KEYWORDS = {
  tools: ['ConnectWise', 'Autotask', 'Datto RMM', 'NinjaRMM', 'Kaseya VSA', 'Syncro', 'IT Glue', 'Acronis', 'HaloPSA'],
  roles: ['NOC Technician', 'vCIO', 'Service Desk Engineer', 'Managed Services Engineer', 'Escalation Engineer'],
  hybrid: ['managed services help desk', 'RMM monitoring', 'PSA ticketing'],
};

module.exports = {
  async search(keywords, location, insertMSP) {
    let inserted = 0, updated = 0, total = 0;
    const companiesFound = new Set();

    for (const keyword of keywords) {
      try {
        // Search Indeed
        const query = encodeURIComponent(keyword);
        const loc = location ? `&l=${encodeURIComponent(location)}` : '';
        const url = `https://www.indeed.com/jobs?q=${query}${loc}`;

        const { data: html } = await axios.get(url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          },
          timeout: 15000,
        });

        const $ = cheerio.load(html);

        // Extract company names from job listings
        $('[data-company-name], .companyName, .company').each((i, el) => {
          const company = $(el).text().trim();
          if (company && !companiesFound.has(company.toLowerCase())) {
            companiesFound.add(company.toLowerCase());
            total++;
          }
        });

        // Rate limit
        await new Promise(r => setTimeout(r, 2000));
      } catch (err) {
        console.error(`Job search error for "${keyword}":`, err.message);
      }
    }

    // Insert unique companies
    for (const companyName of companiesFound) {
      const result = await insertMSP({
        name: companyName,
        category: 'traditional_msp',
        confidence: 'high', // Job postings with MSP tools = very high signal
        strategy_id: 3,
        source_name: `indeed:${keywords.join(',')}`,
        tools_detected: keywords.filter(k => MSP_KEYWORDS.tools.includes(k)),
      });
      if (result.action === 'inserted') inserted++;
      else if (result.action === 'updated') updated++;
    }

    return { total, inserted, updated, keywords_searched: keywords.length };
  },

  // Get all recommended keywords
  getKeywords() {
    return MSP_KEYWORDS;
  }
};
