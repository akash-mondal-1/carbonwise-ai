import { generateRecommendations, generatePlanner } from '../utils/recommendations';
import { UserInputs } from '../utils/types';

describe('Recommendations Engine', () => {
  const baseInputs: UserInputs = {
    carTravelKm: 0,
    publicTransport: 'frequently',
    bikeWalk: 'frequently',
    electricityKwh: 100,
    acUsageHours: 0,
    renewableEnergy: true,
    dietType: 'vegetarian',
    onlineShopping: 'none',
    flightsPerYear: 0,
    recycling: 'frequently'
  };

  it('generates no major recommendations for optimal users', () => {
    const recs = generateRecommendations(baseInputs);
    // Even an optimal user might get a generic tip, but specific high-impact ones shouldn't trigger
    const highImpactRecs = recs.filter(r => r.potentialSavings > 500);
    expect(highImpactRecs.length).toBe(0);
  });

  it('triggers car travel recommendation when car km is high', () => {
    const recs = generateRecommendations({ ...baseInputs, carTravelKm: 50 });
    const carRec = recs.find(r => r.id === 'trans-1');
    expect(carRec).toBeDefined();
    expect(carRec!.potentialSavings).toBeGreaterThan(0);
  });

  it('triggers renewable energy recommendation if false', () => {
    const recs = generateRecommendations({ ...baseInputs, renewableEnergy: false, electricityKwh: 500 });
    const energyRec = recs.find(r => r.id === 'energy-1');
    expect(energyRec).toBeDefined();
  });

  it('generates a sorted 4-week planner', () => {
    const highImpactInputs: UserInputs = {
      ...baseInputs,
      carTravelKm: 100,
      flightsPerYear: 5,
      dietType: 'heavy_meat',
      acUsageHours: 10,
      renewableEnergy: false
    };

    const planner = generatePlanner(highImpactInputs);
    expect(planner.plan).toHaveLength(4);
    expect(planner.projectedSavings).toBeGreaterThan(1000);
    
    // Check that week 1 tasks are strings
    expect(typeof planner.plan[0].tasks[0]).toBe('string');
  });
});
