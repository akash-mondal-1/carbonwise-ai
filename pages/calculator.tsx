import React from 'react';
import Layout from '../components/Layout';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/router';
import { UserInputs } from '../utils/types';
import { calculateCarbonFootprint } from '../utils/calculator';
import { generatePlanner } from '../utils/recommendations';
import { VALIDATION_LIMITS } from '../utils/constants';
import { useCarbonData } from '../hooks/useCarbonData';

export default function Calculator() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<UserInputs>({
    defaultValues: {
      carTravelKm: 0,
      publicTransport: 'none',
      bikeWalk: 'none',
      electricityKwh: 0,
      acUsageHours: 0,
      renewableEnergy: false,
      dietType: 'mixed',
      onlineShopping: 'occasionally',
      flightsPerYear: 0,
      recycling: 'none'
    }
  });
  const router = useRouter();
  const { data: savedData, isLoaded, saveData } = useCarbonData();

  React.useEffect(() => {
    if (isLoaded && savedData) {
      reset(savedData.inputs);
    }
  }, [isLoaded, savedData, reset]);

  const onSubmit = (data: UserInputs) => {
    const result = calculateCarbonFootprint(data);
    const planner = generatePlanner(data);
    saveData(data, result, planner);
    router.push('/dashboard');
  };

  return (
    <Layout title="Carbon Calculator | CarbonWise AI">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">Carbon Footprint Calculator</h1>
        <p className="text-gray-600 mb-8">Please fill out your lifestyle habits as accurately as possible.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          
          {/* Transportation */}
          <section>
            <h2 className="text-xl font-bold text-emerald-700 border-b border-emerald-100 pb-2 mb-4">1. Transportation</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Daily Car Travel (km)</label>
                <input 
                  type="number" 
                  {...register('carTravelKm', { 
                    required: "Required", 
                    min: { value: 0, message: "Cannot be negative" },
                    max: { value: VALIDATION_LIMITS.CAR_KM_MAX, message: `Max ${VALIDATION_LIMITS.CAR_KM_MAX}` }
                  })} 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  aria-invalid={errors.carTravelKm ? "true" : "false"}
                />
                {errors.carTravelKm && <p className="text-red-500 text-sm mt-1">{errors.carTravelKm.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="publicTransport">
                  Public transport usage
                </label>
                <select
                  id="publicTransport"
                  {...register('publicTransport')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors bg-white"
                >
                  <option value="none">None</option>
                  <option value="occasionally">Occasionally</option>
                  <option value="frequently">Frequently</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="bikeWalk">
                  Bike/walk frequency
                </label>
                <select
                  id="bikeWalk"
                  {...register('bikeWalk')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors bg-white"
                >
                  <option value="none">None</option>
                  <option value="occasionally">Occasionally</option>
                  <option value="frequently">Frequently</option>
                </select>
              </div>
            </div>
          </section>

          {/* Energy Usage */}
          <section>
            <h2 className="text-xl font-bold text-yellow-600 border-b border-yellow-100 pb-2 mb-4">2. Energy Usage</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Monthly Electricity (kWh)</label>
                <input 
                  type="number" 
                  {...register('electricityKwh', { 
                    required: "Required", 
                    min: { value: 0, message: "Cannot be negative" },
                    max: { value: VALIDATION_LIMITS.ELEC_KWH_MAX, message: `Max ${VALIDATION_LIMITS.ELEC_KWH_MAX}` }
                  })} 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  aria-invalid={errors.electricityKwh ? "true" : "false"}
                />
                {errors.electricityKwh && <p className="text-red-500 text-sm mt-1">{errors.electricityKwh.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Daily AC Usage (hours)</label>
                <input 
                  type="number" 
                  {...register('acUsageHours', { 
                    required: "Required", 
                    min: { value: 0, message: "Cannot be negative" },
                    max: { value: VALIDATION_LIMITS.AC_HOURS_MAX, message: `Max ${VALIDATION_LIMITS.AC_HOURS_MAX}` }
                  })} 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  aria-invalid={errors.acUsageHours ? "true" : "false"}
                />
                {errors.acUsageHours && <p className="text-red-500 text-sm mt-1">{errors.acUsageHours.message}</p>}
              </div>

              <div className="flex items-center mt-6">
                <input
                  id="renewableEnergy"
                  type="checkbox"
                  {...register('renewableEnergy')}
                  className="h-5 w-5 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded"
                />
                <label htmlFor="renewableEnergy" className="ml-2 block text-sm text-gray-700">
                  I use renewable energy sources
                </label>
              </div>
            </div>
          </section>

          {/* Food Habits */}
          <section>
            <h2 className="text-xl font-bold text-orange-600 border-b border-orange-100 pb-2 mb-4">3. Food Habits</h2>
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="dietType">
                  Diet Type
                </label>
                <select
                  id="dietType"
                  {...register('dietType')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors bg-white"
                >
                  <option value="vegetarian">Vegetarian / Vegan</option>
                  <option value="mixed">Mixed Diet (Moderate Meat)</option>
                  <option value="heavy_meat">Heavy Meat Consumption</option>
                </select>
              </div>
            </div>
          </section>

          {/* Lifestyle */}
          <section>
            <h2 className="text-xl font-bold text-purple-600 border-b border-purple-100 pb-2 mb-4">4. Lifestyle</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="onlineShopping">
                  Online shopping frequency
                </label>
                <select
                  id="onlineShopping"
                  {...register('onlineShopping')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors bg-white"
                >
                  <option value="none">Rarely / Never</option>
                  <option value="occasionally">Occasionally</option>
                  <option value="frequently">Frequently</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Flights per year</label>
                <input 
                  type="number" 
                  {...register('flightsPerYear', { 
                    required: "Required", 
                    min: { value: 0, message: "Cannot be negative" },
                    max: { value: VALIDATION_LIMITS.FLIGHTS_MAX, message: `Max ${VALIDATION_LIMITS.FLIGHTS_MAX}` }
                  })} 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  aria-invalid={errors.flightsPerYear ? "true" : "false"}
                />
                {errors.flightsPerYear && <p className="text-red-500 text-sm mt-1">{errors.flightsPerYear.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="recycling">
                  Waste recycling habits
                </label>
                <select
                  id="recycling"
                  {...register('recycling')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors bg-white"
                >
                  <option value="none">None</option>
                  <option value="occasionally">Occasionally</option>
                  <option value="frequently">Frequently</option>
                </select>
              </div>
            </div>
          </section>

          <div className="pt-6">
            <button
              type="submit"
              className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-md hover:bg-emerald-700 transition-colors focus:outline-none focus:ring-4 focus:ring-emerald-300 text-lg"
            >
              Calculate My Carbon Footprint
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
