import { UserInputs, Recommendation, PlannerResult, WeeklyPlan } from './types';
import { EMISSION_FACTORS } from './constants';
import { validateInputs } from './validation';

/**
 * Generates personalized carbon reduction recommendations.
 * 
 * @param {UserInputs} rawInputs - The user's form inputs.
 * @returns {Recommendation[]} Array of targeted recommendations.
 */
export const generateRecommendations = (rawInputs: UserInputs): Recommendation[] => {
  const inputs = validateInputs(rawInputs);
  const recs: Recommendation[] = [];

  // Transportation
  if (inputs.carTravelKm > 10) {
    const dailySaved = inputs.carTravelKm * 0.3; // 30% reduction by replacing with bike
    recs.push({
      id: 'trans-1',
      category: 'transportation',
      title: 'Cycle or Walk for Short Trips',
      description: `If you replace 3 car trips per week with cycling, your emissions could reduce by approximately ${Math.round(dailySaved * 52 * EMISSION_FACTORS.CAR_CO2_PER_KM)} kg CO2 annually.`,
      potentialSavings: Math.round(dailySaved * 52 * EMISSION_FACTORS.CAR_CO2_PER_KM)
    });
  }

  if (inputs.publicTransport !== 'frequently' && inputs.carTravelKm > 20) {
    recs.push({
      id: 'trans-2',
      category: 'transportation',
      title: 'Use Public Transport',
      description: 'Switching to public transport for your daily commute can significantly cut down your footprint.',
      potentialSavings: 800
    });
  }

  // Energy
  if (!inputs.renewableEnergy) {
    recs.push({
      id: 'energy-1',
      category: 'energy',
      title: 'Switch to Renewable Energy',
      description: 'Switching to a renewable electricity provider or installing solar panels may reduce your footprint significantly.',
      potentialSavings: Math.round(inputs.electricityKwh * EMISSION_FACTORS.ELECTRICITY_CO2_PER_KWH * EMISSION_FACTORS.MONTHS_IN_YEAR * 0.8)
    });
  }

  if (inputs.acUsageHours > 2) {
    const potentialSavings = Math.round(2 * EMISSION_FACTORS.AC_KW_USAGE * EMISSION_FACTORS.ELECTRICITY_CO2_PER_KWH * EMISSION_FACTORS.DAYS_IN_YEAR);
    recs.push({
      id: 'energy-2',
      category: 'energy',
      title: 'Reduce AC Usage',
      description: `Reducing AC usage by 2 hours daily could save ${potentialSavings} kg CO2 annually.`,
      potentialSavings
    });
  }

  // Food
  if (inputs.dietType === 'heavy_meat') {
    recs.push({
      id: 'food-1',
      category: 'food',
      title: 'Try Meatless Mondays',
      description: 'Replacing meat with plant-based options just one day a week can lower your food footprint.',
      potentialSavings: 300
    });
  } else if (inputs.dietType === 'mixed') {
    recs.push({
      id: 'food-2',
      category: 'food',
      title: 'Adopt a Flexitarian Diet',
      description: 'Eating more plant-based meals can further reduce your carbon emissions.',
      potentialSavings: 200
    });
  }

  // Lifestyle
  if (inputs.flightsPerYear > 1) {
    recs.push({
      id: 'life-1',
      category: 'lifestyle',
      title: 'Limit Air Travel',
      description: 'Consider taking a train for regional travel instead of flying to save significant CO2.',
      potentialSavings: 500
    });
  }

  if (inputs.recycling !== 'frequently') {
    recs.push({
      id: 'life-2',
      category: 'lifestyle',
      title: 'Improve Waste Recycling',
      description: 'Properly recycling paper, plastics, and glass reduces the need for new material production.',
      potentialSavings: 150
    });
  }

  return recs;
};

/**
 * Generates a 30-day actionable plan based on recommendations.
 * 
 * @param {UserInputs} inputs - The user's form inputs.
 * @returns {PlannerResult} A structured 4-week plan and projected savings.
 */
export const generatePlanner = (inputs: UserInputs): PlannerResult => {
  const plan: WeeklyPlan[] = [];
  const recs = generateRecommendations(inputs);
  
  // Sort by potential savings to prioritize the most impactful actions
  recs.sort((a, b) => b.potentialSavings - a.potentialSavings);

  const projectedSavings = recs.reduce((acc, r) => acc + r.potentialSavings, 0);

  // Week 1
  plan.push({
    week: 1,
    tasks: [
      recs[0] ? recs[0].title : 'Start using reusable bags.',
      'Audit your current home energy use.'
    ]
  });

  // Week 2
  plan.push({
    week: 2,
    tasks: [
      recs[1] ? recs[1].title : 'Reduce electricity consumption by 5%.',
      inputs.dietType === 'heavy_meat' ? 'Replace one meat meal with a plant-based option.' : 'Buy local produce this week.'
    ]
  });

  // Week 3
  plan.push({
    week: 3,
    tasks: [
      recs[2] ? recs[2].title : 'Reduce food waste by planning meals.',
      inputs.acUsageHours > 2 ? 'Try using a fan instead of AC for a few hours.' : 'Wash clothes in cold water.'
    ]
  });

  // Week 4
  plan.push({
    week: 4,
    tasks: [
      'Review your progress over the past 3 weeks.',
      recs[3] ? recs[3].title : 'Plan your next big sustainability goal.',
      'Share your CarbonWise score with friends!'
    ]
  });

  return { plan, projectedSavings };
};
