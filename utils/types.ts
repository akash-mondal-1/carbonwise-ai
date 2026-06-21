export type PublicTransportUsage = 'none' | 'occasionally' | 'frequently';
export type BikeWalkFrequency = 'none' | 'occasionally' | 'frequently';
export type DietType = 'vegetarian' | 'mixed' | 'heavy_meat';
export type ShoppingFrequency = 'none' | 'occasionally' | 'frequently';
export type RecyclingHabits = 'none' | 'occasionally' | 'frequently';

export interface UserInputs {
  // Transportation
  carTravelKm: number;
  publicTransport: PublicTransportUsage;
  bikeWalk: BikeWalkFrequency;

  // Energy Usage
  electricityKwh: number;
  acUsageHours: number;
  renewableEnergy: boolean;

  // Food Habits
  dietType: DietType;

  // Lifestyle
  onlineShopping: ShoppingFrequency;
  flightsPerYear: number;
  recycling: RecyclingHabits;
}

export type ImpactLevel = 'Low Impact' | 'Medium Impact' | 'High Impact';

export interface CarbonResult {
  score: number; // e.g. total kg CO2 equivalent
  impactLevel: ImpactLevel;
  breakdown: {
    transportation: number;
    energy: number;
    food: number;
    lifestyle: number;
  };
}

export interface Recommendation {
  id: string;
  category: 'transportation' | 'energy' | 'food' | 'lifestyle';
  title: string;
  description: string;
  potentialSavings: number; // kg CO2
}

export interface WeeklyPlan {
  week: number;
  tasks: string[];
}

export interface PlannerResult {
  plan: WeeklyPlan[];
  projectedSavings: number;
}

export interface DashboardData {
  inputs: UserInputs;
  result: CarbonResult;
  planner: PlannerResult;
  updatedAt: string;
}
