"use client";
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Framework from '@/components/Framework';
import ApplyModal from '@/components/ApplyModal';
import BulkingPlans from '@/components/BulkingPlans';

export default function Home() {
  // 1. Create the state
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 2. Create the toggle function
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  return (
    <main className="bg-[#0a0a0a] min-h-screen">
      {/* 3. Pass the toggle function to every component that has an 'Apply' button */}
      <Navbar onOpenApply={toggleModal} />
      
      <Hero onOpenApply={toggleModal} />

      <section id="about" className="py-20 border-y border-white/5 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-yellow-500 font-bold uppercase tracking-widest text-sm">The Coach</h2>
            <h3 className="text-4xl font-bold text-white leading-tight uppercase">Prepared by Rahul Meharwade</h3>
            <p className="text-gray-400 text-lg leading-relaxed font-light">
              International Bodybuilder & Certified Master Trainer. Leveraging years of elite competition 
              experience to bring you a system that turns Ramadan into a "discipline amplifier."
            </p>
          </div>
          <div className="bg-yellow-500/10 border border-yellow-500/20 p-10 rounded-2xl text-center">
             <div className="text-yellow-500 text-6xl font-black mb-2">10 KG</div>
             <div className="text-white font-bold uppercase tracking-widest">Progressive System</div>
          </div>
        </div>
      </section>

      <Framework />
      
    <BulkingPlans />

      {/* Footer Apply Section */}
      <footer className="py-24 bg-black border-t border-white/5 text-center">
        <h2 className="text-4xl font-bold text-white mb-8 uppercase">Ready to start?</h2>
        <button 
          onClick={toggleModal}
          className="bg-yellow-500 text-black px-12 py-5 font-black uppercase tracking-tighter hover:scale-105 transition-transform rounded-sm"
        >
          Apply for Coaching Now
        </button>
      </footer>

      {/* 4. The Modal itself */}
      <ApplyModal isOpen={isModalOpen} onClose={toggleModal} />
    </main>
  );
}