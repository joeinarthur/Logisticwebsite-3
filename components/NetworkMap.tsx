
import React from 'react';
import { MapPin, Activity } from 'lucide-react';

const NetworkMap: React.FC = () => {
  const hubs = [
    { name: 'Jaipur Terminal', status: 'Core Hub', pos: 'top-1/4 left-1/2' },
    { name: 'Jodhpur Solar Hub', status: 'Industrial', pos: 'top-1/2 left-1/3' },
    { name: 'Bhiwadi Gateway', status: 'NCR Link', pos: 'top-10 right-1/4' },
    { name: 'Udaipur Sector', status: 'Export Port', pos: 'bottom-1/4 left-1/2' },
  ];

  return (
    <section id="network" className="py-24 px-6 bg-[#0c0c0c] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Activity className="text-lime-300 w-5 h-5" />
              <span className="text-xs font-black uppercase tracking-[0.4em] text-white/40">Network Coverage</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black font-heading leading-tight uppercase mb-8">
              UNIFIED <br /> <span className="text-lime-300">RAJASTHAN</span> <br /> GRID
            </h2>
            <p className="text-white/50 text-xl leading-relaxed max-w-lg mb-12">
              By 2026, Corex will operate 4 massive hyper-hubs and 33 district sub-terminals, ensuring no part of the state is more than 4 hours from a Corex artery.
            </p>
            
            <div className="space-y-6">
              {hubs.map((hub, i) => (
                <div key={i} className="flex items-center gap-6 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-lime-300/20 transition-all cursor-default group">
                  <div className="w-12 h-12 bg-lime-300/10 rounded-xl flex items-center justify-center font-bold text-lime-300 group-hover:bg-lime-300 group-hover:text-black transition-colors">
                    0{i+1}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{hub.name}</h4>
                    <p className="text-white/40 text-xs font-bold uppercase tracking-widest">{hub.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-square lg:aspect-auto h-[600px] bg-white/5 rounded-[4rem] border border-white/10 p-12 overflow-hidden flex items-center justify-center">
            {/* Visual Abstract Map Representation */}
            <div className="absolute inset-0 scanner opacity-20" />
            
            <div className="relative w-full h-full border border-white/5 rounded-full flex items-center justify-center">
               <div className="w-3/4 h-3/4 border border-white/5 rounded-full animate-pulse flex items-center justify-center">
                 <div className="w-1/2 h-1/2 border border-white/10 rounded-full flex items-center justify-center">
                    <div className="w-12 h-12 bg-lime-300 rounded-full neon-glow animate-ping absolute" />
                    <div className="w-12 h-12 bg-lime-300 rounded-full flex items-center justify-center relative z-10 shadow-2xl">
                       <MapPin className="text-black w-6 h-6" />
                    </div>
                 </div>
               </div>
               
               {/* Hub Markers */}
               {hubs.map((hub, i) => (
                 <div key={i} className={`absolute ${hub.pos} group`}>
                    <div className="relative">
                      <div className="w-3 h-3 bg-lime-300 rounded-full group-hover:scale-150 transition-transform shadow-[0_0_10px_#bef264]" />
                      <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/80 backdrop-blur px-3 py-1 rounded border border-white/10 text-[10px] font-black uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">
                        {hub.name}
                      </div>
                    </div>
                 </div>
               ))}
               
               {/* Connection Lines (SVG) */}
               <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none">
                 <line x1="50%" y1="50%" x2="25%" y2="25%" stroke="white" strokeWidth="1" strokeDasharray="4" />
                 <line x1="50%" y1="50%" x2="75%" y2="10%" stroke="white" strokeWidth="1" strokeDasharray="4" />
                 <line x1="50%" y1="50%" x2="50%" y2="75%" stroke="white" strokeWidth="1" strokeDasharray="4" />
               </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NetworkMap;
