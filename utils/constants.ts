/**
 * CarbonWise AI Constants
 * Centralized configuration for emission factors and application limits.
 */

export const EMISSION_FACTORS = {
  // Transportation
  CAR_CO2_PER_KM: 0.2, // kg CO2
  DAYS_IN_YEAR: 365,
  PUBLIC_TRANSPORT_OCCASIONAL: 150, // kg CO2/yr
  PUBLIC_TRANSPORT_FREQUENT: 400, // kg CO2/yr
  
  // Energy
  ELECTRICITY_CO2_PER_KWH: 0.4, // kg CO2
  MONTHS_IN_YEAR: 12,
  AC_KW_USAGE: 1.5, // kW
  RENEWABLE_ENERGY_MULTIPLIER: 0.2, // 80% reduction
  
  // Food
  DIET_VEGETARIAN: 1500, // kg CO2/yr
  DIET_MIXED: 2500, // kg CO2/yr
  DIET_HEAVY_MEAT: 3500, // kg CO2/yr
  
  // Lifestyle
  FLIGHT_CO2_PER_TRIP: 500, // kg CO2
  SHOPPING_OCCASIONAL: 100, // kg CO2/yr
  SHOPPING_FREQUENT: 300, // kg CO2/yr
  RECYCLING_NONE: 200, // kg CO2/yr penalty
  RECYCLING_OCCASIONAL: 50, // kg CO2/yr penalty
};

export const IMPACT_THRESHOLDS = {
  LOW: 4000,
  HIGH: 8000,
};

export const VALIDATION_LIMITS = {
  CAR_KM_MAX: 1000,
  ELEC_KWH_MAX: 10000,
  AC_HOURS_MAX: 24,
  FLIGHTS_MAX: 365,
};

export const GLOBAL_AVERAGES = {
  TRANSPORTATION: 2000,
  ENERGY: 2500,
  FOOD: 2500,
  LIFESTYLE: 1000,
};
