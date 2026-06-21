import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { CarbonResult } from '../utils/types';

interface ProgressChartProps {
  result: CarbonResult;
}

const ProgressChart = React.memo(function ProgressChart({ result }: ProgressChartProps) {
  // We'll compare user breakdown to an estimated "Global Average" for reference
  const data = [
    {
      name: 'Transportation',
      You: result.breakdown.transportation,
      Average: 2000,
    },
    {
      name: 'Energy',
      You: result.breakdown.energy,
      Average: 2500,
    },
    {
      name: 'Food',
      You: result.breakdown.food,
      Average: 2500,
    },
    {
      name: 'Lifestyle',
      You: result.breakdown.lifestyle,
      Average: 1000,
    },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-xl font-bold mb-6 text-gray-800">Emissions Breakdown</h3>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} />
            <Tooltip 
              cursor={{ fill: '#F3F4F6' }}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            <Bar dataKey="You" fill="#10B981" radius={[4, 4, 0, 0]} maxBarSize={50} />
            <Bar dataKey="Average" fill="#9CA3AF" radius={[4, 4, 0, 0]} maxBarSize={50} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
});

export default ProgressChart;
