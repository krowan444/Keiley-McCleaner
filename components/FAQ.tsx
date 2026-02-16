import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../constants';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex items-center justify-center mb-10 space-x-2">
        <HelpCircle className="text-brand-500" />
        <h2 className="text-3xl font-bold text-slate-900">Common Questions</h2>
      </div>
      
      <div className="space-y-4">
        {FAQS.map((faq, idx) => (
          <div 
            key={idx} 
            className="border border-slate-200 rounded-xl bg-white overflow-hidden transition-all duration-200 hover:border-brand-200"
          >
            <button
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full flex justify-between items-center p-5 text-left focus:outline-none"
            >
              <span className={`font-medium ${openIndex === idx ? 'text-brand-600' : 'text-slate-800'}`}>
                {faq.question}
              </span>
              <ChevronDown 
                className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${openIndex === idx ? 'transform rotate-180 text-brand-500' : ''}`} 
              />
            </button>
            <AnimatePresence>
              {openIndex === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="px-5 pb-5 text-slate-600 text-sm leading-relaxed border-t border-slate-50 pt-4">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;