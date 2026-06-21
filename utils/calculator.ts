import { UserInputs, CarbonResult, ImpactLevel } from './types';

export const calculateCarbonFootprint = (inputs: UserInputs): CarbonResult => {
  // 1. Transportation
  // Average car emits ~0.2 kg CO2 per km. Multiply by 365 for annual.
  let transportScore = inputs.carTravelKm * 0.2 * 365;
  
  if (inputs.publicTransport === 'occasionally') transportScore += 150;
  if (inputs.publicTransport === 'frequently') transportScore += 400;

  // 2. Energy Usage
  // Average electricity emission factor ~0.4 kg CO2 per kWh. Monthly * 12.
  let electricityScore = inputs.electricityKwh * 0.4 * 12;
  // AC usage approx 1.5 kW.
  let acScore = inputs.acUsageHours * 1.5 * 0.4 * 365; 

  let energyScore = electricityScore + acScore;
  if (inputs.renewableEnergy) {
    energyScore *= 0.2; // 80% reduction if using renewable energy
  }

  // 3. Food Habits
  let foodScore = 0;
  if (inputs.dietType === 'vegetarian') foodScore = 1500;
  else if (inputs.dietType === 'mixed') foodScore = 2500;
  else if (inputs.dietType === 'heavy_meat') foodScore = 3500;

  // 4. Lifestyle
  let lifestyleScore = inputs.flightsPerYear * 500; // 500 kg per short-medium flight
  
  if (inputs.onlineShopping === 'occasionally') lifestyleScore += 100;
  if (inputs.onlineShopping === 'frequently') lifestyleScore += 300;

  if (inputs.recycling === 'none') lifestyleScore += 200;
  if (inputs.recycling === 'occasionally') lifestyleScore += 50;
  // frequently = 0 additional penalty

  const totalScore = transportScore + energyScore + foodScore + lifestyleScore;

  let impactLevel: ImpactLevel = 'Medium Impact';
  if (totalScore < 4000) {
    impactLevel = 'Low Impact';
  } else if (totalScore > 8000) {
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
