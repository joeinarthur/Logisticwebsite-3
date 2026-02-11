
import React, { useState } from 'react';
import { Truck, Box, Navigation, ChevronRight, Calculator } from 'lucide-react';

const QuickQuote: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const handleEstimate = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <section className="px-4 md:px-6 -mt-10 relative z-30">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#1a1a1a] border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden">
          <div className="bg-white/5 px-8 py-4 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Calculator className="w-4 h-4 text-lime-300" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">Commercial Estimator Engine</span>
            </div>
            <div className="flex gap-2">
               <div className="w-2 h-2 rounded-full bg-white/10" />
               <div className="w-2 h-2 rounded-full bg-white/10" />
               <div className="w-2 h-2 rounded-full bg-lime-300" />
            </div>
          </div>
          
          <div className="p-8 md:p-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-end">
              <div className="space-y-3">
                <label className="text-[11px] font-black uppercase tracking-[0.2em] text-white/40 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-lime-300" /> Dispatch Point
                </label>
                <div className="relative group">
                  <Navigation className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-lime-300 transition-colors" />
                  <select className="w-full bg-black/40 border border-white/10 rounded-2xl py-5 pl-12 pr-4 text-sm font-bold focus:border-lime-300 focus:outline-none appearance-none cursor-pointer transition-all">
                    <option>Jaipur Terminal (Hub-01)</option>
                    <option>Jodhpur Ind. Park</option>
                    <option>Bhiwadi Terminal</option>
                    <option>Udaipur Export Zone</option>
                  </select>
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="text-[11px] font-black uppercase tracking-[0.2em] text-white/40 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-400" /> Delivery Target
                </label>
                <div className="relative group">
                  <Navigation className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-orange-400 transition-colors rotate-180" />
                  <select className="w-full bg-black/40 border border-white/10 rounded-2xl py-5 pl-12 pr-4 text-sm font-bold focus:border-lime-300 focus:outline-none appearance-none cursor-pointer transition-all">
                    <option>Mundra Port Export</option>
                    <option>Delhi NCR Cluster</option>
                    <option>Mumbai JNP Hub</option>
                    <option>Custom Destination</option>
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[11px] font-black uppercase tracking-[0.2em] text-white/40 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400" /> Cargo Protocol
                </label>
                <div className="relative group">
                  <Box className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-blue-400 transition-colors" />
                  <select className="w-full bg-black/40 border border-white/10 rounded-2xl py-5 pl-12 pr-4 text-sm font-bold focus:border-lime-300 focus:outline-none appearance-none cursor-pointer transition-all">
                    <option>Full Truck Load (FTL)</option>
                    <option>Heavy Ind. Machinery</option>
                    <option>Cold Chain (Pharma)</option>
                    <option>HazMat Certified</option>
                  </select>
                </div>
              </div>

              <button 
                onClick={handleEstimate}
                disabled={loading}
                className={`w-full bg-lime-300 text-black h-[64px] rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white transition-all shadow-xl disabled:opacity-50`}
              >
                {loading ? (
                  <div className="w-6 h-6 border-4 border-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    CALCULATE RATE
                    <ChevronRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuickQuote;
