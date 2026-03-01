"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Utensils, Moon, Sun, Target } from 'lucide-react';

const CATEGORIES = [
  {
    id: 1,
    title: "50 - 60 KG",
    subtitle: "Beginner Category",
    surplus: "2400-2600 kcal",
    plans: [
      {
        name: "Plan 1: Beginner Bulk (2500 KCAL)",
        suhoor: "80g Oats, 3 Eggs, 250ml Milk, PB",
        iftar: "3 Dates, 150g Chicken, 250g Rice, Lentils",
        night: "Greek Yogurt, Banana, Honey",
        macros: "120g Protein | 310g Carbs"
      }
    ],
    hasTable: true, // Special table for Section 01
  },
  {
    id: 2,
    title: "60 - 70 KG",
    subtitle: "Intermediate Category",
    surplus: "2700-2900 kcal",
    plans: [
      {
        name: "Plan 1: Intermediate Bulk (2800 KCAL)",
        suhoor: "100g Oats, 4 Eggs, Milk, Nuts",
        iftar: "200g Chicken, 350g Rice, Sweet Potato",
        night: "Cottage Cheese (Slow release protein)",
        macros: "135g Protein | High Carb"
      }
    ]
  },
  {
    id: 3,
    title: "70 - 80 KG",
    subtitle: "Hypertrophy Category",
    surplus: "3000 kcal",
    plans: [
      {
        name: "Plan 1: Hypertrophy Focus (3000 KCAL)",
        suhoor: "120g Oats, 5 Eggs, Peanut Butter",
        iftar: "200g Steak, 400g Rice, Sweet Potato",
        night: "Greek Yogurt + Almonds",
        macros: "160g Protein | Peak Density"
      }
    ]
  },
  {
    id: 4,
    title: "80+ KG",
    subtitle: "Elite Category",
    surplus: "3300-3500 kcal",
    plans: [
      {
        name: "Plan 1: Elite Performance (3400 KCAL)",
        suhoor: "150g Oats, 6 Eggs, PB",
        iftar: "250g Steak, 450g Rice, Lentils",
        night: "Whey Shake, Almond Butter",
        macros: "180g Total Protein"
      }
    ]
  }
];

export default function InteractivePlans() {
  const [activeTab, setActiveTab] = useState(CATEGORIES[0]);

  return (
    <section id="plans" className="py-24 bg-[#0a0a0a] min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-sm font-bold text-yellow-500 uppercase tracking-[0.3em] mb-2">Nutrition Protocol</h2>
          <h3 className="text-4xl font-bold text-white uppercase">Select Your Category</h3>
        </div>

        {/* Category Selector */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat)}
              className={`p-6 rounded-xl border transition-all duration-300 text-left ${
                activeTab.id === cat.id 
                ? 'border-yellow-500 bg-yellow-500/10 shadow-[0_0_20px_rgba(234,179,8,0.1)]' 
                : 'border-white/5 bg-white/5 hover:border-white/20'
              }`}
            >
              <div className={`text-xs font-bold mb-1 ${activeTab.id === cat.id ? 'text-yellow-500' : 'text-gray-500'}`}>
                SECTION 0{cat.id}
              </div>
              <div className="text-xl font-bold text-white">{cat.title}</div>
              <div className="text-gray-500 text-sm">{cat.surplus}</div>
            </button>
          ))}
        </div>

        {/* Animated Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-3 gap-8"
          >
            {/* Left: Meal Breakdown */}
            <div className="lg:col-span-2 space-y-6">
              {activeTab.plans.map((plan, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-md">
                  <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
                    <h4 className="text-2xl font-bold text-yellow-500">{plan.name}</h4>
                    <div className="bg-yellow-500/20 text-yellow-500 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                      Primary Plan
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-white font-bold uppercase text-sm">
                        <Sun className="w-4 h-4 text-yellow-500" /> Suhoor
                      </div>
                      <p className="text-gray-400 text-sm leading-relaxed">{plan.suhoor}</p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-white font-bold uppercase text-sm">
                        <Utensils className="w-4 h-4 text-yellow-500" /> Iftar
                      </div>
                      <p className="text-gray-400 text-sm leading-relaxed">{plan.iftar}</p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-white font-bold uppercase text-sm">
                        <Moon className="w-4 h-4 text-yellow-500" /> Night Meal
                      </div>
                      <p className="text-gray-400 text-sm leading-relaxed">{plan.night}</p>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">Target Macros:</div>
                        <div className="text-white font-mono font-bold">{plan.macros}</div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Special Comparison Table for Section 01 */}
              {activeTab.id === 1 && (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-8 overflow-hidden"
                >
                   <h4 className="text-xl font-bold text-white mb-6 uppercase">Plan 2: Gym Ready (2600 KCAL)</h4>
                   <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-white/10 text-gray-500 uppercase text-xs">
                          <th className="pb-4 font-bold">Metric</th>
                          <th className="pb-4 font-bold">Standard Plan</th>
                          <th className="pb-4 font-bold text-yellow-500">High Protein Plan</th>
                        </tr>
                      </thead>
                      <tbody className="text-gray-300">
                        <tr className="border-b border-white/5">
                          <td className="py-4">Calories</td>
                          <td className="py-4">2500 kcal</td>
                          <td className="py-4 text-white font-bold">2600 kcal</td>
                        </tr>
                        <tr className="border-b border-white/5">
                          <td className="py-4">Protein</td>
                          <td className="py-4">115g</td>
                          <td className="py-4 text-white font-bold">125g</td>
                        </tr>
                        <tr>
                          <td className="py-4">Focus</td>
                          <td className="py-4 italic">General Gain</td>
                          <td className="py-4 text-yellow-500 font-bold">Muscle Density</td>
                        </tr>
                      </tbody>
                    </table>
                   </div>
                   <p className="mt-6 text-xs text-gray-500 italic">Ideal for "skinny" beginners starting serious resistance training.</p>
                </motion.div>
              )}
            </div>

            {/* Right Side: Quick Stats / Quote */}
            <div className="space-y-6">
              <div className="bg-yellow-500 p-8 rounded-2xl">
                <Target className="w-10 h-10 text-black mb-4" />
                <h4 className="text-black text-2xl font-black uppercase mb-2">Category Focus</h4>
                <p className="text-black/80 font-medium">
                  {activeTab.id === 1 && "Overcoming chronic under-eating with high-density fuel."}
                  {activeTab.id === 2 && "Maintaining explosive gym performance with high-carb intake."}
                  {activeTab.id === 3 && "Maximum hypertrophy through precision protein timing."}
                  {activeTab.id === 4 && "Managing high body mass with elite-level caloric density."}
                </p>
              </div>
              
              <div className="bg-white/5 border border-white/10 p-8 rounded-2xl">
                <h5 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Expert Tip</h5>
                <p className="text-gray-400 text-sm italic leading-relaxed">
                  "Ramadan is not a limitation. It is a discipline amplifier. Structure + Consistency = Lean Mass."
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}