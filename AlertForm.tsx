import React, { useState } from 'react';
import { useAppDispatch } from '../hooks';
import { createAlert } from '../features/alerts/alertSlice';

export default function AlertForm(){
  const dispatch = useAppDispatch();
  const [symbol, setSymbol] = useState('bitcoin');
  const [condition, setCondition] = useState<'gt'|'lt'>('gt');
  const [price, setPrice] = useState(50000);
  const [userId] = useState('demo-user');

  const submit = async (e: any) => {
    e.preventDefault();
    await dispatch(createAlert({ userId, symbol, condition, price }));
    alert('Alert created');
  };

  return (
    <form onSubmit={submit} style={{ marginBottom: 20 }}>
      <label>Symbol: <input value={symbol} onChange={e=>setSymbol(e.target.value)} /></label>
      <label>Condition:
        <select value={condition} onChange={e=>setCondition(e.target.value as any)}>
          <option value='gt'>Above</option>
          <option value='lt'>Below</option>
        </select>
      </label>
      <label>Price: <input type='number' value={price} onChange={e=>setPrice(Number(e.target.value))} /></label>
      <button type='submit'>Create Alert</button>
    </form>
  );
}
