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
import { ArrowRight, Phone, Mail, Clock } from 'lucide-react';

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
          <div className="pt-32 pb-20 min-h-screen bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
              <h1 className="text-4xl font-bold text-slate-900 mb-4">Get a Free Quote</h1>
              <p className="text-slate-600">Tell us a bit about your home and we'll get back to you with a price and availability.</p>
            </div>
            <QuoteForm />
          </div>
        );
      
      case 'CONTACT':
        return (
          <div className="pt-32 pb-20 min-h-screen bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h1 className="text-4xl font-bold text-slate-900 mb-4">Contact Us</h1>
                <p className="text-slate-600">Questions? Special requests? We're here to help.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="bg-slate-50 p-8 rounded-3xl">
                  <h3 className="text-xl font-bold mb-6">Get in Touch</h3>
                  <div className="space-y-6">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-500 mr-4 shadow-sm">
                        <Mail size={20} />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-bold tracking-wide">Email</p>
                        <a href="mailto:keileymccleaner@gmail.com" className="text-slate-900 font-medium hover:text-brand-600">keileymccleaner@gmail.com</a>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-500 mr-4 shadow-sm">
                        <Phone size={20} />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-bold tracking-wide">Phone</p>
                        <p className="text-slate-900 font-medium">07700 900 000</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-500 mr-4 shadow-sm">
                        <Clock size={20} />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-bold tracking-wide">Hours</p>
                        <p className="text-slate-900 font-medium">Mon - Fri: 8am - 6pm</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center">
                   <h3 className="text-xl font-bold mb-4">Admin Checklist (For Owner)</h3>
                   <ul className="space-y-2 text-sm text-slate-500 border p-4 rounded-xl border-dashed border-slate-300 bg-slate-50">
                     <li>• Upload your actual logo in Navigation.tsx</li>
                     <li>• Replace placeholder images with real work photos</li>
                     <li>• Add your actual phone number in Contact section</li>
                     <li>• Connect the Quote form to your email service (e.g. EmailJS)</li>
                     <li>• Confirm public liability insurance details</li>
                   </ul>
                </div>
              </div>
            </div>
          </div>
        );

      case 'SERVICES':
        return (
          <div className="pt-32 pb-20 bg-slate-50 min-h-screen">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h1 className="text-4xl font-bold text-slate-900 mb-4">Our Services</h1>
                  <p className="text-slate-600 max-w-2xl mx-auto">Flexible cleaning solutions for homes and businesses.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                      <h1 className="text-4xl font-bold text-slate-900 mb-4">Our Work</h1>
                      <p className="text-slate-600">See the difference professional cleaning makes.</p>
                  </div>
                  <BeforeAfter />
                  <div className="mt-20 grid grid-cols-2 md:grid-cols-3 gap-4">
                      <img src="https://picsum.photos/600/600?random=10" className="rounded-xl shadow-md hover:scale-[1.02] transition-transform duration-500" alt="Work example" />
                      <img src="https://picsum.photos/600/600?random=11" className="rounded-xl shadow-md hover:scale-[1.02] transition-transform duration-500" alt="Work example" />
                      <img src="https://picsum.photos/600/600?random=12" className="rounded-xl shadow-md hover:scale-[1.02] transition-transform duration-500" alt="Work example" />
                  </div>
               </div>
            </div>
         );

      default: // HOME
        return (
          <>
            <Hero setPage={navigate} />
            
            {/* Trust Bar */}
            <div className="border-y border-slate-100 bg-white py-8">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center gap-8 md:gap-16 text-slate-500 font-medium text-sm">
                 <span className="flex items-center"><ArrowRight className="w-4 h-4 text-brand-400 mr-2" /> Responsive Communication</span>
                 <span className="flex items-center"><ArrowRight className="w-4 h-4 text-brand-400 mr-2" /> Consistent Standards</span>
                 <span className="flex items-center"><ArrowRight className="w-4 h-4 text-brand-400 mr-2" /> Flexible Scheduling</span>
              </div>
            </div>

            {/* Services Preview */}
            <section className="py-20 bg-slate-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-12">
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-2">How can we help?</h2>
                    <p className="text-slate-600">Select a service to learn more.</p>
                  </div>
                  <button onClick={() => navigate('SERVICES')} className="text-brand-600 font-medium hover:text-brand-700 hidden sm:block">View all services &rarr;</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {SERVICES.map((service) => (
                    <ServiceCard key={service.id} service={service} setPage={navigate} />
                  ))}
                </div>
              </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 bg-white overflow-hidden">
               <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                     <div className="relative">
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-100 rounded-full blur-3xl opacity-50"></div>
                        <img 
                          src="https://picsum.photos/600/800?grayscale" 
                          alt="Friendly team" 
                          className="rounded-2xl shadow-xl relative z-10 w-full object-cover h-[500px]"
                        />
                        <div className="absolute bottom-10 -right-10 bg-white p-6 rounded-xl shadow-lg max-w-xs z-20 hidden md:block">
                           <p className="text-slate-900 font-bold text-lg mb-1">Satisfaction Promise</p>
                           <p className="text-slate-500 text-sm">If something's been missed, tell us quickly and we'll make it right.</p>
                        </div>
                     </div>
                     <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Why Corby chooses Keiley McCleaner</h2>
                        <div className="space-y-8">
                           <div className="flex">
                              <div className="flex-shrink-0 mt-1">
                                 <div className="w-8 h-8 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center">1</div>
                              </div>
                              <div className="ml-4">
                                 <h3 className="text-xl font-bold text-slate-900 mb-2">Reliable & Consistent</h3>
                                 <p className="text-slate-600">We turn up when we say we will. No last minute cancellations, just consistent high standards.</p>
                              </div>
                           </div>
                           <div className="flex">
                              <div className="flex-shrink-0 mt-1">
                                 <div className="w-8 h-8 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center">2</div>
                              </div>
                              <div className="ml-4">
                                 <h3 className="text-xl font-bold text-slate-900 mb-2">Trustworthy Local Team</h3>
                                 <p className="text-slate-600">We're your neighbors. Fully vetted, insured, and friendly faces you can trust in your home.</p>
                              </div>
                           </div>
                           <div className="flex">
                              <div className="flex-shrink-0 mt-1">
                                 <div className="w-8 h-8 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center">3</div>
                              </div>
                              <div className="ml-4">
                                 <h3 className="text-xl font-bold text-slate-900 mb-2">Tailored to You</h3>
                                 <p className="text-slate-600">Every home is different. We listen to your specific needs and focus on what matters to you.</p>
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
            <section className="py-24 bg-slate-900 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-800 transform skew-x-12 opacity-50"></div>
               <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
                  <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready for a cleaner home this week?</h2>
                  <p className="text-slate-300 text-lg mb-10">Join dozens of happy clients in Corby and surrounding areas.</p>
                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                     <button 
                        onClick={() => navigate('QUOTE')}
                        className="bg-brand-500 hover:bg-brand-400 text-white px-8 py-4 rounded-full font-bold text-lg transition-transform hover:-translate-y-1 shadow-lg shadow-brand-500/25"
                     >
                        Get Free Quote
                     </button>
                     <button 
                        onClick={() => navigate('CONTACT')}
                        className="bg-transparent border border-slate-600 text-white hover:bg-slate-800 px-8 py-4 rounded-full font-bold text-lg transition-colors"
                     >
                        Message Us
                     </button>
                  </div>
                  <p className="text-slate-500 text-sm mt-8">Quick reply • Friendly approach • Clear communication</p>
               </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800">
      <Navigation currentPage={currentPage} setPage={navigate} />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      <Footer />
      
      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 md:hidden z-40 flex justify-between items-center shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <div>
           <p className="text-xs text-slate-500 font-medium">Need a clean?</p>
           <p className="text-sm font-bold text-slate-900">Get a price today</p>
        </div>
        <button 
          onClick={() => navigate('QUOTE')}
          className="bg-slate-900 text-white px-6 py-2.5 rounded-full font-medium text-sm shadow-lg"
        >
          Get Quote
        </button>
      </div>
    </div>
  );
};

export default App;