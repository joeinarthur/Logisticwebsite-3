
import React from 'react';
import { Cpu, Zap, Wind } from 'lucide-react';

const Fleet: React.FC = () => {
  const assets = [
    {
      name: "COREX-HEAVY v1",
      category: "Line-Haul Transport",
      specs: "40 Tonne | Electric-Hydrogen Hybrid",
      img: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800",
      features: ["Auto-Pilot Level 4", "Climate Controlled"]
    },
    {
      name: "COREX-AERO X",
      category: "High-Speed Delivery",
      specs: "50kg Payload | 150km Range",
      img: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=800",
      features: ["Precision Landing", "Solar Charged"]
    }
  ];

  return (
    <section id="fleet" className="py-24 bg-[#0c0c0c] px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-black font-heading uppercase leading-tight mb-4">
            THE <span className="text-lime-300">COREX</span> <br /> FLEET
          </h2>
          <p className="text-white/40 max-w-xl text-lg uppercase tracking-widest font-bold">
            Next-generation industrial assets operational by 2026.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {assets.map((asset, idx) => (
            <div key={idx} className="bg-[#1a1a1a] rounded-[2.5rem] overflow-hidden border border-white/5 group">
              <div className="aspect-[16/9] overflow-hidden">
                <img 
                  src={asset.img} 
                  alt={asset.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
              </div>
              <div className="p-10">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-lime-300 text-xs font-black uppercase tracking-[0.2em]">{asset.category}</span>
                    <h3 className="text-4xl font-black font-heading mt-1">{asset.name}</h3>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl">
                    <Zap className="text-lime-300 w-6 h-6" />
                  </div>
                </div>
                <p className="text-white/60 mb-8 font-bold text-lg">{asset.specs}</p>
                <div className="flex flex-wrap gap-3">
                  {asset.features.map((f, i) => (
                    <span key={i} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-bold uppercase tracking-wider">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fleet;
