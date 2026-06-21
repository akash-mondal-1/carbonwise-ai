import React from 'react';
import Layout from '../components/Layout';
import Link from 'next/link';
import { Leaf, Activity, Award } from 'lucide-react';

export default function Home() {
  return (
    <Layout>
      <div className="flex flex-col items-center text-center py-12 md:py-20">
        <div className="bg-emerald-100 p-4 rounded-full mb-6">
          <Leaf className="w-16 h-16 text-emerald-600" />
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-4">
          Understand, Track, and <span className="text-emerald-600">Reduce</span> <br className="hidden md:block"/> Your Carbon Footprint
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mb-10">
          CarbonWise AI is your personal smart sustainability assistant. Discover your environmental impact and get a personalized 30-day plan to build greener habits.
        </p>
        
        <Link 
          href="/calculator" 
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-lg py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 focus:ring-4 focus:ring-emerald-300 outline-none"
        >
          Calculate My Footprint
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-t border-gray-200">
        <div className="text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
          <Activity className="w-12 h-12 text-blue-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2 text-gray-800">Smart Tracking</h3>
          <p className="text-gray-600">Answer a few simple questions about your lifestyle, diet, and transport to get an accurate estimate of your emissions.</p>
        </div>
        <div className="text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
          <Leaf className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2 text-gray-800">AI Insights</h3>
          <p className="text-gray-600">Receive personalized recommendations tailored to your unique habits to maximize your carbon reduction.</p>
        </div>
        <div className="text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
          <Award className="w-12 h-12 text-purple-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2 text-gray-800">30-Day Plan</h3>
          <p className="text-gray-600">Commit to a structured 30-day sustainability plan and track your projected CO2 savings week by week.</p>
        </div>
      </div>
    </Layout>
  );
}
