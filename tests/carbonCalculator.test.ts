import { calculateCarbonFootprint } from '../utils/calculator';
import { UserInputs } from '../utils/types';

describe('Carbon Calculator', () => {
  it('calculates footprint for a low footprint user', () => {
    const lowUser: UserInputs = {
      carTravelKm: 0,
      publicTransport: 'none',
      bikeWalk: 'frequently',
      electricityKwh: 100,
      acUsageHours: 0,
      renewableEnergy: true,
      dietType: 'vegetarian',
      onlineShopping: 'none',
      flightsPerYear: 0,
      recycling: 'frequently',
    };

    const result = calculateCarbonFootprint(lowUser);
    expect(result.impactLevel).toBe('Low Impact');
    expect(result.score).toBeLessThan(4000);
  });

  it('calculates footprint for a medium footprint user', () => {
    const mediumUser: UserInputs = {
      carTravelKm: 20, // 20 * 0.2 * 365 = 1460
      publicTransport: 'occasionally', // 150
      bikeWalk: 'occasionally',
      electricityKwh: 300, // 300 * 0.4 * 12 = 1440
      acUsageHours: 2, // 2 * 1.5 * 0.4 * 365 = 438
      renewableEnergy: false,
      dietType: 'mixed', // 2500
      onlineShopping: 'occasionally', // 100
      flightsPerYear: 1, // 500
      recycling: 'occasionally', // 50
    };

    // Total = 1460 + 150 + 1440 + 438 + 2500 + 100 + 500 + 50 = 6638

    const result = calculateCarbonFootprint(mediumUser);
    expect(result.impactLevel).toBe('Medium Impact');
    expect(result.score).toBeGreaterThanOrEqual(4000);
    expect(result.score).toBeLessThanOrEqual(8000);
  });

  it('calculates footprint for a high footprint user', () => {
    const highUser: UserInputs = {
      carTravelKm: 60, // 60 * 0.2 * 365 = 4380
      publicTransport: 'none',
      bikeWalk: 'none',
      electricityKwh: 1000, // 1000 * 0.4 * 12 = 4800
      acUsageHours: 8, // 8 * 1.5 * 0.4 * 365 = 1752
      renewableEnergy: false,
      dietType: 'heavy_meat', // 3500
      onlineShopping: 'frequently', // 300
      flightsPerYear: 5, // 2500
      recycling: 'none', // 200
    };

    // Total = 4380 + 4800 + 1752 + 3500 + 300 + 2500 + 200 = 17432

    const result = calculateCarbonFootprint(highUser);
    expect(result.impactLevel).toBe('High Impact');
    expect(result.score).toBeGreaterThan(8000);
  });
});
