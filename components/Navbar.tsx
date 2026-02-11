
import React, { useState, useEffect } from 'react';
import { Menu as MenuIcon, X as XIcon, ArrowUpRight as ArrowIcon, Hexagon } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Solutions', href: '#services' },
    { name: 'Grid', href: '#network' },
    { name: 'Fleet', href: '#fleet' },
    { name: 'Tracker', href: '#tracking' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#0c0c0c]/90 backdrop-blur-xl h-16 border-b border-white/5 shadow-2xl' : 'h-24'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative group">
            <Hexagon className="w-10 h-10 text-lime-300 fill-lime-300/10 transition-transform group-hover:rotate-90 duration-500" />
            <span className="absolute inset-0 flex items-center justify-center text-black font-black text-xs">C</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black font-heading tracking-tight leading-none">COREX</span>
            <span className="text-[8px] font-black uppercase tracking-[0.3em] text-lime-300 leading-none mt-1">Transport Group</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          <div className="flex items-center gap-8 pr-10 border-r border-white/10">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white/40 hover:text-lime-300 transition-colors text-[11px] font-black uppercase tracking-[0.2em]"
              >
                {link.name}
              </a>
            ))}
          </div>
          <button className="bg-white text-black px-6 py-2.5 rounded-full font-black text-[11px] uppercase tracking-widest hover:bg-lime-300 transition-all flex items-center gap-2 group">
            PARTNER LOGIN
            <ArrowIcon className="w-3 h-3 group-hover:rotate-45 transition-transform" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-3 bg-white/5 rounded-xl text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden absolute top-full left-0 right-0 bg-[#0c0c0c] border-b border-white/10 transition-all duration-500 overflow-hidden ${
        isOpen ? 'max-h-[500px] py-10 opacity-100' : 'max-h-0 py-0 opacity-0'
      }`}>
        <div className="flex flex-col gap-8 px-10">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-4xl font-black font-heading uppercase tracking-tighter hover:text-lime-300 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button className="bg-lime-300 text-black py-5 rounded-2xl font-black text-lg uppercase tracking-widest mt-4">
            GET IN TOUCH
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
