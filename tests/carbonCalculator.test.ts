import { calculateCarbonFootprint } from '../utils/calculator';
import { UserInputs } from '../utils/types';
import { VALIDATION_LIMITS, IMPACT_THRESHOLDS } from '../utils/constants';

describe('Carbon Calculator', () => {
  it('calculates footprint for optimal (zero) values', () => {
    const inputs: UserInputs = {
      carTravelKm: 0,
      publicTransport: 'none',
      bikeWalk: 'frequently',
      electricityKwh: 0,
      acUsageHours: 0,
      renewableEnergy: true,
      dietType: 'vegetarian',
      onlineShopping: 'none',
      flightsPerYear: 0,
      recycling: 'frequently'
    };
    const result = calculateCarbonFootprint(inputs);
    // Baseline vegetarian diet = 1500
    expect(result.score).toBe(1500);
    expect(result.impactLevel).toBe('Low Impact');
  });

  it('calculates footprint for maximum values', () => {
    const inputs: UserInputs = {
      carTravelKm: VALIDATION_LIMITS.CAR_KM_MAX,
      publicTransport: 'frequently',
      bikeWalk: 'none',
      electricityKwh: VALIDATION_LIMITS.ELEC_KWH_MAX,
      acUsageHours: VALIDATION_LIMITS.AC_HOURS_MAX,
      renewableEnergy: false,
      dietType: 'heavy_meat',
      onlineShopping: 'frequently',
      flightsPerYear: VALIDATION_LIMITS.FLIGHTS_MAX,
      recycling: 'none'
    };
    const result = calculateCarbonFootprint(inputs);
    expect(result.score).toBeGreaterThan(IMPACT_THRESHOLDS.HIGH);
    expect(result.impactLevel).toBe('High Impact');
  });

  it('handles invalid inputs gracefully via validation', () => {
    const invalidInputs: Record<string, unknown> = {
      carTravelKm: -50, // Should clamp to 0
      electricityKwh: NaN, // Should clamp to 0
      dietType: 'carnivore' // Should default to mixed
    };
    
    const result = calculateCarbonFootprint(invalidInputs);
    expect(result.score).toBeGreaterThan(0);
  });
});
