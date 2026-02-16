import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, ArrowLeft, Loader2, Send } from 'lucide-react';
import { QuoteFormData } from '../types';
import { SERVICES, SERVICE_AREAS } from '../constants';

const QuoteForm: React.FC = () => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState<QuoteFormData>({
    serviceType: '',
    postcode: '',
    bedrooms: 2,
    bathrooms: 1,
    frequency: 'weekly',
    name: '',
    email: '',
    phone: '',
    notes: ''
  });

  const updateForm = (field: keyof QuoteFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    // Simple validation
    if (step === 1 && !formData.serviceType) return alert("Please select a service type");
    if (step === 2 && !formData.postcode) return alert("Please enter your postcode");
    setStep(prev => prev + 1);
  };

  const handleBack = () => setStep(prev => prev - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="bg-white p-10 rounded-[2rem] shadow-soft max-w-lg mx-auto text-center border border-white/60 backdrop-blur-sm">
        <div className="w-20 h-20 bg-cta-100 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
          <Check className="w-10 h-10 text-cta-600" />
        </div>
        <h2 className="font-serif text-3xl font-bold text-brand-900 mb-4">Quote Request Sent!</h2>
        <p className="text-slate-600 mb-10 text-lg font-light leading-relaxed">
          Thanks {formData.name}. We'll check our schedule for <span className="font-semibold text-brand-600">{formData.frequency}</span> cleaning in <span className="font-semibold text-brand-600">{formData.postcode}</span> and get back to you shortly.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="bg-brand-900 text-white px-8 py-4 rounded-full font-bold hover:bg-brand-800 transition-all shadow-lg hover:shadow-xl"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto bg-white/90 backdrop-blur rounded-[2.5rem] shadow-soft overflow-hidden border border-white/60">
      <div className="bg-brand-50/50 px-8 py-6 border-b border-brand-100 flex justify-between items-center">
        <span className="text-xs font-bold text-brand-500 uppercase tracking-widest">
          Step {step} of 4
        </span>
        <div className="flex space-x-2">
          {[1, 2, 3, 4].map(s => (
            <div
              key={s}
              className={`h-1.5 w-10 rounded-full transition-all duration-500 ${s <= step ? 'bg-cta-500' : 'bg-slate-200'}`}
            />
          ))}
        </div>
      </div>

      <div className="p-8 md:p-12">
        <form onSubmit={handleSubmit}>

          {/* Step 1: Service Type */}
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-brand-900">What do you need help with?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {SERVICES.map(service => (
                  <div
                    key={service.id}
                    onClick={() => updateForm('serviceType', service.title)}
                    className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${formData.serviceType === service.title
                        ? 'border-brand-500 bg-brand-50 shadow-md transform scale-[1.02]'
                        : 'border-slate-100 hover:border-brand-200 hover:shadow-sm'
                      }`}
                  >
                    <h3 className="font-bold text-lg text-brand-900 mb-1">{service.title}</h3>
                    <p className="text-xs text-slate-500 font-medium">{service.shortDesc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Property Details */}
          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-brand-900">Tell us about your home</h2>
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-bold text-brand-800 mb-3 tracking-wide">Postcode / Area</label>
                  <div className="relative">
                    <select
                      value={formData.postcode}
                      onChange={(e) => updateForm('postcode', e.target.value)}
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none appearance-none font-medium text-slate-900"
                    >
                      <option value="">Select Area</option>
                      {SERVICE_AREAS.map(area => (
                        <option key={area} value={area}>{area}</option>
                      ))}
                      <option value="Other">Other</option>
                    </select>
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-slate-500">
                      <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-brand-800 mb-3 tracking-wide">Bedrooms</label>
                    <div className="flex items-center justify-between bg-slate-50 p-2 rounded-xl border border-slate-200">
                      <button type="button" onClick={() => updateForm('bedrooms', Math.max(0, formData.bedrooms - 1))} className="w-10 h-10 rounded-lg bg-white shadow-sm text-brand-600 hover:bg-brand-50 text-xl font-bold transition-colors">-</button>
                      <span className="font-bold text-xl text-brand-900">{formData.bedrooms}</span>
                      <button type="button" onClick={() => updateForm('bedrooms', formData.bedrooms + 1)} className="w-10 h-10 rounded-lg bg-white shadow-sm text-brand-600 hover:bg-brand-50 text-xl font-bold transition-colors">+</button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-brand-800 mb-3 tracking-wide">Bathrooms</label>
                    <div className="flex items-center justify-between bg-slate-50 p-2 rounded-xl border border-slate-200">
                      <button type="button" onClick={() => updateForm('bathrooms', Math.max(0, formData.bathrooms - 1))} className="w-10 h-10 rounded-lg bg-white shadow-sm text-brand-600 hover:bg-brand-50 text-xl font-bold transition-colors">-</button>
                      <span className="font-bold text-xl text-brand-900">{formData.bathrooms}</span>
                      <button type="button" onClick={() => updateForm('bathrooms', formData.bathrooms + 1)} className="w-10 h-10 rounded-lg bg-white shadow-sm text-brand-600 hover:bg-brand-50 text-xl font-bold transition-colors">+</button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 3: Frequency */}
          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-brand-900">How often do you need us?</h2>
              <div className="space-y-4">
                {['Weekly', 'Fortnightly', 'One-off Clean', 'End of Tenancy'].map(freq => (
                  <div
                    key={freq}
                    onClick={() => updateForm('frequency', freq)}
                    className={`p-5 rounded-xl border flex justify-between items-center cursor-pointer transition-all ${formData.frequency === freq
                        ? 'border-brand-500 bg-brand-50 text-brand-900 shadow-md'
                        : 'border-slate-100 hover:border-brand-200 hover:shadow-sm'
                      }`}
                  >
                    <span className="font-bold text-lg">{freq}</span>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${formData.frequency === freq ? 'border-brand-500 bg-brand-500' : 'border-slate-300'
                      }`}>
                      {formData.frequency === freq && <Check size={14} className="text-white" />}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 4: Contact Info */}
          {step === 4 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-brand-900">Where should we send the quote?</h2>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-brand-800 mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => updateForm('name', e.target.value)}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                    placeholder="e.g. John Smith"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-brand-800 mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => updateForm('email', e.target.value)}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-brand-800 mb-2">Phone (Optional)</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateForm('phone', e.target.value)}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                    placeholder="07700 900000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-brand-800 mb-2">Anything specific to focus on?</label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => updateForm('notes', e.target.value)}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                    placeholder="e.g. Please focus on the kitchen oven..."
                  ></textarea>
                </div>
              </div>
            </motion.div>
          )}

          {/* Controls */}
          <div className="mt-10 flex justify-between pt-8 border-t border-brand-50">
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="flex items-center text-slate-400 hover:text-brand-600 font-bold transition-colors"
              >
                <ArrowLeft size={18} className="mr-2" /> Back
              </button>
            ) : <div></div>}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="bg-brand-600 hover:bg-brand-700 text-white px-8 py-3.5 rounded-full font-bold transition-all shadow-md hover:shadow-lg flex items-center transform hover:-translate-y-0.5"
              >
                Next Step <ArrowRight size={18} className="ml-2" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-cta-500 hover:bg-cta-600 text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-green-200 flex items-center disabled:opacity-70 disabled:cursor-not-allowed transform hover:-translate-y-0.5"
              >
                {isSubmitting ? <Loader2 className="animate-spin mr-2" /> : <Send size={20} className="mr-2" />}
                Get Quote
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default QuoteForm;