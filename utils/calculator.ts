import { UserInputs, CarbonResult, ImpactLevel } from './types';
import { EMISSION_FACTORS, IMPACT_THRESHOLDS } from './constants';
import { validateInputs } from './validation';

/**
 * Calculates the total carbon footprint and impact level based on user inputs.
 * 
 * @param {UserInputs} rawInputs - The raw inputs from the user form.
 * @returns {CarbonResult} The calculated carbon footprint score and breakdown.
 */
export const calculateCarbonFootprint = (rawInputs: UserInputs): CarbonResult => {
  const inputs = validateInputs(rawInputs);

  // 1. Transportation
  let transportScore = inputs.carTravelKm * EMISSION_FACTORS.CAR_CO2_PER_KM * EMISSION_FACTORS.DAYS_IN_YEAR;
  
  if (inputs.publicTransport === 'occasionally') transportScore += EMISSION_FACTORS.PUBLIC_TRANSPORT_OCCASIONAL;
  if (inputs.publicTransport === 'frequently') transportScore += EMISSION_FACTORS.PUBLIC_TRANSPORT_FREQUENT;

  // 2. Energy Usage
  const electricityScore = inputs.electricityKwh * EMISSION_FACTORS.ELECTRICITY_CO2_PER_KWH * EMISSION_FACTORS.MONTHS_IN_YEAR;
  const acScore = inputs.acUsageHours * EMISSION_FACTORS.AC_KW_USAGE * EMISSION_FACTORS.ELECTRICITY_CO2_PER_KWH * EMISSION_FACTORS.DAYS_IN_YEAR; 

  let energyScore = electricityScore + acScore;
  if (inputs.renewableEnergy) {
    energyScore *= EMISSION_FACTORS.RENEWABLE_ENERGY_MULTIPLIER;
  }

  // 3. Food Habits
  let foodScore = EMISSION_FACTORS.DIET_MIXED; // Default
  if (inputs.dietType === 'vegetarian') foodScore = EMISSION_FACTORS.DIET_VEGETARIAN;
  else if (inputs.dietType === 'heavy_meat') foodScore = EMISSION_FACTORS.DIET_HEAVY_MEAT;

  // 4. Lifestyle
  let lifestyleScore = inputs.flightsPerYear * EMISSION_FACTORS.FLIGHT_CO2_PER_TRIP;
  
  if (inputs.onlineShopping === 'occasionally') lifestyleScore += EMISSION_FACTORS.SHOPPING_OCCASIONAL;
  if (inputs.onlineShopping === 'frequently') lifestyleScore += EMISSION_FACTORS.SHOPPING_FREQUENT;

  if (inputs.recycling === 'none') lifestyleScore += EMISSION_FACTORS.RECYCLING_NONE;
  if (inputs.recycling === 'occasionally') lifestyleScore += EMISSION_FACTORS.RECYCLING_OCCASIONAL;

  const totalScore = transportScore + energyScore + foodScore + lifestyleScore;

  let impactLevel: ImpactLevel = 'Medium Impact';
  if (totalScore < IMPACT_THRESHOLDS.LOW) {
    impactLevel = 'Low Impact';
  } else if (totalScore > IMPACT_THRESHOLDS.HIGH) {
    impactLevel = 'High Impact';
  }

  return {
    score: Math.round(totalScore),
    impactLevel,
    breakdown: {
      transportation: Math.round(transportScore),
      energy: Math.round(energyScore),
      food: Math.round(foodScore),
      lifestyle: Math.round(lifestyleScore),
    }
  };
};
