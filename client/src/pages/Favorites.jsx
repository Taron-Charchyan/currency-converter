import React from 'react';
import { useCurrencyStore } from '../store/currencyStore';
import FavoritesPair from '../components/FavoritesPair';

export default function Favorites() {
  const { favorites } = useCurrencyStore();
  return (
    <div className="p-6">
      <h1 className="text-3xl font-syne mb-4">Favorites</h1>
      {favorites.length === 0 ? (
        <div className="text-secondary">No favorites yet</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {favorites.map((pair, idx) => (
            <FavoritesPair key={idx} pair={pair} />
          ))}
        </div>
      )}
    </div>
  );
}
