import cron from 'node-cron';
import { getPrices } from '../services/coingeckoService';
import { setPrices } from '../services/cacheService';
import Alert from '../models/Alert';
import { getRedis } from '../config/redis';
import { broadcastPriceUpdate, sendAlertToUser } from '../config/websocket';

const WATCH_IDS = ['bitcoin','ethereum','tether','binancecoin'];

async function fetchAndCache(){
  try{
    const data = await getPrices(WATCH_IDS);
    await setPrices(data);
    // broadcast to price room
    for(const id of WATCH_IDS){
      if(data[id]){
        broadcastPriceUpdate(id, data[id]);
      }
    }
    // check alerts
    const alerts = await Alert.find({ active: true }).lean();
    for(const a of alerts){
      const symbol = a.symbol;
      const current = data[symbol];
      if(!current) continue;
      const price = current.usd;
      let triggered = false;
      if(a.condition === 'gt' && price > a.price) triggered = true;
      if(a.condition === 'lt' && price < a.price) triggered = true;
      if(triggered){
        // send ws
        sendAlertToUser(a.userId, { alertId: a._id, symbol, price, condition: a.condition, target: a.price });
        // deactivate alert
        await Alert.findByIdAndUpdate(a._id, { active: false });
      }
    }
  }catch(e){
    console.error('priceCron error', e);
  }
}

// run every 20 seconds (for demo). In prod choose a sensible interval.
cron.schedule('*/20 * * * * *', () => {
  fetchAndCache();
});
