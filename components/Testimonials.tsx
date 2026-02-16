import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <div className="bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Loved by Locals</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            We're proud to support households and businesses across Corby and beyond.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow relative">
              <div className="absolute -top-4 left-6 bg-brand-100 text-brand-600 p-2 rounded-full">
                <Quote size={16} />
              </div>
              <div className="flex space-x-1 mb-4 mt-2">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-slate-700 mb-6 text-sm leading-relaxed italic">"{t.quote}"</p>
              <div className="mt-auto border-t border-slate-50 pt-4">
                <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                <p className="text-xs text-slate-500">{t.location}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
                <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white"></div>
                    <div className="w-8 h-8 rounded-full bg-slate-300 border-2 border-white"></div>
                    <div className="w-8 h-8 rounded-full bg-slate-400 border-2 border-white"></div>
                </div>
                <span className="text-sm font-medium text-slate-600 pl-2">Join our happy clients today</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;