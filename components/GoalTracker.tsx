import React, { useState } from 'react';
import { Target, CheckCircle2 } from 'lucide-react';
import { UserGoal } from '../utils/types';

interface Props {
  goal: UserGoal | null;
  onSetGoal: (percentage: number) => void;
  currentScore: number;
}

const GoalTracker = React.memo(function GoalTracker({ goal, onSetGoal, currentScore }: Props) {
  const [inputVal, setInputVal] = useState('10');

  const handleSetGoal = () => {
    const val = parseInt(inputVal, 10);
    if (!isNaN(val) && val > 0 && val <= 100) {
      onSetGoal(val);
    }
  };

  const isAchieved = goal ? currentScore <= goal.targetScore : false;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
      <div className="flex items-center mb-4">
        <Target className="w-6 h-6 text-indigo-600 mr-2" />
        <h2 className="text-xl font-bold text-gray-900">Annual Reduction Goal</h2>
      </div>
      
      {!goal ? (
        <div>
          <p className="text-gray-600 mb-4">Set a target to reduce your carbon footprint this year. We&apos;ll help you track it!</p>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <input 
                type="number" 
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                min="1" 
                max="100"
                className="w-24 pl-4 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <span className="absolute right-3 top-2.5 text-gray-500">%</span>
            </div>
            <button 
              onClick={handleSetGoal}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
            >
              Set Goal
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-between items-center text-sm font-medium text-gray-600">
            <span>Base Score: {goal.baseScore} kg</span>
            <span>Target: {Math.round(goal.targetScore)} kg ({goal.targetReductionPercentage}% reduction)</span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden relative">
            {/* Progress calculation: if currentScore is <= target, it's 100%. If current >= base, it's 0% */}
            {(() => {
              const totalReductionNeeded = goal.baseScore - goal.targetScore;
              const currentReduction = goal.baseScore - currentScore;
              const progressPercent = Math.max(0, Math.min(100, (currentReduction / totalReductionNeeded) * 100));
              
              return (
                <div 
                  className={`h-4 rounded-full transition-all duration-1000 ${isAchieved ? 'bg-green-500' : 'bg-indigo-500'}`}
                  style={{ width: `${progressPercent}%` }}
                />
              );
            })()}
          </div>
          
          {isAchieved ? (
            <div className="flex items-center text-green-700 bg-green-50 p-3 rounded-lg border border-green-200">
              <CheckCircle2 className="w-5 h-5 mr-2 flex-shrink-0" />
              <span className="font-semibold">Congratulations! You&apos;ve achieved your reduction goal!</span>
            </div>
          ) : (
            <p className="text-sm text-gray-500">
              Current: {currentScore} kg. You need to reduce {Math.max(0, currentScore - goal.targetScore)} more kg to hit your target.
            </p>
          )}
        </div>
      )}
    </div>
  );
});

export default GoalTracker;
