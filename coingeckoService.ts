import axios from 'axios';

const BASE = process.env.COINGECKO_BASE || 'https://api.coingecko.com/api/v3';

export async function getPrices(ids: string[]){
  // ids are coingecko ids like 'bitcoin,ethereum'
  const url = `${BASE}/simple/price`;
  const params = {
    ids: ids.join(','),
    vs_currencies: 'usd',
    include_24hr_change: 'true'
  };
  const res = await axios.get(url, { params });
  return res.data;
}
