import axios from 'axios';

const BASE = import.meta.env.VITE_API_URL;

export const getRates = (base) => {
  return axios.get(`${BASE}/api/rates`, { params: { base } });
};

export const getPair = (from, to) => {
  return axios.get(`${BASE}/api/rates/pair`, { params: { from, to } });
};

export const convertCurrency = (from, to, amount) => {
  return axios.post(`${BASE}/api/convert`, { from, to, amount });
};

export const getHistory = (limit = 20) => {
  return axios.get(`${BASE}/api/history`, { params: { limit } });
};

export const clearHistory = () => {
  return axios.delete(`${BASE}/api/history`);
};
