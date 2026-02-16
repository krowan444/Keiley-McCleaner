import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ServiceCard from './components/ServiceCard';
import BeforeAfter from './components/BeforeAfter';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import QuoteForm from './components/QuoteForm';
import Footer from './components/Footer';
import { SERVICES } from './constants';
import { PageView } from './types';
import { ArrowRight, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageView>('HOME');

  // Simple hash router effect
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toUpperCase();
      if (['HOME', 'SERVICES', 'GALLERY', 'QUOTE', 'CONTACT'].includes(hash)) {
        setCurrentPage(hash as PageView);
      } else {
        setCurrentPage('HOME');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (page: PageView) => {
    window.location.hash = page.toLowerCase();
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'QUOTE':
        return (
          <div className="pt-32 pb-20 min-h-screen bg-brand-50 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-brand-100/50 to-transparent"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center relative z-10">
              <span className="text-cta-600 font-bold uppercase tracking-widest text-xs mb-3 block">Simple Pricing</span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-brand-900 mb-6">Get a Free Quote</h1>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto font-light">Tell us a bit about your home and we'll get back to you with a price and availability.</p>
            </div>
            <div className="relative z-10 px-4">
              <QuoteForm />
            </div>
          </div>
        );

      case 'CONTACT':
        return (
          <div className="pt-32 pb-20 min-h-screen bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <span className="text-cta-600 font-bold uppercase tracking-widest text-xs mb-3 block">We're here to help</span>
                <h1 className="font-serif text-4xl md:text-5xl font-bold text-brand-900 mb-6">Contact Us</h1>
                <p className="text-slate-600 text-lg font-light">Questions? Special requests? We're here to help.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="bg-brand-50 p-10 rounded-[2.5rem] border border-brand-100 shadow-soft">
                  <h3 className="font-serif text-2xl font-bold text-brand-900 mb-8">Get in Touch</h3>
                  <div className="space-y-8">
                    <div className="flex items-center group">
                      <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-brand-500 mr-5 shadow-sm group-hover:scale-110 transition-transform">
                        <Mail size={24} />
                      </div>
                      <div>
                        <p className="text-xs text-brand-400 uppercase font-bold tracking-wide mb-1">Email</p>
                        <a href="mailto:keileymccleaner@gmail.com" className="text-slate-900 font-medium hover:text-brand-600 text-lg transition-colors">keileymccleaner@gmail.com</a>
                      </div>
                    </div>
                    <div className="flex items-center group">
                      <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-brand-500 mr-5 shadow-sm group-hover:scale-110 transition-transform">
                        <Phone size={24} />
                      </div>
                      <div>
                        <p className="text-xs text-brand-400 uppercase font-bold tracking-wide mb-1">Phone</p>
                        <p className="text-slate-900 font-medium text-lg">07700 900 000</p>
                      </div>
                    </div>
                    <div className="flex items-center group">
                      <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-brand-500 mr-5 shadow-sm group-hover:scale-110 transition-transform">
                        <Clock size={24} />
                      </div>
                      <div>
                        <p className="text-xs text-brand-400 uppercase font-bold tracking-wide mb-1">Hours</p>
                        <p className="text-slate-900 font-medium text-lg">Mon - Fri: 8am - 6pm</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center">
                  <h3 className="font-serif text-2xl font-bold text-brand-900 mb-6">Admin Checklist (For Owner)</h3>
                  <ul className="space-y-4 text-sm text-slate-500 border-2 dashed border-slate-200 p-8 rounded-3xl bg-slate-50/50">
                    <li className="flex items-start"><span className="text-brand-400 mr-2">•</span> Upload your actual logo in Navigation.tsx</li>
                    <li className="flex items-start"><span className="text-brand-400 mr-2">•</span> Replace placeholder images with real work photos</li>
                    <li className="flex items-start"><span className="text-brand-400 mr-2">•</span> Add your actual phone number in Contact section</li>
                    <li className="flex items-start"><span className="text-brand-400 mr-2">•</span> Connect the Quote form to your email service (e.g. EmailJS)</li>
                    <li className="flex items-start"><span className="text-brand-400 mr-2">•</span> Confirm public liability insurance details</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );

      case 'SERVICES':
        return (
          <div className="pt-32 pb-20 bg-brand-50 min-h-screen relative">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-white/50 skew-x-12 pointer-events-none"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center mb-16">
                <span className="text-cta-600 font-bold uppercase tracking-widest text-xs mb-3 block">Our Expertise</span>
                <h1 className="font-serif text-4xl md:text-5xl font-bold text-brand-900 mb-6">Our Services</h1>
                <p className="text-slate-600 max-w-2xl mx-auto text-lg font-light">Flexible cleaning solutions for homes and businesses.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {SERVICES.map((service) => (
                  <ServiceCard key={service.id} service={service} setPage={navigate} />
                ))}
              </div>
            </div>
          </div>
        );

      case 'GALLERY':
        return (
          <div className="pt-32 pb-20 bg-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <span className="text-cta-600 font-bold uppercase tracking-widest text-xs mb-3 block">Real Results</span>
                <h1 className="font-serif text-4xl md:text-5xl font-bold text-brand-900 mb-6">Our Work</h1>
                <p className="text-slate-600 text-lg font-light">See the difference professional cleaning makes.</p>
              </div>
              <BeforeAfter />
              <div className="mt-24 grid grid-cols-2 md:grid-cols-3 gap-6">
                <img src="https://picsum.photos/600/600?random=10" className="rounded-2xl shadow-md hover:scale-[1.02] transition-transform duration-500 hover:shadow-xl" alt="Work example" />
                <img src="https://picsum.photos/600/600?random=11" className="rounded-2xl shadow-md hover:scale-[1.02] transition-transform duration-500 hover:shadow-xl" alt="Work example" />
                <img src="https://picsum.photos/600/600?random=12" className="rounded-2xl shadow-md hover:scale-[1.02] transition-transform duration-500 hover:shadow-xl" alt="Work example" />
              </div>
            </div>
          </div>
        );

      default: // HOME
        return (
          <>
            <Hero setPage={navigate} />

            {/* Trust Bar */}
            <div className="border-y border-brand-100 bg-white py-10 relative overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center gap-8 md:gap-20 text-slate-500 font-medium text-sm relative z-10">
                <span className="flex items-center"><CheckCircle2 className="w-5 h-5 text-brand-400 mr-3" /> Responsive Communication</span>
                <span className="flex items-center"><CheckCircle2 className="w-5 h-5 text-brand-400 mr-3" /> Consistent Standards</span>
                <span className="flex items-center"><CheckCircle2 className="w-5 h-5 text-brand-400 mr-3" /> Flexible Scheduling</span>
              </div>
            </div>

            {/* Services Preview */}
            <section className="py-24 bg-brand-50 relative">
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-200 to-transparent"></div>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                  <div>
                    <span className="text-cta-600 font-bold uppercase tracking-widest text-xs mb-3 block">What we do</span>
                    <h2 className="font-serif text-4xl font-bold text-brand-900 mb-4">How can we help?</h2>
                    <p className="text-slate-600 text-lg font-light">Select a service to learn more about our simple pricing.</p>
                  </div>
                  <button onClick={() => navigate('SERVICES')} className="text-brand-600 font-bold hover:text-brand-700 hidden sm:flex items-center group">
                    View all services <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {SERVICES.map((service) => (
                    <ServiceCard key={service.id} service={service} setPage={navigate} />
                  ))}
                </div>
                <button onClick={() => navigate('SERVICES')} className="w-full mt-8 text-brand-600 font-bold hover:text-brand-700 sm:hidden flex justify-center items-center group">
                  View all services <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-32 bg-white overflow-hidden relative">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                  <div className="relative">
                    <div className="absolute -top-10 -left-10 w-64 h-64 bg-brand-100 rounded-full blur-3xl opacity-50 animate-pulse-slow"></div>
                    <img
                      src="https://picsum.photos/600/800?grayscale"
                      alt="Friendly team"
                      className="rounded-[2.5rem] shadow-2xl relative z-10 w-full object-cover h-[550px] transform rotate-3 hover:rotate-0 transition-all duration-700"
                    />
                    <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[2rem] shadow-xl max-w-sm z-20 hidden md:block border border-slate-50">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="bg-cta-100 p-3 rounded-full">
                          <CheckCircle2 className="w-6 h-6 text-cta-600" />
                        </div>
                        <p className="font-bold text-brand-900 text-lg">Satisfaction Promise</p>
                      </div>
                      <p className="text-slate-500 leading-relaxed text-sm">If something's been missed, tell us quickly and we'll make it right.</p>
                    </div>
                  </div>
                  <div>
                    <span className="text-cta-600 font-bold uppercase tracking-widest text-xs mb-3 block">Why Us</span>
                    <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-900 mb-10 leading-tight">Why Corby chooses <br />Keiley McCleaner</h2>
                    <div className="space-y-10">
                      <div className="flex group">
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-xl group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300">1</div>
                        </div>
                        <div className="ml-6">
                          <h3 className="text-xl font-bold text-brand-900 mb-3">Reliable & Consistent</h3>
                          <p className="text-slate-600 leading-relaxed">We turn up when we say we will. No last minute cancellations, just consistent high standards.</p>
                        </div>
                      </div>
                      <div className="flex group">
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-xl group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300">2</div>
                        </div>
                        <div className="ml-6">
                          <h3 className="text-xl font-bold text-brand-900 mb-3">Trustworthy Local Team</h3>
                          <p className="text-slate-600 leading-relaxed">We're your neighbors. Fully vetted, insured, and friendly faces you can trust in your home.</p>
                        </div>
                      </div>
                      <div className="flex group">
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-xl group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300">3</div>
                        </div>
                        <div className="ml-6">
                          <h3 className="text-xl font-bold text-brand-900 mb-3">Tailored to You</h3>
                          <p className="text-slate-600 leading-relaxed">Every home is different. We listen to your specific needs and focus on what matters to you.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <BeforeAfter />
            <Testimonials />
            <FAQ />

            {/* Final CTA */}
            <section className="py-32 bg-slate-900 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-2/3 h-full bg-slate-800/50 transform skew-x-12"></div>
              <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-brand-900/20 rounded-tr-[100px]"></div>

              <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
                <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">Ready for a cleaner home?</h2>
                <p className="text-brand-50 text-xl mb-12 font-light max-w-2xl mx-auto">Join dozens of happy clients in Corby and surrounding areas today.</p>
                <div className="flex flex-col sm:flex-row justify-center gap-5">
                  <button
                    onClick={() => navigate('QUOTE')}
                    className="bg-cta-500 hover:bg-cta-600 text-white px-10 py-5 rounded-full font-bold text-lg transition-transform hover:-translate-y-1 shadow-2xl shadow-green-900/50 flex items-center justify-center"
                  >
                    Get Free Quote <ArrowRight className="ml-2 w-5 h-5" />
                  </button>
                  <button
                    onClick={() => navigate('CONTACT')}
                    className="bg-transparent border border-slate-700 text-white hover:bg-white/10 px-10 py-5 rounded-full font-bold text-lg transition-colors flex items-center justify-center"
                  >
                    Message Us
                  </button>
                </div>
                <div className="mt-12 flex justify-center gap-8 text-slate-400 text-sm font-medium">
                  <span className="flex items-center"><CheckCircle2 className="w-4 h-4 text-brand-500 mr-2" /> Quick reply</span>
                  <span className="flex items-center"><CheckCircle2 className="w-4 h-4 text-brand-500 mr-2" /> Friendly approach</span>
                </div>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800 bg-white selection:bg-brand-200 selection:text-brand-900">
      <Navigation currentPage={currentPage} setPage={navigate} />

      <main className="flex-grow">
        {renderContent()}
      </main>

      <Footer />

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-md border-t border-slate-100 md:hidden z-40 flex justify-between items-center shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.1)]">
        <div>
          <p className="text-xs text-brand-500 font-bold uppercase tracking-wider">Need a clean?</p>
          <p className="text-slate-900 font-bold">Get a price today</p>
        </div>
        <button
          onClick={() => navigate('QUOTE')}
          className="bg-cta-500 text-white px-6 py-3 rounded-full font-bold text-sm shadow-lg shadow-green-500/30"
        >
          Get Quote
        </button>
      </div>
    </div>
  );
};

export default App;