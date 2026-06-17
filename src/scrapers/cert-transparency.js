// Strategy 8: Certificate Transparency via crt.sh
// Find companies managing multiple client domains by cert issuance patterns

const axios = require('axios');

module.exports = {
  async search(organization, insertMSP) {
    let inserted = 0, total = 0;

    try {
      const { data } = await axios.get('https://crt.sh/', {
        params: { q: `%${organization}%`, output: 'json' },
        timeout: 30000,
      });

      if (!Array.isArray(data)) return { total: 0, inserted: 0 };

      // Group certificates by organization to find MSP patterns
      const orgDomains = {};
      for (const cert of data) {
        const org = cert.issuer_name || '';
        const domain = cert.common_name || '';
        if (!orgDomains[org]) orgDomains[org] = new Set();
        orgDomains[org].add(domain);
      }

      // Companies managing certs for 10+ unrelated domains are likely MSPs
      for (const [org, domains] of Object.entries(orgDomains)) {
        if (domains.size >= 10) {
          total++;
          const result = await insertMSP({
            name: org,
            category: 'traditional_msp',
            confidence: 'medium',
            strategy_id: 8,
            source_name: `crt.sh:${organization}`,
          });
          if (result.action === 'inserted') inserted++;
        }
      }
    } catch (err) {
      console.error('crt.sh error:', err.message);
    }

    return { total, inserted };
  }
};
