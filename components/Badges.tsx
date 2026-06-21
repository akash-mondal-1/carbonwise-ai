import React from 'react';
import { BadgeType } from '../utils/types';
import { Award, Leaf, Zap, Recycle, ShieldCheck } from 'lucide-react';

interface Props {
  badges: BadgeType[];
}

const BADGE_CONFIG: Record<BadgeType, { icon: React.ReactNode, color: string, description: string }> = {
  'Eco Beginner': { icon: <Leaf className="w-5 h-5" />, color: 'bg-green-100 text-green-700 border-green-200', description: 'Taking the first steps toward sustainability.' },
  'Green Commuter': { icon: <Award className="w-5 h-5" />, color: 'bg-blue-100 text-blue-700 border-blue-200', description: 'Uses sustainable transport options frequently.' },
  'Climate Champion': { icon: <ShieldCheck className="w-5 h-5" />, color: 'bg-purple-100 text-purple-700 border-purple-200', description: 'Maintains an extremely low carbon footprint.' },
  'Renewable Energy Advocate': { icon: <Zap className="w-5 h-5" />, color: 'bg-yellow-100 text-yellow-700 border-yellow-200', description: 'Powered by renewable energy.' },
  'Zero Waste Hero': { icon: <Recycle className="w-5 h-5" />, color: 'bg-emerald-100 text-emerald-700 border-emerald-200', description: 'Committed to frequent recycling.' },
};

const Badges = React.memo(function Badges({ badges }: Props) {
  if (!badges || badges.length === 0) return null;

  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Achievements Unlocked</h2>
      <div className="flex flex-wrap gap-3">
        {badges.map((badge) => {
          const config = BADGE_CONFIG[badge];
          return (
            <div 
              key={badge} 
              className={`flex items-center space-x-2 px-4 py-2 rounded-full border ${config.color} shadow-sm transition-transform hover:scale-105 cursor-default`}
              title={config.description}
            >
              {config.icon}
              <span className="font-semibold text-sm">{badge}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
});

export default Badges;
