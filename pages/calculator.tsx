import React from 'react';
import Layout from '../components/Layout';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/router';
import { UserInputs, DashboardData } from '../utils/types';
import { calculateCarbonFootprint } from '../utils/calculator';
import { generatePlanner } from '../utils/recommendations';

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

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('carbonData');
      if (saved) {
        try {
          const parsedData: DashboardData = JSON.parse(saved);
          reset(parsedData.inputs);
        } catch (e) {
          console.error('Failed to parse saved data', e);
        }
      }
    }
  }, [reset]);

  const onSubmit = (data: UserInputs) => {
    const result = calculateCarbonFootprint(data);
    const planner = generatePlanner(data);
    const updatedAt = new Date().toISOString();
    
    if (typeof window !== 'undefined') {
      const dashboardData: DashboardData = { inputs: data, result, planner, updatedAt };
      localStorage.setItem('carbonData', JSON.stringify(dashboardData));
      router.push('/dashboard');
    }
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
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="carTravelKm">
                  Daily car travel (km)
                </label>
                <input
                  id="carTravelKm"
                  type="number"
                  {...register('carTravelKm', { required: true, min: 0, valueAsNumber: true })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                />
                {errors.carTravelKm && <span className="text-red-500 text-xs">Valid positive number required</span>}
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
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="electricityKwh">
                  Monthly electricity consumption (kWh)
                </label>
                <input
                  id="electricityKwh"
                  type="number"
                  {...register('electricityKwh', { required: true, min: 0, valueAsNumber: true })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                />
                {errors.electricityKwh && <span className="text-red-500 text-xs">Valid positive number required</span>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="acUsageHours">
                  AC usage hours (daily)
                </label>
                <input
                  id="acUsageHours"
                  type="number"
                  {...register('acUsageHours', { required: true, min: 0, max: 24, valueAsNumber: true })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                />
                {errors.acUsageHours && <span className="text-red-500 text-xs">Must be between 0 and 24</span>}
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
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="flightsPerYear">
                  Flights per year
                </label>
                <input
                  id="flightsPerYear"
                  type="number"
                  {...register('flightsPerYear', { required: true, min: 0, valueAsNumber: true })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                />
                {errors.flightsPerYear && <span className="text-red-500 text-xs">Valid positive number required</span>}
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
