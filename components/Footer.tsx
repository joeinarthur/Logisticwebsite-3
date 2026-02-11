
import React from 'react';
import { Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0c0c0c] pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-lime-300 rounded flex items-center justify-center">
                <span className="text-black font-extrabold text-sm font-heading">C</span>
              </div>
              <span className="text-xl font-extrabold font-heading tracking-tight uppercase">COREX<span className="text-lime-300">GROUP</span></span>
            </div>
            <p className="text-white/40 mb-8 max-w-xs leading-relaxed">
              Corex Transport Group is the future of industrial logistics in Rajasthan. High-performance, low-emission, and 2026-ready.
            </p>
            <div className="flex gap-4">
              {[Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-lime-300 hover:text-black transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-black uppercase tracking-widest text-sm mb-8 text-lime-300">Core Network</h4>
            <ul className="space-y-4">
              {['Industrial Hubs', 'Fleet Specs', 'Tracking API', 'Documentation', 'Partner Portal'].map(link => (
                <li key={link}>
                  <a href="#" className="text-white/40 hover:text-white transition-colors uppercase font-bold text-xs tracking-widest">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-black uppercase tracking-widest text-sm mb-8 text-lime-300">Operations</h4>
            <ul className="space-y-6">
              <li className="flex gap-3 items-start">
                <MapPin className="w-5 h-5 text-lime-300 shrink-0" />
                <span className="text-white/40 text-sm">Industrial Estate Sector 12, Jaipur, Rajasthan 302022</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-5 h-5 text-lime-300 shrink-0" />
                <span className="text-white/40 text-sm">+91 141 COREX 2026</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-5 h-5 text-lime-300 shrink-0" />
                <span className="text-white/40 text-sm">ops@corexgroup.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-black uppercase tracking-widest text-sm mb-8 text-lime-300">Project 2026</h4>
            <p className="text-white/40 text-sm mb-6">Receive industrial updates and terminal launch alerts.</p>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="corporate@email.com"
                className="w-full bg-[#151515] border border-white/10 rounded-xl py-4 px-4 focus:outline-none focus:border-lime-300 transition-all text-sm"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-lime-300 text-black px-4 rounded-lg font-bold text-xs uppercase">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5">
          <p className="text-white/20 text-xs font-bold tracking-widest uppercase">
            © 2024 COREX TRANSPORT GROUP. EST 2026 • JAIPUR, INDIA.
          </p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="text-white/20 text-xs hover:text-white transition-colors uppercase font-bold">Privacy Protocol</a>
            <a href="#" className="text-white/20 text-xs hover:text-white transition-colors uppercase font-bold">Safety Standards</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
