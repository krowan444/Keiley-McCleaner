import React from 'react';
import { Sparkles, Facebook, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 rounded-lg bg-brand-900 text-brand-400 flex items-center justify-center mr-2">
                <Sparkles size={18} />
              </div>
              <span className="font-serif font-bold text-xl tracking-tight text-white">
                Keiley<span className="text-brand-400">McCleaner</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Serving our local community with pride. Professional, reliable, and friendly cleaning services for homes and businesses.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors bg-slate-800 p-2 rounded-full hover:bg-brand-600">
                <Facebook size={18} />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors bg-slate-800 p-2 rounded-full hover:bg-brand-600">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 font-serif text-lg">Services</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-brand-400 transition-colors">Standard Clean</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Deep Clean</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">End of Tenancy</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Commercial</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 font-serif text-lg">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-brand-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Our Process</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 font-serif text-lg">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <span className="w-20 text-slate-500 uppercase text-xs font-bold pt-0.5">Phone:</span>
                <span className="text-white">07700 900 000</span>
              </li>
              <li className="flex items-start">
                <span className="w-20 text-slate-500 uppercase text-xs font-bold pt-0.5">Email:</span>
                <span className="text-white">hello@keileymccleaner.com</span>
              </li>
              <li className="flex items-start">
                <span className="w-20 text-slate-500 uppercase text-xs font-bold pt-0.5">Area:</span>
                <span className="text-white">Corby, Kettering & surrounding villages</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Keiley McCleaner. All rights reserved.</p>
          <div className="mt-4 md:mt-0">
            <span className="inline-flex items-center">
              Built with <span className="text-brand-500 text-lg mx-1">♥</span> by Antigravity
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;