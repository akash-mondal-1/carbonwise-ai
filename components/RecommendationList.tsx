import React from 'react';
import { Recommendation } from '../utils/types';
import { Lightbulb, Zap, Car, Utensils, Box } from 'lucide-react';

interface RecommendationListProps {
  recommendations: Recommendation[];
}

const RecommendationList = React.memo(function RecommendationList({ recommendations }: RecommendationListProps) {
  const getIcon = (category: string) => {
    switch (category) {
      case 'transportation': return <Car className="text-blue-500 w-6 h-6" />;
      case 'energy': return <Zap className="text-yellow-500 w-6 h-6" />;
      case 'food': return <Utensils className="text-orange-500 w-6 h-6" />;
      case 'lifestyle': return <Box className="text-purple-500 w-6 h-6" />;
      default: return <Lightbulb className="text-emerald-500 w-6 h-6" />;
    }
  };

  if (recommendations.length === 0) {
    return (
      <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100 text-center">
        <Lightbulb className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-emerald-800">You&apos;re doing great!</h3>
        <p className="text-emerald-600 mt-2">Your carbon footprint is remarkably low. Keep up the sustainable lifestyle!</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full">
      <div className="flex items-center mb-6">
        <Lightbulb className="text-amber-400 w-6 h-6 mr-2" />
        <h2 className="text-xl font-bold text-gray-900 mb-6">Here&apos;s how to reduce your footprint</h2>
      </div>
      
      <div className="space-y-4">
        {recommendations.map((rec) => (
          <div key={rec.id} className="p-4 rounded-lg bg-gray-50 border border-gray-100 hover:shadow-md transition-shadow flex items-start group">
            <div className="p-3 bg-white rounded-full shadow-sm mr-4 group-hover:scale-110 transition-transform">
              {getIcon(rec.category)}
            </div>
            <div>
              <h4 className="font-bold text-gray-800 text-lg mb-1">{rec.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-2">{rec.description}</p>
              <div className="inline-flex items-center text-xs font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                Potential Savings: {rec.potentialSavings} kg CO2/yr
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

export default RecommendationList;
