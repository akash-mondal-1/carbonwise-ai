import { useState, useEffect, useCallback } from 'react';
import { DashboardData, UserInputs, CarbonResult, PlannerResult, HistoryEntry, BadgeType } from '../utils/types';

const STORAGE_KEY = 'carbonData';

const computeBadges = (inputs: UserInputs, result: CarbonResult): BadgeType[] => {
  const badges: BadgeType[] = [];
  if (result.score < 4000) badges.push('Eco Beginner');
  if (result.score < 2000) badges.push('Climate Champion');
  if (inputs.publicTransport === 'frequently' || inputs.bikeWalk === 'frequently') badges.push('Green Commuter');
  if (inputs.renewableEnergy) badges.push('Renewable Energy Advocate');
  if (inputs.recycling === 'frequently') badges.push('Zero Waste Hero');
  return badges;
};

export const useCarbonData = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          // Auto-migrate old data structure if needed
          if (!parsed.history) parsed.history = [];
          if (!parsed.badges) parsed.badges = [];
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setData(parsed);
        } catch (e) {
          console.error("Corrupted localStorage data, resetting.", e);
          localStorage.removeItem(STORAGE_KEY);
        }
      }
      setIsLoaded(true);
    }
  }, []);

  const saveData = useCallback((inputs: UserInputs, result: CarbonResult, planner: PlannerResult) => {
    setData((prev) => {
      const history: HistoryEntry[] = prev?.history || [];
      const newEntry: HistoryEntry = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        score: result.score
      };
      
      const newHistory = [...history, newEntry].slice(-12); // Keep last 12 entries
      const badges = computeBadges(inputs, result);

      const newData: DashboardData = {
        inputs,
        result,
        planner,
        updatedAt: new Date().toISOString(),
        history: newHistory,
        goal: prev?.goal || null,
        badges
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
      return newData;
    });
  }, []);

  const setGoal = useCallback((percentage: number) => {
    setData((prev) => {
      if (!prev) return prev;
      const targetScore = prev.result.score * (1 - (percentage / 100));
      const newData = {
        ...prev,
        goal: {
          targetReductionPercentage: percentage,
          baseScore: prev.result.score,
          targetScore,
          dateSet: new Date().toISOString()
        }
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
      return newData;
    });
  }, []);

  const resetData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setData(null);
  }, []);

  return { data, isLoaded, saveData, setGoal, resetData };
};
