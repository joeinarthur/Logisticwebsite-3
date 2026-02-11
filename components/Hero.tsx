
import React from 'react';
import { MoveRight, Shield, Clock, MapPin, BarChart3 } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-24 md:pt-32 pb-16 px-4 md:px-6 min-h-[95vh] flex flex-col justify-center">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/20 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1519003722824-192d992a6059?auto=format&fit=crop&q=80&w=2000" 
          alt="Heavy Haulage Night"
          className="w-full h-full object-cover grayscale opacity-40 scale-105"
        />
        {/* Animated Dust/Noise Overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-150" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 bg-lime-300/10 border border-lime-300/20 px-4 py-2 rounded-full mb-8">
              <span className="w-1.5 h-1.5 bg-lime-300 rounded-full animate-pulse" />
              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-lime-300">Phase 1 Operational Start: Q1 2026</span>
            </div>
            
            <h1 className="text-6xl md:text-[120px] font-black font-heading leading-[0.85] uppercase tracking-tighter mb-10">
              DESERT <br />
              <span className="text-lime-300">HARDENED</span> <br />
              LOGISTICS
            </h1>
            
            <p className="text-white/60 max-w-2xl text-lg md:text-2xl font-light leading-relaxed mb-12 border-l-2 border-lime-300/30 pl-6">
              Industrial-grade heavy transport across 33 districts. Built for the extreme temperatures of Rajasthan. Powered by hydrogen, driven by AI.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <button className="bg-lime-300 text-black px-10 py-6 rounded-2xl font-black text-xl hover:bg-white transition-all flex items-center justify-center gap-4 group shadow-[0_20px_40px_rgba(190,242,100,0.15)]">
                ESTABLISH CONTRACT
                <MoveRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </button>
              <div className="flex items-center gap-6 px-6">
                 <div className="flex -space-x-3">
                   {[1,2,3].map(i => (
                     <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-white/10 flex items-center justify-center overflow-hidden">
                       <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                     </div>
                   ))}
                 </div>
                 <p className="text-white/40 text-sm font-bold leading-tight">
                   <span className="text-white block">400+ Partners</span>
                   Pre-registered for 2026
                 </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 lg:block space-y-6">
            <div className="bg-white/5 backdrop-blur-3xl border border-white/10 p-8 rounded-[3rem] relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-lime-300/5 rounded-full blur-3xl group-hover:bg-lime-300/10 transition-colors" />
              
              <div className="flex items-center gap-4 mb-8">
                <BarChart3 className="text-lime-300 w-8 h-8" />
                <h4 className="text-xl font-black font-heading uppercase">Live Systems</h4>
              </div>
              
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-white/40 text-xs font-bold uppercase tracking-widest">Hydrogen Fleet</span>
                  <span className="text-lime-300 font-bold">READY</span>
                </div>
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                   <div className="w-[85%] h-full bg-lime-300 rounded-full" />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/40 text-xs font-bold uppercase tracking-widest">Network Latency</span>
                  <span className="text-white font-bold">4.2ms</span>
                </div>
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                   <div className="w-[95%] h-full bg-white/40 rounded-full" />
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/5 p-6 rounded-3xl border border-white/10 text-center">
                <p className="text-3xl font-black font-heading text-lime-300">₹0</p>
                <p className="text-[10px] font-black uppercase text-white/40 tracking-widest mt-1">Setup Fees</p>
              </div>
              <div className="bg-white/5 p-6 rounded-3xl border border-white/10 text-center">
                <p className="text-3xl font-black font-heading">24/7</p>
                <p className="text-[10px] font-black uppercase text-white/40 tracking-widest mt-1">Expert Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
