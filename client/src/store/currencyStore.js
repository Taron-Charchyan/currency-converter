import { create } from 'zustand'

const FAVORITES_KEY = 'favorites';

export const useCurrencyStore = create((set, get) => ({
  from: 'USD',
  to: 'EUR',
  amount: 1,
  result: null,
  rate: null,
  rates: {},
  history: [],
  favorites: JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]'),
  lastUpdated: null,

  setFrom: (from) => set({ from }),
  setTo: (to) => set({ to }),
  setAmount: (amount) => set({ amount }),
  setResult: (result) => set({ result }),
  setRate: (rate) => set({ rate }),
  setLastUpdated: (lastUpdated) => set({ lastUpdated }),
  setRates: (rates) => set({ rates }),
  setHistory: (history) => set({ history }),
  swapCurrencies: () => {
    const { from, to } = get();
    set({ from: to, to: from });
  },
  toggleFavorite: (pair) => {
    const { favorites } = get();
    const exists = favorites.find(f => f.from === pair.from && f.to === pair.to);
    let updated;
    if (exists) {
      updated = favorites.filter(f => !(f.from === pair.from && f.to === pair.to));
    } else {
      updated = [...favorites, pair];
    }
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    set({ favorites: updated });
  },
}));
