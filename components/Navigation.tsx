import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { PageView } from '../types';

interface NavigationProps {
  currentPage: PageView;
  setPage: (page: PageView) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, setPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; value: PageView }[] = [
    { label: 'Home', value: 'HOME' },
    { label: 'Services', value: 'SERVICES' },
    { label: 'Gallery', value: 'GALLERY' },
    { label: 'Contact', value: 'CONTACT' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled || isOpen ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-100' : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div
            className="flex-shrink-0 flex items-center cursor-pointer group"
            onClick={() => setPage('HOME')}
          >
            <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center mr-2 group-hover:bg-brand-100 transition-colors shadow-sm">
              <Sparkles size={20} />
            </div>
            <span className="font-serif font-bold text-2xl tracking-tight text-brand-900">
              Keiley<span className="text-brand-600">McCleaner</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => setPage(link.value)}
                className={`text-sm font-medium transition-colors hover:text-brand-600 ${currentPage === link.value ? 'text-brand-700 font-semibold' : 'text-slate-600'
                  }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => setPage('QUOTE')}
              className="bg-cta-500 hover:bg-cta-600 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg hover:shadow-green-200 transform hover:-translate-y-0.5"
            >
              Get a Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-brand-600 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute w-full bg-white/95 backdrop-blur-md border-b border-brand-100 shadow-soft animate-fade-in-up">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => {
                  setPage(link.value);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-3 py-3 rounded-lg text-base font-medium ${currentPage === link.value
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-600 hover:bg-brand-50/50'
                  }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4">
              <button
                onClick={() => {
                  setPage('QUOTE');
                  setIsOpen(false);
                }}
                className="w-full bg-cta-500 hover:bg-cta-600 text-white px-4 py-3 rounded-xl text-base font-bold shadow-md transition-colors"
              >
                Get Free Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;