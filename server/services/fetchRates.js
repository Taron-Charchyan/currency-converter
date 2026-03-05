const axios = require('axios');
const cron = require('node-cron');
const Rate = require('../models/Rate');

const bases = ['USD','EUR','GBP','RUB','JPY','CNY','CHF','CAD','AUD','INR'];

async function fetchAndStoreRates() {
  for (const base of bases) {
    try {
      const url = `${process.env.RATES_API_URL}/${base}`;
      const res = await axios.get(url);
      const data = res.data;
      if (data && data.rates) {
        await Rate.findOneAndUpdate(
          { base },
          { rates: data.rates, updatedAt: new Date() },
          { upsert: true, new: true }
        );
        console.log(`Fetched rates for ${base} at ${new Date().toISOString()}`);
      } else {
        console.error(`Invalid response for base ${base}`);
      }
    } catch (err) {
      console.error(`Failed to fetch rates for ${base}:`, err.message);
    }
  }
}

function startCronJob() {
  // fetch immediately
  fetchAndStoreRates();
  // every hour
  cron.schedule('0 * * * *', () => {
    fetchAndStoreRates();
  });
}

module.exports = { fetchAndStoreRates, startCronJob };
