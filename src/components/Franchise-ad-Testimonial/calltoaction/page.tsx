"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
// Assuming your form component is exported from this path
import Form from '@/shared/form';

const FranchiseCTA = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Prevent background scroll when drawer is open
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isDrawerOpen]);

  return (
    <section className="relative py-0 md:py-10 px-6 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative  overflow-hidden bg-[#7D0C0C] shadow-2xl shadow-maroon-900/20"
        >
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />

          <div className="relative z-10 px-8 py-16 md:p-16 flex flex-col lg:flex-row items-center gap-12 text-white">
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-2xl md:text-4xl font-serif leading-[1.1] mb-6">
                Build Your Future with <br />
                <span className="text-white/80 font-light text-2xl md:text-4xl">The Tabla Family</span>
              </h2>
              
              <p className="text-white/60 text-base text-left mx-auto md:text-lg font-light leading-relaxed max-w-xl mb-10 mx-auto lg:mx-0">
                Join a legacy of culinary excellence. Our proven franchise model provides the tools, 
                training, and support needed to scale your passion into a thriving business.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-x-10 gap-y-4 pt-8 border-t border-white/10">
                <div className="group">
                  <p className="text-white text-xl font-medium tracking-tight">11+</p>
                  <p className="text-white/40 text-[9px] uppercase font-bold tracking-widest mt-1 group-hover:text-amber-400 transition-colors">Locations</p>
                </div>
                <div className="group">
                  <p className="text-white text-xl font-medium tracking-tight">100%</p>
                  <p className="text-white/40 text-[9px] uppercase font-bold tracking-widest mt-1 group-hover:text-amber-400 transition-colors">Owner Support</p>
                </div>
                <div className="group">
                  <p className="text-white text-xl font-medium tracking-tight">17 Years</p>
                  <p className="text-white/40 text-[9px] uppercase font-bold tracking-widest mt-1 group-hover:text-amber-400 transition-colors">Culinary Heritage</p>
                </div>
              </div>
            </div>

            {/* Right Action Area */}
            <div className="w-full lg:w-auto flex flex-col items-center">
              <motion.button 
                onClick={() => setIsDrawerOpen(true)}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="group flex items-center justify-between gap-8 bg-white text-gray-900 pl-10 pr-3 py-3 rounded-full transition-all duration-300 cursor-pointer shadow-xl"
              >
                <span className="text-xs font-bold uppercase tracking-[0.2em]">Get Started</span>
                <div className="w-12 h-12 bg-[#7D0C0C] rounded-full flex items-center justify-center text-white transition-transform duration-500 group-hover:rotate-[-45deg]">
                  <ArrowRight size={20} strokeWidth={2.5} />
                </div>
              </motion.button>
              
              <div className="mt-8 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <p className="text-white/30 text-[10px] font-bold uppercase tracking-widest">
                  Accepting Your inquiries
                </p>
              </div>
            </div>
          </div>

          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl pointer-events-none" />
        </motion.div>
      </div>
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100]"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-white z-[101] rounded-t-[2.5rem] shadow-2xl flex flex-col"
              style={{ maxHeight: '92vh' }}
            >
              {/* Header/Pull Handle */}
              <div className="w-full flex flex-col items-center pt-4 pb-2 shrink-0">
                <div className="w-12 h-1.5 bg-slate-200 rounded-full mb-6" />
                <div className="w-full max-w-2xl px-8 flex justify-between items-center">
                  <h3 className="text-2xl font-serif text-slate-900">Franchise Inquiry</h3>
                  <button 
                    onClick={() => setIsDrawerOpen(false)}
                    className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-red-700"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>

              {/* Scrollable Form Content */}
              <div className="overflow-y-auto px-8 pb-12 no-scrollbar">
                <div className="max-w-2xl mx-auto py-6">
                  <div className="mb-8 p-4 bg-red-50 rounded-2xl border border-red-100">
                    <p className="text-sm text-red-900 text-center font-medium">
                      Fill out the details below and our team will get back to you within 48 hours.
                    </p>
                  </div>
                  <Form />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
};

export default FranchiseCTA;