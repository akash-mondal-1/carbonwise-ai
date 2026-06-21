import React from 'react';
import { PlannerResult } from '../utils/types';
import { CheckCircle2 } from 'lucide-react';

interface PlannerViewProps {
  planner: PlannerResult;
}

const PlannerView = React.memo(function PlannerView({ planner }: PlannerViewProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-800">30-Day Reduction Plan</h3>
        <p className="text-gray-500 text-sm mt-1">
          Follow this weekly plan to reduce your footprint by an estimated <span className="font-bold text-emerald-600">{planner.projectedSavings} kg CO2</span> annually.
        </p>
      </div>

      <div className="space-y-6">
        {planner.plan.map((weekly) => (
          <div key={weekly.week} className="relative pl-8">
            <div className="absolute left-0 top-1 bottom-0 w-px bg-emerald-200"></div>
            <div className="absolute left-[-4px] top-1.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-50"></div>
            
            <h4 className="font-bold text-lg text-gray-800 mb-3">Week {weekly.week}</h4>
            <ul className="space-y-3">
              {weekly.tasks.map((task, idx) => (
                <li key={idx} className="flex items-start bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <CheckCircle2 className="text-emerald-500 w-5 h-5 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{task}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
});

export default PlannerView;
