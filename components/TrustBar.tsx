
import React from 'react';
import { Globe, ShieldCheck, Zap, Factory, Truck, Package } from 'lucide-react';

const TrustBar: React.FC = () => {
  const partners = [
    { name: 'GlobalEx', icon: Globe },
    { name: 'SecureLink', icon: ShieldCheck },
    { name: 'FastDash', icon: Zap },
    { name: 'InduPort', icon: Factory },
    { name: 'TransGo', icon: Truck },
    { name: 'Boxit', icon: Package }
  ];

  return (
    <section className="py-12 bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-[#151515] rounded-[2rem] p-8 border border-white/5">
          <p className="text-center text-white/30 text-xs font-black uppercase tracking-[0.3em] mb-10">
            STRATEGIC PARTNERS & ALLIANCES
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {partners.map((p, idx) => (
              <div key={idx} className="flex items-center justify-center gap-3 grayscale hover:grayscale-0 transition-all cursor-pointer group opacity-40 hover:opacity-100">
                <p.icon className="w-6 h-6 text-lime-300" />
                <span className="text-white font-bold tracking-tight text-lg">{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
