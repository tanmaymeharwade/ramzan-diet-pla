"use client";
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-md border-b border-yellow-500/20 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="text-xl font-bold tracking-tighter text-white">
          RAHUL <span className="text-yellow-500">MEHARWADE</span>
        </div>
        <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest text-gray-300">
          <a href="#about" className="hover:text-yellow-500 transition-colors">About</a>
          <a href="#framework" className="hover:text-yellow-500 transition-colors">Scientific Framework</a>
          <a href="#plans" className="hover:text-yellow-500 transition-colors">Bulking Plans</a>
          <a href="#apply" className="bg-yellow-500 text-black px-5 py-2 font-bold rounded-sm hover:bg-yellow-400 transition-all">Apply Now</a>
        </div>
      </div>
    </nav>
  );
}