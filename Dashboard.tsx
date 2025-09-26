import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { fetchPrices } from '../features/prices/priceSlice';
import { RootState } from '../store';
import { useAppDispatch } from '../hooks';
c
const IDS = 'bitcoin,ethereum,tether,binancecoin';

export default function Dashboard(){
  const dispatch = useAppDispatch();
  const data = useSelector((s:RootState)=>s.prices.data);
  useEffect(()=>{
    dispatch(fetchPrices(IDS));
    const iv = setInterval(()=> dispatch(fetchPrices(IDS)), 30000);
    return ()=>clearInterval(iv);
  },[]);
  return (
    <div>
      <h2>Prices</h2>
      <table>
        <thead><tr><th>Symbol</th><th>USD</th><th>24h%</th></tr></thead>
        <tbody>
          {Object.keys(data).map(k=>(
            <tr key={k}>
              <td>{k}</td>
              <td>{data[k].usd}</td>
              <td>{data[k].usd_24h_change?.toFixed?.(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
