import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function RateChart({ from, to }) {
  // mock 7 points
  const data = Array.from({ length: 7 }).map((_, i) => ({
    name: `Day ${i + 1}`,
    rate: 1 + Math.random() * 0.02, // slight variation
  }));

  return (
    <div className="w-full h-64 p-4 bg-card rounded">
      <ResponsiveContainer>
        <LineChart data={data}>
          <XAxis dataKey="name" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip />
          <Line type="monotone" dataKey="rate" stroke="#f59e0b" dot={false} />
        </LineChart>
      </ResponsiveContainer>
      <div className="text-sm text-secondary mt-2">Live historical data coming soon</div>
    </div>
  );
}
