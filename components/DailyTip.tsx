import React, { useState, useEffect } from 'react';
import { Lightbulb } from 'lucide-react';

const TIPS = [
  "Switch to LED bulbs to use up to 90% less energy.",
  "Unplug electronics when not in use to avoid 'vampire' energy drain.",
  "Wash clothes in cold water to save energy used for heating.",
  "Air dry your clothes instead of using a dryer.",
  "Use a programmable thermostat to optimize heating and cooling.",
  "Fix leaky faucets; a drip per second wastes 3,000 gallons of water a year.",
  "Take shorter showers to conserve water and energy.",
  "Install a low-flow showerhead to reduce water consumption.",
  "Eat one more plant-based meal a week to significantly lower your carbon footprint.",
  "Buy local produce to reduce transportation emissions.",
  "Compost food scraps to reduce methane emissions from landfills.",
  "Plan meals to minimize food waste.",
  "Bring reusable bags when shopping.",
  "Use a reusable water bottle instead of buying single-use plastics.",
  "Repurpose glass jars for storage.",
  "Opt for paperless billing to save trees.",
  "Walk or bike for short trips instead of driving.",
  "Keep your car tires properly inflated to improve gas mileage.",
  "Carpool or use public transit when possible.",
  "Plant a tree or start a small garden to absorb CO2."
];

const DailyTip = React.memo(function DailyTip() {
  const [tipOfDay, setTipOfDay] = useState<string>('');

  useEffect(() => {
    // Generate an index based on the current date so it stays the same all day
    const today = new Date();
    // A simple hash of the date (Year, Month, Date)
    const dateNum = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    const index = dateNum % TIPS.length;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTipOfDay(TIPS[index]);
  }, []);

  if (!tipOfDay) return null;

  return (
    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 mb-8 flex items-start shadow-sm">
      <div className="bg-emerald-100 p-3 rounded-full mr-4 flex-shrink-0">
        <Lightbulb className="w-6 h-6 text-emerald-600" />
      </div>
      <div>
        <h3 className="text-lg font-bold text-emerald-800 mb-1">Daily Sustainability Tip</h3>
        <p className="text-emerald-700">{tipOfDay}</p>
      </div>
    </div>
  );
});

export default DailyTip;
