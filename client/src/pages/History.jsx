import React from 'react';
import HistoryTable from '../components/HistoryTable';

export default function History() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-syne mb-4">Conversion History</h1>
      <HistoryTable />
    </div>
  );
}
