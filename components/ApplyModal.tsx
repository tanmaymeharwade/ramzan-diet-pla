"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle2 } from 'lucide-react';

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ApplyModal({ isOpen, onClose }: ApplyModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    goal: 'Bulking' // Default value
  });

  const WHATSAPP_NUMBER = "919380228655"; // REPLACE WITH YOUR ACTUAL NUMBER (with country code)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Construct the WhatsApp Message
    const message = `*NEW CLIENT APPLICATION*%0A%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Email:* ${formData.email}%0A` +
      `*Address:* ${formData.address}, ${formData.city}, ${formData.state}%0A` +
      `*Goal:* ${formData.goal}%0A%0A` +
      `_Sent from Ramzan Bulking Website_`;

    // Visual delay for "Premium" feel
    setTimeout(() => {
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
      setLoading(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop Fade-in */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-2xl bg-[#111] border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-yellow-500/10"
          >
            {/* Header */}
            <div className="bg-yellow-500 p-6 flex justify-between items-center">
              <div>
                <h2 className="text-black font-black text-2xl uppercase tracking-tighter">Apply for Coaching</h2>
                <p className="text-black/70 text-xs font-bold uppercase tracking-widest">Start your transformation</p>
              </div>
              <button onClick={onClose} className="text-black hover:rotate-90 transition-transform">
                <X size={24} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-8 space-y-5 max-h-[70vh] overflow-y-auto custom-scrollbar">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase">Full Name</label>
                  <input required type="text" placeholder="Rahul M." 
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-yellow-500 outline-none transition-all"
                    onChange={(e) => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase">Phone Number</label>
                  <input required type="tel" placeholder="+91 ..." 
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-yellow-500 outline-none transition-all"
                    onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Email Address</label>
                <input required type="email" placeholder="rahul@example.com" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-yellow-500 outline-none transition-all"
                  onChange={(e) => setFormData({...formData, email: e.target.value})} />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Full Address</label>
                <input required type="text" placeholder="Street name, Area..." 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-yellow-500 outline-none transition-all"
                  onChange={(e) => setFormData({...formData, address: e.target.value})} />
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase">City</label>
                  <input required type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-yellow-500 outline-none transition-all"
                    onChange={(e) => setFormData({...formData, city: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase">State</label>
                  <input required type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-yellow-500 outline-none transition-all"
                    onChange={(e) => setFormData({...formData, state: e.target.value})} />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-500 uppercase block">Transformation Goal</label>
                <div className="flex gap-4">
                  {['Bulking', 'Weight Loss'].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFormData({...formData, goal: option})}
                      className={`flex-1 p-3 rounded-lg border font-bold transition-all ${
                        formData.goal === option 
                        ? 'bg-yellow-500 border-yellow-500 text-black' 
                        : 'bg-white/5 border-white/10 text-white hover:border-white/30'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading}
                className="w-full bg-yellow-500 text-black font-black uppercase py-4 rounded-xl flex items-center justify-center gap-2 mt-4 shadow-xl shadow-yellow-500/20 disabled:opacity-50"
              >
                {loading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="w-6 h-6 border-2 border-black border-t-transparent rounded-full"
                  />
                ) : (
                  <>
                    SUBMIT APPLICATION <Send size={18} />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}