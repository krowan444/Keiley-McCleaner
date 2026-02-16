import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageView } from '../types';

interface HeroProps {
  setPage: (page: PageView) => void;
}

const Hero: React.FC<HeroProps> = ({ setPage }) => {
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">

      {/* Background Decor */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-100/60 via-brand-50/20 to-transparent"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-brand-300/20 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cta-400/10 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-brand-100 mb-8 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-cta-500 animate-pulse"></span>
              <span className="text-xs font-bold text-brand-800 uppercase tracking-wider">Serving Corby & Surrounds</span>
            </div>

            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-brand-900 tracking-tight leading-[1.1] mb-6">
              A spotless home, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-cta-500">without the stress.</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-lg font-light">
              Reliable, professional cleaning for busy people. We take care of the details so you can come home to calm.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button
                onClick={() => setPage('QUOTE')}
                className="inline-flex justify-center items-center px-8 py-4 bg-cta-500 text-white rounded-full font-bold text-lg hover:bg-cta-600 transition-all shadow-lg hover:shadow-green-200 transform hover:-translate-y-1"
              >
                Get Free Quote
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <button
                onClick={() => setPage('SERVICES')}
                className="inline-flex justify-center items-center px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-full font-medium hover:bg-brand-50 hover:border-brand-200 transition-colors shadow-sm"
              >
                View Services
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-sm font-medium text-slate-500">
              <div className="flex items-center">
                <CheckCircle2 className="w-5 h-5 text-cta-500 mr-2" />
                Local & Reliable
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="w-5 h-5 text-cta-500 mr-2" />
                Fully Insured
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="w-5 h-5 text-cta-500 mr-2" />
                Satisfaction Guarantee
              </div>
            </div>
          </motion.div>

          {/* Hero Image / Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center p-4 lg:p-0"
          >
            {/* Abstract Shapes */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-100 to-white rounded-[3rem] transform rotate-3 shadow-soft border border-white/60 z-0"></div>

            {/* Main Image */}
            <div className="relative z-10 w-full h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl shadow-brand-900/10 transform -rotate-2 hover:rotate-0 transition-transform duration-700">
              <img
                src="https://images.unsplash.com/photo-1581578731117-10452b7bb5af?q=80&w=2070&auto=format&fit=crop"
                alt="Professional cleaner maintaining a pristine home"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/20 to-transparent mix-blend-overlay"></div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -bottom-6 -left-6 z-20 animate-float">
              <div className="glass-panel p-4 rounded-2xl flex items-center gap-4 pr-8">
                <div className="bg-cta-50 p-3 rounded-full">
                  <CheckCircle2 className="w-6 h-6 text-cta-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">TrustScore</p>
                  <p className="font-serif font-bold text-xl text-brand-900">5.0/5 Excellent</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Hero;