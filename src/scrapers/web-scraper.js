// Strategy 2: Vendor Partner Directory Scraper
// Scrapes partner locator pages to extract MSP company names

const axios = require('axios');
const cheerio = require('cheerio');

module.exports = {
  async scrapePartnerDirectory(url, vendorName, insertMSP) {
    let inserted = 0, updated = 0, total = 0;

    try {
      // If Firecrawl API key is available, use it for JS-rendered pages
      if (process.env.FIRECRAWL_API_KEY) {
        return await this.scrapeWithFirecrawl(url, vendorName, insertMSP);
      }

      // Fallback: basic HTTP + Cheerio
      const { data: html } = await axios.get(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; MSPDiscovery/1.0)' },
        timeout: 15000,
      });

      const $ = cheerio.load(html);

      // Generic partner card selectors - adjust per vendor
      const selectors = [
        '.partner-card', '.partner-listing', '.partner-item',
        '[data-partner]', '.result-item', '.company-card',
        '.directory-item', '.listing-card', 'article.partner',
      ];

      for (const sel of selectors) {
        $(sel).each((i, el) => {
          const name = $(el).find('h2, h3, h4, .name, .company-name, .title').first().text().trim();
          const location = $(el).find('.location, .address, .city').first().text().trim();
          const website = $(el).find('a[href*="http"]').first().attr('href');

          if (name && name.length > 2) {
            total++;
          }
        });
      }

      // If no structured data found, try extracting company names from text
      if (total === 0) {
        // Look for list items that look like company names
        $('li, .item, tr').each((i, el) => {
          const text = $(el).text().trim();
          if (text.length > 3 && text.length < 100 && !text.includes('\n')) {
            total++;
          }
        });
      }

      console.log(`Scraped ${url}: found ${total} potential MSPs`);
    } catch (err) {
      console.error(`Scrape error for ${url}:`, err.message);
    }

    return { total, inserted, updated, url, vendor: vendorName };
  },

  async scrapeWithFirecrawl(url, vendorName, insertMSP) {
    const { data } = await axios.post('https://api.firecrawl.dev/v0/scrape', {
      url,
      pageOptions: { onlyMainContent: true },
    }, {
      headers: { Authorization: `Bearer ${process.env.FIRECRAWL_API_KEY}` },
    });

    let inserted = 0, total = 0;
    const content = data.data?.markdown || data.data?.content || '';

    // Extract company names using patterns
    const lines = content.split('\n').filter(l => l.trim().length > 0);
    for (const line of lines) {
      // Heuristic: lines that look like company names (capitalized, no long sentences)
      const trimmed = line.trim().replace(/^[-*#]+\s*/, '');
      if (trimmed.length > 3 && trimmed.length < 80 && /^[A-Z]/.test(trimmed)) {
        total++;
        const result = await insertMSP({
          name: trimmed,
          category: 'traditional_msp',
          confidence: 'medium',
          strategy_id: 2,
          source_name: `vendor:${vendorName || url}`,
          tools_detected: vendorName ? [vendorName] : [],
        });
        if (result.action === 'inserted') inserted++;
      }
    }

    return { total, inserted, updated: 0 };
  }
};
