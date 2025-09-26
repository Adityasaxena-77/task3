import { getRedis } from '../config/redis';

const PRICE_KEY = 'prices';

export async function setPrices(data: any){
  const r = getRedis();
  await r.set(PRICE_KEY, JSON.stringify(data));
}

export async function getCachedPrices(){
  const r = getRedis();
  const v = await r.get(PRICE_KEY);
  if(!v) return null;
  return JSON.parse(v);
}
