import React from 'react';
import { ImpactLevel } from '../utils/types';
import { Leaf, AlertTriangle, TrendingDown } from 'lucide-react';

interface DashboardCardsProps {
  score: number;
  impactLevel: ImpactLevel;
  projectedSavings: number;
}

const DashboardCards = React.memo(function DashboardCards({ score, impactLevel, projectedSavings }: DashboardCardsProps) {
  const getImpactColor = (level: ImpactLevel) => {
    switch (level) {
      case 'Low Impact': return 'text-green-600 bg-green-100';
      case 'Medium Impact': return 'text-yellow-600 bg-yellow-100';
      case 'High Impact': return 'text-red-600 bg-red-100';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Carbon Score</p>
          <p className="text-3xl font-extrabold text-gray-900">{score.toLocaleString()} <span className="text-lg font-medium text-gray-500">kg CO2/yr</span></p>
        </div>
        <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center">
          <Leaf className="w-6 h-6 text-gray-600" />
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Impact Level</p>
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${getImpactColor(impactLevel)}`}>
            {impactLevel}
          </span>
        </div>
        <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center">
          <AlertTriangle className="w-6 h-6 text-gray-600" />
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Potential Savings</p>
          <p className="text-3xl font-extrabold text-emerald-600">{projectedSavings.toLocaleString()} <span className="text-lg font-medium text-emerald-600/70">kg CO2/yr</span></p>
        </div>
        <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center">
          <TrendingDown className="w-6 h-6 text-emerald-600" />
        </div>
      </div>
    </div>
  );
});

export default DashboardCards;
