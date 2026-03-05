import React, { useEffect, useState } from 'react';
import { getPair } from '../services/api';
import { useCurrencyStore } from '../store/currencyStore';
import toast from 'react-hot-toast';

export default function FavoritesPair({ pair }) {
  const { from, to } = pair;
  const [rate, setRate] = useState(null);
  const { setFrom, setTo, toggleFavorite } = useCurrencyStore();

  useEffect(() => {
    const fetchRate = async () => {
      try {
        const res = await getPair(from, to);
        setRate(res.data.rate);
      } catch (err) {
        console.error(err);
      }
    };
    fetchRate();
  }, [from, to]);

  return (
    <div className="p-4 bg-card rounded flex items-center justify-between">
      <div onClick={() => { setFrom(from); setTo(to); }} className="cursor-pointer">
        <span>{from}</span> → <span>{to}</span>
        {rate && <div className="text-sm text-secondary">{rate}</div>}
      </div>
      <button onClick={() => toggleFavorite(pair)}>⭐</button>
    </div>
  );
}
