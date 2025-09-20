import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const data = [
  { name: 'Jan', Queries: 220, Target: 240 },
  { name: 'Feb', Queries: 280, Target: 260 },
  { name: 'Mar', Queries: 310, Target: 270 },
  { name: 'Apr', Queries: 250, Target: 280 },
  { name: 'May', Queries: 290, Target: 260 },
  { name: 'Jun', Queries: 270, Target: 280 },
  { name: 'Jul', Queries: 260, Target: 280 },
];

const UsageChart = () => {
  return (
    <div className="chart-container">
      <h3>Queries per Day</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="Queries" fill="#4A90E2" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Target" fill="#F5A623" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default UsageChart;