import React, { useMemo } from 'react';
import Layout from '../components/Layout';
import DashboardCards from '../components/DashboardCards';
import RecommendationList from '../components/RecommendationList';
import PlannerView from '../components/PlannerView';
import DailyTip from '../components/DailyTip';
import Badges from '../components/Badges';
import GoalTracker from '../components/GoalTracker';
import { useCarbonData } from '../hooks/useCarbonData';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Recommendation, WeeklyPlan } from '../utils/types';
import { generateRecommendations } from '../utils/recommendations';

// Lazy load chart components for performance
const ProgressChart = dynamic(() => import('../components/ProgressChart'), { ssr: false });
const HistoryChart = dynamic(() => import('../components/HistoryChart'), { ssr: false });

export default function Dashboard() {
  const { data, isLoaded, setGoal, resetData } = useCarbonData();

  const inputs = data?.inputs;
  const recommendations = useMemo(() => {
    if (!inputs) return [];
    return generateRecommendations(inputs);
  }, [inputs]);

  if (!isLoaded) {
    return (
      <Layout title="Dashboard | CarbonWise AI">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </Layout>
    );
  }

  if (!data) {
    return (
      <Layout title="Dashboard | CarbonWise AI">
        <div className="text-center py-20">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">No data found</h1>
          <p className="text-gray-600 mb-8">Please calculate your footprint first to view your dashboard.</p>
          <Link href="/calculator" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-full transition-all">
            Calculate Now
          </Link>
        </div>
      </Layout>
    );
  }

  const { result, planner, updatedAt, history, goal, badges } = data;

  const handleExport = () => {
    let report = `CarbonWise AI - Sustainability Report\n`;
    report += `Generated on: ${new Date().toLocaleDateString()}\n\n`;
    report += `--- CORE METRICS ---\n`;
    report += `Carbon Score: ${result.score.toLocaleString()} kg CO2/yr\n`;
    report += `Impact Level: ${result.impactLevel}\n`;
    report += `Projected Potential Savings: ${planner.projectedSavings.toLocaleString()} kg CO2/yr\n\n`;

    report += `--- RECOMMENDATIONS ---\n`;
    recommendations.forEach((r: Recommendation, idx: number) => {
      report += `${idx + 1}. ${r.title}\n   ${r.description}\n   Potential Savings: ${r.potentialSavings} kg CO2/yr\n\n`;
    });

    report += `--- 30-DAY PLAN ---\n`;
    planner.plan.forEach((p: WeeklyPlan) => {
      report += `Week ${p.week}:\n`;
      p.tasks.forEach((t: string) => {
        report += ` - ${t}\n`;
      });
      report += `\n`;
    });

    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CarbonWise_Report.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all data?")) {
      resetData();
      window.location.href = '/calculator';
    }
  };

  return (
    <Layout title="Dashboard | CarbonWise AI">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Your Sustainability Dashboard</h1>
          <p className="text-gray-600 mt-2">Here is your estimated environmental impact and personalized action plan.</p>
          {updatedAt && (
            <p className="text-sm text-gray-500 mt-1">Last Updated: {new Date(updatedAt).toLocaleString()}</p>
          )}
        </div>
        <button 
          onClick={handleExport}
          className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors shadow-sm focus:ring-4 focus:ring-blue-300 outline-none"
          aria-label="Export Report"
        >
          Export Report
        </button>
      </div>

      <DailyTip />
      <Badges badges={badges} />
      <GoalTracker goal={goal} onSetGoal={setGoal} currentScore={result.score} />

      <DashboardCards 
        score={result.score} 
        impactLevel={result.impactLevel} 
        projectedSavings={planner.projectedSavings} 
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <ProgressChart result={result} />
        {history && history.length > 1 && <HistoryChart history={history} />}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <RecommendationList recommendations={recommendations} />
        <PlannerView planner={planner} />
      </div>
      
      <div className="flex justify-center space-x-6 pb-8">
        <Link 
          href="/calculator"
          className="text-gray-500 hover:text-emerald-700 font-medium transition-colors outline-none focus:underline"
        >
          Update Form Inputs
        </Link>
        <button 
          onClick={handleReset}
          className="text-red-500 hover:text-red-700 font-medium transition-colors outline-none focus:underline"
          aria-label="Reset Data"
        >
          Reset Data
        </button>
      </div>
    </Layout>
  );
}
