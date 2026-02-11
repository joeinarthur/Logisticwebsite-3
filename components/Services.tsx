
import React from 'react';
import { Ship, Truck, Box, Globe, ArrowRight, ShieldCheck } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: "INTERMODAL SOLUTIONS",
      desc: "Jaipur-Mundra-Global. Direct rail-to-port integration for Rajasthan's manufacturers.",
      icon: <Ship className="w-10 h-10 text-lime-300" />,
      stats: "Lead time: -15%"
    },
    {
      title: "AUTOMATED HUBBING",
      desc: "Our 2026 terminals use AI sorting to process 10,000 units per hour with zero error.",
      icon: <Cpu className="w-10 h-10 text-lime-300" />,
      stats: "99.9% Accuracy"
    },
    {
      title: "COLD CHAIN LOGISTICS",
      desc: "Precision temperature control for Rajasthan's growing pharmaceutical and agri exports.",
      icon: <ShieldCheck className="w-10 h-10 text-lime-300" />,
      stats: "-20°C to +40°C"
    },
    {
      title: "CROSS-BORDER TRADE",
      desc: "Simplifying complex documentation for exports to GCC, EU, and SE Asia.",
      icon: <Globe className="w-10 h-10 text-lime-300" />,
      stats: "24/7 Customs"
    }
  ];

  return (
    <section id="services" className="py-24 px-6 bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-black font-heading leading-tight uppercase">
              INDUSTRIAL <br /> <span className="text-lime-300">SYSTEMS</span>
            </h2>
          </div>
          <p className="text-white/40 max-w-sm mb-2 text-lg font-bold uppercase tracking-tighter">
            Hardware and software working in tandem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, idx) => (
            <div 
              key={idx} 
              className="group bg-[#1a1a1a] rounded-[2.5rem] p-10 border border-white/5 hover:bg-lime-300 transition-all duration-500 h-[450px] flex flex-col"
            >
              <div className="mb-8 p-4 bg-white/5 rounded-2xl inline-block group-hover:bg-black/10">
                {s.icon}
              </div>
              <h3 className="text-2xl font-black font-heading mb-4 leading-tight group-hover:text-black">{s.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-8 group-hover:text-black/70 font-medium">{s.desc}</p>
              
              <div className="mt-auto pt-6 border-t border-white/5 group-hover:border-black/10 flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest text-lime-300 group-hover:text-black">{s.stats}</span>
                <ArrowRight className="w-5 h-5 group-hover:text-black group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Cpu = ({className}: {className: string}) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>
  </svg>
);

export default Services;
