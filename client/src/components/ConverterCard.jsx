import React, { useEffect, useState, useCallback } from 'react';
import debounce from 'lodash.debounce';
import { useCurrencyStore } from '../store/currencyStore';
import CurrencySelector from './CurrencySelector';
import { convertCurrency } from '../services/api';
import toast from 'react-hot-toast';

export default function ConverterCard() {
  const {
    from, to, amount, result, rate, lastUpdated,
    setFrom, setTo, setAmount, setResult, setRate, setLastUpdated,
    swapCurrencies
  } = useCurrencyStore();

  const [rotated, setRotated] = useState(false);
  const performConvert = async () => {
    try {
      const res = await convertCurrency(from, to, amount);
      setResult(res.data.result);
      setRate(res.data.rate);
      if (res.data.updatedAt) {
        setLastUpdated(res.data.updatedAt);
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Conversion failed');
    }
  };

  // debounce 300ms
  const debouncedConvert = useCallback(debounce(performConvert, 300), [from, to, amount]);

  useEffect(() => {
    if (amount && from && to) {
      debouncedConvert();
    }
    return debouncedConvert.cancel;
  }, [from, to, amount, debouncedConvert]);

  return (
    <div className="p-6 bg-card backdrop-blur border border-opacity-20 rounded-lg">
      <input
        type="number"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        className="w-full text-right text-4xl font-dm-mono bg-transparent appearance-none"
      />
      <div className="flex items-center mt-4">
        <div className="flex-1">
          <CurrencySelector value={from} onChange={setFrom} />
        </div>
        <button
          onClick={() => {
            swapCurrencies();
            setRotated(r => !r);
          }}
          className={`mx-2 transform transition-transform duration-300 ${rotated ? 'rotate-180' : ''}`}
        >
          🔄
        </button>
        <div className="flex-1">
          <CurrencySelector value={to} onChange={setTo} />
        </div>
      </div>
      {result !== null && (
        <div className="mt-6">
          <div className="text-3xl font-bold text-accent">= {result.toLocaleString(undefined, {maximumFractionDigits:2})} {to}</div>
          <div className="text-sm text-secondary mt-1">
            1 {from} = {rate} {to}{' '}
            {lastUpdated && <span>• Updated {Math.floor((Date.now() - new Date(lastUpdated)) / 60000)} min ago</span>}
          </div>
        </div>
      )}
    </div>
  );
}
