// Strategy 4: Google Business Profile Mining
// Uses Google Places API to find MSPs city by city

const axios = require('axios');

const SEARCH_QUERIES = [
  'managed IT services',
  'managed service provider',
  'IT support company',
  'outsourced IT support',
  'business IT support',
];

module.exports = {
  async search(city, state, query, insertMSP) {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY;
    if (!apiKey) throw new Error('GOOGLE_PLACES_API_KEY not set');

    const searchQuery = `${query || SEARCH_QUERIES[0]} ${city} ${state}`;
    let inserted = 0, updated = 0, total = 0;
    let nextPageToken = null;

    do {
      const params = {
        query: searchQuery,
        key: apiKey,
        type: 'establishment',
      };
      if (nextPageToken) params.pagetoken = nextPageToken;

      const { data } = await axios.get(
        'https://maps.googleapis.com/maps/api/place/textsearch/json',
        { params }
      );

      if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
        console.error('Google Places error:', data.status, data.error_message);
        if (data.status === 'REQUEST_DENIED' || data.status === 'OVER_QUERY_LIMIT') {
          throw new Error(`Google Places ${data.status}: ${data.error_message || 'Check API key and enabled APIs'}`);
        }
        break;
      }

      for (const place of (data.results || [])) {
        total++;
        const result = await insertMSP({
          name: place.name,
          address: place.formatted_address,
          city: city,
          state: state,
          website: null, // Would need Place Details API call for website
          category: 'traditional_msp',
          confidence: 'medium',
          strategy_id: 4,
          source_name: `google-maps:${city},${state}`,
        });
        if (result.action === 'inserted') inserted++;
        else if (result.action === 'updated') updated++;
      }

      nextPageToken = data.next_page_token;
      if (nextPageToken) {
        // Google requires a short delay before using next_page_token
        await new Promise(r => setTimeout(r, 2000));
      }
    } while (nextPageToken);

    return { total, inserted, updated, city, state };
  },

  // Batch search across multiple queries for one city
  async searchCity(city, state, insertMSP) {
    let totalInserted = 0, totalFound = 0;

    for (const query of SEARCH_QUERIES) {
      const results = await this.search(city, state, query, insertMSP);
      totalInserted += results.inserted;
      totalFound += results.total;
      // Rate limit between queries
      await new Promise(r => setTimeout(r, 1000));
    }

    return { total: totalFound, inserted: totalInserted, city, state };
  },

  // Get the full list of US MSAs to crawl
  getTopCities() {
    return [
      { city: "New York", state: "NY" }, { city: "Los Angeles", state: "CA" },
      { city: "Chicago", state: "IL" }, { city: "Houston", state: "TX" },
      { city: "Phoenix", state: "AZ" }, { city: "Philadelphia", state: "PA" },
      { city: "San Antonio", state: "TX" }, { city: "San Diego", state: "CA" },
      { city: "Dallas", state: "TX" }, { city: "Austin", state: "TX" },
      { city: "Jacksonville", state: "FL" }, { city: "San Francisco", state: "CA" },
      { city: "Columbus", state: "OH" }, { city: "Charlotte", state: "NC" },
      { city: "Indianapolis", state: "IN" }, { city: "Seattle", state: "WA" },
      { city: "Denver", state: "CO" }, { city: "Nashville", state: "TN" },
      { city: "Portland", state: "OR" }, { city: "Las Vegas", state: "NV" },
      { city: "Memphis", state: "TN" }, { city: "Louisville", state: "KY" },
      { city: "Baltimore", state: "MD" }, { city: "Milwaukee", state: "WI" },
      { city: "Albuquerque", state: "NM" }, { city: "Tucson", state: "AZ" },
      { city: "Fresno", state: "CA" }, { city: "Sacramento", state: "CA" },
      { city: "Atlanta", state: "GA" }, { city: "Kansas City", state: "MO" },
      { city: "Miami", state: "FL" }, { city: "Tampa", state: "FL" },
      { city: "Orlando", state: "FL" }, { city: "Minneapolis", state: "MN" },
      { city: "Cleveland", state: "OH" }, { city: "Pittsburgh", state: "PA" },
      { city: "Cincinnati", state: "OH" }, { city: "St. Louis", state: "MO" },
      { city: "Salt Lake City", state: "UT" }, { city: "Richmond", state: "VA" },
      { city: "Raleigh", state: "NC" }, { city: "Birmingham", state: "AL" },
      { city: "Boise", state: "ID" }, { city: "Des Moines", state: "IA" },
      { city: "Omaha", state: "NE" }, { city: "Little Rock", state: "AR" },
      { city: "Knoxville", state: "TN" }, { city: "Spokane", state: "WA" },
      { city: "Madison", state: "WI" }, { city: "Lexington", state: "KY" },
    ];
  }
};
