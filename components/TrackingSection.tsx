
import React, { useState } from 'react';
import { Search, MapPin, Box, CheckCircle2, Terminal } from 'lucide-react';

const TrackingSection: React.FC = () => {
  const [trackingId, setTrackingId] = useState('');
  const [showResult, setShowResult] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingId.length > 5) {
      setShowResult(true);
    }
  };

  return (
    <section id="tracking" className="py-24 px-6 bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#151515] rounded-[3rem] border border-white/10 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Control Panel */}
            <div className="lg:col-span-5 p-12 lg:border-r border-white/5">
              <div className="flex items-center gap-2 mb-8 opacity-40">
                <Terminal className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">Corex OS v2.6</span>
              </div>
              
              <h2 className="text-4xl md:text-6xl font-black font-heading leading-tight uppercase mb-8">
                CARGO <br /> <span className="text-lime-300">WATCH</span>
              </h2>
              
              <form onSubmit={handleTrack} className="space-y-4">
                <div className="relative group">
                  <input 
                    type="text" 
                    placeholder="ENTER ID (CX-XXXX-XXXX)"
                    value={trackingId}
                    onChange={(e) => setTrackingId(e.target.value)}
                    className="w-full bg-black/40 border-2 border-white/5 rounded-2xl py-6 px-8 text-white focus:outline-none focus:border-lime-300 transition-all font-mono tracking-widest text-lg"
                  />
                </div>
                <button className="w-full bg-lime-300 text-black py-6 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-lime-400 transition-all">
                  <Search className="w-5 h-5" />
                  LOCATE SHIPMENT
                </button>
              </form>

              <div className="mt-12 space-y-4">
                <p className="text-white/30 text-[10px] font-black uppercase tracking-widest">Network Status</p>
                <div className="flex gap-4">
                  <div className="flex-1 bg-white/5 p-4 rounded-xl border border-white/5">
                    <p className="text-[10px] font-black opacity-40 uppercase mb-1">Global-Hub</p>
                    <p className="font-bold text-lime-300">LINKED</p>
                  </div>
                  <div className="flex-1 bg-white/5 p-4 rounded-xl border border-white/5">
                    <p className="text-[10px] font-black opacity-40 uppercase mb-1">SLA Level</p>
                    <p className="font-bold text-white">TIER 1</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Display Panel */}
            <div className="lg:col-span-7 p-12 bg-black/30">
              {showResult ? (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500 h-full flex flex-col">
                  <div className="flex justify-between items-start mb-12">
                    <div>
                      <h4 className="text-2xl font-black font-heading mb-1 uppercase">ID: {trackingId}</h4>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <p className="text-white/40 text-xs font-bold uppercase tracking-wider">Operational • Near Jaipur Bypass</p>
                      </div>
                    </div>
                    <div className="bg-lime-300 text-black px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                      TRANSIT
                    </div>
                  </div>

                  <div className="space-y-12 relative">
                    <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-white/5" />
                    
                    <div className="flex gap-8 relative">
                      <div className="w-4 h-4 bg-white/10 rounded-full shrink-0 mt-1 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-white/40 rounded-full" />
                      </div>
                      <div>
                        <p className="font-black text-white/40 uppercase tracking-widest text-xs">Origin • Departure</p>
                        <p className="text-lg font-bold">Jaipur Export Terminal</p>
                      </div>
                    </div>

                    <div className="flex gap-8 relative">
                      <div className="w-4 h-4 bg-lime-300 rounded-full shrink-0 mt-1 neon-glow shadow-[0_0_10px_rgba(190,242,100,0.8)]" />
                      <div>
                        <p className="font-black text-lime-300 uppercase tracking-widest text-xs">Current • Terminal 4</p>
                        <p className="text-lg font-bold">Ajmer Automated Hub</p>
                        <p className="text-white/40 text-sm mt-1">Cross-docking in progress. Route optimized for Jodhpur.</p>
                      </div>
                    </div>

                    <div className="flex gap-8 relative opacity-30">
                      <div className="w-4 h-4 border border-white/20 rounded-full shrink-0 mt-1" />
                      <div>
                        <p className="font-black uppercase tracking-widest text-xs">Destination • Estimated</p>
                        <p className="text-lg font-bold">Jodhpur Industrial Zone</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto pt-12">
                    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Box className="text-lime-300 w-6 h-6" />
                        <span className="font-bold text-sm uppercase tracking-wider">Manifest: CX-REG-2026-X</span>
                      </div>
                      <button className="text-xs font-black uppercase text-lime-300 hover:underline">Verify Docs</button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-20">
                  <div className="w-32 h-32 border-2 border-dashed border-white/20 rounded-full flex items-center justify-center mb-8 animate-spin-slow">
                    <MapPin className="w-12 h-12" />
                  </div>
                  <h3 className="text-2xl font-black font-heading uppercase tracking-widest">Awaiting Command</h3>
                  <p className="text-sm uppercase tracking-tighter mt-2 font-bold">Input Corex identification code to begin</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrackingSection;
