"use client";
import { motion } from 'framer-motion';

export default function Hero({
  onOpenApply,
}: {
  onOpenApply: () => void;
}) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* Background Gradient Animation */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-yellow-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-yellow-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-yellow-500 tracking-[0.3em] uppercase mb-4 font-medium"
        >
          Masterclass Series
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tighter"
        >
          RAMZAN <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-700">LEAN BULKING</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed"
        >
          A structured 10 KG progressive weight gain system designed for the holy month.
          Build muscle, avoid fat, and maximize performance.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col md:flex-row gap-4 justify-center"
        >
          <button className="bg-yellow-500 text-black px-10 py-4 font-bold uppercase tracking-widest hover:bg-yellow-400 transition-all rounded-sm shadow-lg shadow-yellow-500/20">
            Get the Plan
          </button>
          <button className="border border-white/20 text-white px-10 py-4 font-bold uppercase tracking-widest hover:bg-white/10 transition-all rounded-sm">
            View Protocol
          </button>
        </motion.div>
      </div>
    </section>
  );
}