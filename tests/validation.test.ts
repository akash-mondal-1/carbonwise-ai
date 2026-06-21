import { sanitizeNumber, validateInputs } from '../utils/validation';
import { VALIDATION_LIMITS } from '../utils/constants';

describe('Validation Utilities', () => {
  describe('sanitizeNumber', () => {
    it('returns the parsed number within bounds', () => {
      expect(sanitizeNumber(50, 0, 100)).toBe(50);
    });

    it('clamps to minimum', () => {
      expect(sanitizeNumber(-10, 0, 100)).toBe(0);
    });

    it('clamps to maximum', () => {
      expect(sanitizeNumber(150, 0, 100)).toBe(100);
    });

    it('returns minimum if NaN', () => {
      expect(sanitizeNumber('invalid', 5, 100)).toBe(5);
      expect(sanitizeNumber(undefined, 5, 100)).toBe(5);
    });
  });

  describe('validateInputs', () => {
    it('returns safe defaults for completely invalid objects', () => {
      const result = validateInputs(null);
      expect(result.carTravelKm).toBe(0);
      expect(result.publicTransport).toBe('none');
      expect(result.dietType).toBe('mixed');
      expect(result.renewableEnergy).toBe(false);
    });

    it('clamps numeric fields to specific limits', () => {
      const result = validateInputs({
        carTravelKm: 99999,
        electricityKwh: 999999,
        acUsageHours: 50,
        flightsPerYear: 1000
      });

      expect(result.carTravelKm).toBe(VALIDATION_LIMITS.CAR_KM_MAX);
      expect(result.electricityKwh).toBe(VALIDATION_LIMITS.ELEC_KWH_MAX);
      expect(result.acUsageHours).toBe(VALIDATION_LIMITS.AC_HOURS_MAX);
      expect(result.flightsPerYear).toBe(VALIDATION_LIMITS.FLIGHTS_MAX);
    });

    it('allows valid inputs to pass through', () => {
      const valid = {
        carTravelKm: 50,
        publicTransport: 'frequently',
        bikeWalk: 'occasionally',
        electricityKwh: 200,
        acUsageHours: 5,
        renewableEnergy: true,
        dietType: 'vegetarian',
        onlineShopping: 'none',
        flightsPerYear: 2,
        recycling: 'frequently'
      };

      const result = validateInputs(valid);
      expect(result).toEqual(valid);
    });
  });
});
