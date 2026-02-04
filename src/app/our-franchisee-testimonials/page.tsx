"use client";
import { useState, useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import Form from '@/shared/form';
import Testimonial from '@/components/Franchise-ad-Testimonial/Testimonial/page';
import FranchiseCTA from '@/components/Franchise-ad-Testimonial/calltoaction/page';

const HeroBanner = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const toggleForm = () => setIsFormOpen(!isFormOpen);
  useEffect(() => {
    if (isFormOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isFormOpen]);

  return (
    <div className="w-full bg-[#FCFBF7]">
        <section className="relative w-full min-h-[85vh] lg:min-h-screen flex flex-col lg:flex-row overflow-hidden bg-white">
          <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 lg:py-0 z-10">
            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-6">
                <span className="h-[1px] w-8 bg-amber-600"></span>
                <span className="text-red-800 font-bold tracking-[0.3em] uppercase text-[10px]">
                  EST. SINCE 2008
                </span>
              </div>
              
              <h1 className="text-2xl md:text-5xl font-serif text-slate-900 leading-[1.1] mb-8">
                Unlock the Rhythm of
                <span className="text-red-800 font-light"> Success with Tabla Franchise</span>
              </h1>
              
              <p className="text-slate-500 text-md md:text-lg font-light mb-10 leading-relaxed">
                Step into a world of opportunity with Tabla Franchise, where cultural heritage meets entrepreneurial potential.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={toggleForm}
                  className="bg-slate-900 text-white px-8 py-5 rounded-full text-xs md:text-sm font-black tracking-widest hover:bg-amber-700 transition-all flex items-center justify-center gap-3 group cursor-pointer"
                >
                  INQUIRE NOW
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 relative min-h-[400px] lg:min-h-full">
            <div className="absolute inset-0 left-0 overflow-hidden shadow-2xl">
              <img 
                src="/FineDine/Crousel/04.webp" 
                alt="Tabla Catering" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-black/10" />
            </div>
          </div>
        </section>
        
      <Testimonial/>
      <FranchiseCTA/>
      <div 
        className={`fixed inset-0 z-[100] transition-opacity duration-500 ${
          isFormOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-all"
          onClick={toggleForm}
        />
        <div 
          className={`absolute bottom-0 left-0 right-0 mx-auto w-full max-w-2xl bg-white shadow-2xl rounded-t-[2.5rem] transition-transform duration-500 ease-out transform ${
            isFormOpen ? "translate-y-0" : "translate-y-full"
          }`}
          style={{ maxHeight: '90vh' }} 
        >
          <div className="flex flex-col h-full max-h-[90vh]">
            {/* Pull Handle for Mobile feel */}
            <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mt-4 shrink-0" />

            <div className="flex items-center justify-between px-8 py-6 border-b border-slate-100 bg-white sticky top-0 z-10 rounded-t-[2.5rem]">
              <div>
                <h2 className="text-2xl font-serif text-slate-900">Franchise Inquiry</h2>
                <p className="text-[10px] text-red-800 font-bold uppercase tracking-widest mt-1">Start your journey today</p>
              </div>
              <button 
                onClick={toggleForm}
                className="p-2 hover:bg-red-50 cursor-pointer rounded-full transition-colors text-slate-400 hover:text-red-700 border border-transparent hover:border-red-100"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 no-scrollbar pb-12">
              <div className="max-w-xl mx-auto">
                <Form />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default HeroBanner;