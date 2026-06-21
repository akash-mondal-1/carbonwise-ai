import { UserInputs, Recommendation, PlannerResult, WeeklyPlan } from './types';

export const generateRecommendations = (inputs: UserInputs): Recommendation[] => {
  const recs: Recommendation[] = [];

  // Transportation
  if (inputs.carTravelKm > 10) {
    const dailySaved = inputs.carTravelKm * 0.3; // say 30% reduction by replacing with bike
    recs.push({
      id: 'trans-1',
      category: 'transportation',
      title: 'Cycle or Walk for Short Trips',
      description: `If you replace 3 car trips per week with cycling, your emissions could reduce by approximately ${Math.round(dailySaved * 52 * 0.2)} kg CO2 annually.`,
      potentialSavings: Math.round(dailySaved * 52 * 0.2)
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
      potentialSavings: Math.round(inputs.electricityKwh * 0.4 * 12 * 0.8)
    });
  }

  if (inputs.acUsageHours > 2) {
    recs.push({
      id: 'energy-2',
      category: 'energy',
      title: 'Reduce AC Usage',
      description: `Reducing AC usage by 2 hours daily could save ${Math.round(2 * 1.5 * 0.4 * 365)} kg CO2 annually.`,
      potentialSavings: Math.round(2 * 1.5 * 0.4 * 365)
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

export const generatePlanner = (inputs: UserInputs): PlannerResult => {
  const plan: WeeklyPlan[] = [];
  let projectedSavings = 0;

  const recs = generateRecommendations(inputs);
  
  // Sort by potential savings to prioritize the most impactful actions
  recs.sort((a, b) => b.potentialSavings - a.potentialSavings);

  const totalPossible = recs.reduce((acc, r) => acc + r.potentialSavings, 0);
  projectedSavings = totalPossible;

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

  return {
    plan,
    projectedSavings
  };
};
