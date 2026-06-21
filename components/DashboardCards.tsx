import React from 'react';
import { Leaf, AlertTriangle, Cloud, Target } from 'lucide-react';
import { ImpactLevel } from '../utils/types';

interface DashboardCardsProps {
  score: number;
  impactLevel: ImpactLevel;
  projectedSavings: number;
}

export default function DashboardCards({ score, impactLevel, projectedSavings }: DashboardCardsProps) {
  const getImpactColor = (level: ImpactLevel) => {
    switch (level) {
      case 'Low Impact': return 'text-green-600 bg-green-100';
      case 'Medium Impact': return 'text-yellow-600 bg-yellow-100';
      case 'High Impact': return 'text-red-600 bg-red-100';
    }
  };

  const getImpactIconColor = (level: ImpactLevel) => {
    switch (level) {
      case 'Low Impact': return 'text-green-500';
      case 'Medium Impact': return 'text-yellow-500';
      case 'High Impact': return 'text-red-500';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Carbon Score Card */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between transition-transform hover:-translate-y-1">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Carbon Score</h3>
          <Cloud className="text-blue-500 w-6 h-6" />
        </div>
        <div>
          <span className="text-4xl font-bold text-gray-800">{score.toLocaleString()}</span>
          <span className="text-gray-500 ml-2">kg CO2/yr</span>
        </div>
      </div>

      {/* Impact Level Card */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between transition-transform hover:-translate-y-1">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Impact Level</h3>
          <AlertTriangle className={`${getImpactIconColor(impactLevel)} w-6 h-6`} />
        </div>
        <div>
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${getImpactColor(impactLevel)}`}>
            {impactLevel}
          </span>
        </div>
      </div>

      {/* Potential Reduction Card */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between transition-transform hover:-translate-y-1">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Potential Savings</h3>
          <Target className="text-emerald-500 w-6 h-6" />
        </div>
        <div>
          <span className="text-4xl font-bold text-emerald-600">-{projectedSavings.toLocaleString()}</span>
          <span className="text-gray-500 ml-2">kg CO2</span>
        </div>
      </div>

      {/* Sustainability Rating Card */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between transition-transform hover:-translate-y-1">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Rating</h3>
          <Leaf className="text-green-600 w-6 h-6" />
        </div>
        <div>
          <span className="text-4xl font-bold text-gray-800">
            {impactLevel === 'Low Impact' ? 'A' : impactLevel === 'Medium Impact' ? 'B' : 'C'}
          </span>
        </div>
      </div>
    </div>
  );
}
