import React, { useEffect, useState } from 'react';
import { getHistory, clearHistory } from '../services/api';
import toast from 'react-hot-toast';

export default function HistoryTable() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetch = async () => {
    setLoading(true);
    try {
      const res = await getHistory();
      setHistory(res.data);
    } catch (err) {
      toast.error('Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch();
  }, []);

  const handleClear = async () => {
    try {
      await clearHistory();
      fetch();
    } catch {
      toast.error('Clear failed');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (history.length === 0) return <div className="text-secondary">No conversions yet</div>;

  return (
    <div className="overflow-auto">
      <button onClick={handleClear} className="mb-4 px-4 py-2 bg-accent text-black rounded">Clear History</button>
      <table className="w-full table-auto">
        <thead>
          <tr>
            <th>From</th>
            <th>To</th>
            <th>Amount</th>
            <th>Result</th>
            <th>Rate</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {history.map((h, idx) => (
            <tr key={idx} className="hover:bg-secondary hover:bg-opacity-10">
              <td>{h.from}</td>
              <td>{h.to}</td>
              <td>{h.amount}</td>
              <td>{h.result}</td>
              <td>{h.rate}</td>
              <td>{new Date(h.convertedAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
