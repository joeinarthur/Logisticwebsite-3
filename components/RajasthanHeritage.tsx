
import React from 'react';

const RajasthanHeritage: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-lime-300">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden">
               <img 
                src="https://images.unsplash.com/photo-1599661046289-e31897858741?auto=format&fit=crop&q=80&w=800" 
                alt="Rajasthan Fortress"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
               />
            </div>
            {/* Overlay Badge */}
            <div className="absolute -bottom-8 -right-8 bg-black text-white p-10 rounded-full w-48 h-48 flex items-center justify-center text-center rotate-12">
               <span className="font-black text-xl leading-tight">COREX <br /> HQ: JAIPUR</span>
            </div>
          </div>

          <div className="text-black">
            <span className="font-black uppercase tracking-[0.3em] text-sm mb-4 block opacity-60">
              OUR ROOTS
            </span>
            <h2 className="text-5xl md:text-8xl font-black font-heading leading-tight uppercase mb-8">
              DESERT <br /> RESILIENCE <br /> TECH
            </h2>
            <p className="text-xl font-bold leading-relaxed mb-10 max-w-lg">
              Corex Transport Group is redefining the logistics map of Rajasthan. Launching in 2026, we combine the legendary grit of desert transport with global industrial standards.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
                <div>
                    <h4 className="text-4xl font-black font-heading">33</h4>
                    <p className="font-bold opacity-60 uppercase text-sm">Districts Powered</p>
                </div>
                <div>
                    <h4 className="text-4xl font-black font-heading">5000+</h4>
                    <p className="font-bold opacity-60 uppercase text-sm">Clean-Energy Assets</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RajasthanHeritage;
