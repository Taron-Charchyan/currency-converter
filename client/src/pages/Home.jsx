import React from 'react';
import ConverterCard from '../components/ConverterCard';
import { useCurrencyStore } from '../store/currencyStore';
import FavoritesPair from '../components/FavoritesPair';
import RateChart from '../components/RateChart';

export default function Home() {
  const { favorites, from, to } = useCurrencyStore();
  return (
    <div className="flex flex-col items-center p-6">
      <h1 className="text-4xl font-syne mb-2">Currency Converter</h1>
      <p className="text-secondary mb-6">Fast and easy conversions</p>
      <div className="w-full max-w-md">
        <ConverterCard />
      </div>
      <div className="mt-6 w-full overflow-x-auto flex space-x-4">
        {favorites.map((pair, idx) => (
          <FavoritesPair key={idx} pair={pair} />
        ))}
      </div>
      <div className="mt-6 w-full">
        <RateChart from={from} to={to} />
      </div>
    </div>
  );
}
