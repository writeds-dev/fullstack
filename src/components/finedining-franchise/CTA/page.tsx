"use client";
import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Form from '@/shared/form';

export default function TablaFranchise() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isModalOpen]);

  return (
    <>
      {/* --- FORM MODAL POPUP --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-lg shadow-2xl overflow-hidden z-[210]"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 z-50 p-2 bg-gray-100 hover:bg-red-800 hover:text-white rounded-full transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="max-h-[90vh] overflow-y-auto p-6 md:p-10 text-left">
                <div className="text-center mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-[#0F1B2C]">Ready to Partner?</h2>
                  <p className="text-gray-500 mt-2">Submit your details and we will get back to you soon.</p>
                </div>
                
                {/* The Shared Form Component */}
                <Form />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <section className="py-10 px-6 text-center">
        <div className="max-w-3xl mx-auto border-t border-slate-100 pt-16">
          <h3 className="text-2xl text-slate-900 uppercase mb-4">Ready to Partner?</h3>
          <p className="text-black font-mono text-lg mb-8 leading-relaxed">
            Trusted by industry leaders, built for long-lasting results, and designed to deliver reliable, enduring success.
          </p>
          
          {/* UPDATED BUTTON: Ab ye modal trigger karega */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-red-800 text-white px-10 py-4 rounded-md text-md cursor-pointer uppercase tracking-[0.2em] hover:bg-red-900 transition-colors shadow-lg shadow-red-900/10"
          >
            Contact Franchise Team
          </button>
        </div>
      </section>
    </>
  );
}