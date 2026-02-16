import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { ServiceItem } from '../types';
import { ICONS_MAP } from '../constants';
import { PageView } from '../types';

interface ServiceCardProps {
  service: ServiceItem;
  setPage: (page: PageView) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, setPage }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const Icon = ICONS_MAP[service.iconName];

  return (
    <motion.div
      layout
      className={`bg-white/80 backdrop-blur-sm rounded-3xl border ${isExpanded ? 'border-brand-300 ring-4 ring-brand-50 shadow-lg' : 'border-white/50 shadow-soft'
        } hover:shadow-glow transition-all duration-300 overflow-hidden group`}
    >
      <div className="p-8">
        <div className="flex items-start justify-between mb-6">
          <div className="p-4 bg-brand-50 rounded-2xl text-brand-600 group-hover:bg-brand-100 transition-colors">
            <Icon size={28} />
          </div>
          {service.id === 'standard' && (
            <span className="bg-brand-600 text-white text-[10px] uppercase font-bold px-3 py-1.5 rounded-full shadow-md">Popular</span>
          )}
        </div>

        <h3 className="font-serif text-2xl font-bold text-brand-900 mb-3 group-hover:text-brand-700 transition-colors">{service.title}</h3>
        <p className="text-slate-600 mb-6 text-sm leading-relaxed font-light">
          {service.shortDesc}
        </p>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-brand-100 pt-6 mt-6"
            >
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">{service.fullDesc}</p>

              <h4 className="text-xs font-bold text-brand-800 uppercase tracking-wider mb-4">What's Included:</h4>
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-sm text-slate-600">
                    <div className="bg-green-100 rounded-full p-0.5 mr-3 mt-0.5">
                      <Check className="w-3 h-3 text-green-600 flex-shrink-0" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="bg-brand-50 border border-brand-100 p-4 rounded-xl mb-6">
                <p className="text-xs font-medium text-brand-700 italic">"{service.useCase}"</p>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setPage('QUOTE');
                }}
                className="w-full py-3.5 bg-cta-500 hover:bg-cta-600 text-white rounded-xl font-bold transition-all shadow-md hover:shadow-lg flex justify-center items-center text-sm"
              >
                Get Quote for this Service
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {!isExpanded && (
          <button
            onClick={() => setIsExpanded(true)}
            className="w-full mt-2 py-3 bg-white border border-slate-100 rounded-xl text-brand-600 font-semibold text-sm flex justify-center items-center group-hover:border-brand-200 group-hover:shadow-sm transition-all"
          >
            See details
            <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
          </button>
        )}

        {isExpanded && (
          <button
            onClick={() => setIsExpanded(false)}
            className="w-full mt-4 text-slate-400 font-medium text-xs text-center hover:text-brand-600 transition-colors"
          >
            Close details
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default ServiceCard;