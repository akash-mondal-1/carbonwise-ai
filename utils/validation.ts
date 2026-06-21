/**
 * CarbonWise AI Validation Utilities
 * Centralized safe parsing and input sanitization to ensure security and robustness.
 */
import { UserInputs } from './types';
import { VALIDATION_LIMITS } from './constants';

/**
 * Sanitizes and bounds a numeric input.
 */
export const sanitizeNumber = (value: unknown, min: number, max: number): number => {
  const parsed = Number(value);
  if (isNaN(parsed)) return min;
  return Math.min(Math.max(parsed, min), max);
};

/**
 * Safely parses UserInputs, replacing invalid values with secure defaults.
 */
export const validateInputs = (rawInputs: unknown): UserInputs => {
  const inputs = (rawInputs || {}) as Record<string, unknown>;
  return {
    carTravelKm: sanitizeNumber(inputs.carTravelKm, 0, VALIDATION_LIMITS.CAR_KM_MAX),
    publicTransport: ['none', 'occasionally', 'frequently'].includes(inputs.publicTransport as string) ? (inputs.publicTransport as any) : 'none',
    bikeWalk: ['none', 'occasionally', 'frequently'].includes(inputs.bikeWalk as string) ? (inputs.bikeWalk as any) : 'none',
    electricityKwh: sanitizeNumber(inputs.electricityKwh, 0, VALIDATION_LIMITS.ELEC_KWH_MAX),
    acUsageHours: sanitizeNumber(inputs.acUsageHours, 0, VALIDATION_LIMITS.AC_HOURS_MAX),
    renewableEnergy: Boolean(inputs.renewableEnergy),
    dietType: ['vegetarian', 'mixed', 'heavy_meat'].includes(inputs.dietType as string) ? (inputs.dietType as any) : 'mixed',
    onlineShopping: ['none', 'occasionally', 'frequently'].includes(inputs.onlineShopping as string) ? (inputs.onlineShopping as any) : 'occasionally',
    flightsPerYear: sanitizeNumber(inputs.flightsPerYear, 0, VALIDATION_LIMITS.FLIGHTS_MAX),
    recycling: ['none', 'occasionally', 'frequently'].includes(inputs.recycling as string) ? (inputs.recycling as any) : 'none',
  };
};
