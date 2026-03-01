"use client";
import { motion } from 'framer-motion';
import { Target, Zap, Shield, Flame } from 'lucide-react';

const macros = [
  { label: "Surplus", value: "+500", unit: "kcal / day", icon: <Flame className="text-yellow-500" /> },
  { label: "Protein", value: "2.2g", unit: "per kg BW", icon: <Target className="text-yellow-500" /> },
  { label: "Carbs", value: "6.0g", unit: "per kg BW", icon: <Zap className="text-yellow-500" /> },
  { label: "Fats", value: "1.0g", unit: "per kg BW", icon: <Shield className="text-yellow-500" /> },
];

export default function Framework() {
  return (
    <section id="framework" className="py-24 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4 uppercase tracking-tight">Scientific Framework</h2>
          <p className="text-gray-500 italic">"These ratios ensure lean tissue gain, not fat accumulation."</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {macros.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 border border-white/10 p-8 rounded-xl backdrop-blur-sm text-center"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-yellow-500 text-sm uppercase tracking-widest mb-2">{item.label}</h3>
              <div className="text-4xl font-bold text-white mb-1">{item.value}</div>
              <div className="text-gray-500 text-sm">{item.unit}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}