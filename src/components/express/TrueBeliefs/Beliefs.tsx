"use client"
import React, { useState, useEffect } from 'react';
import {
  ChevronRight,
  Zap,
  UtensilsCrossed,
  Award,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import Form from '@/shared/form';

const TablaExpressFullLayout = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isModalOpen]);

  const venues = [
    "Airports & Travel Hubs", "College & University Campuses", "Food Courts & Mall Locations ", "Corporate Campuses ", "Hospitals & Medical Centers ",
    "Stadiums & Event Venues ", "Theme Parks & Entertainment Zones ", "Transit Stations & Travel Plazas "
  ];

  const stats = [
    {
      value: "Fast Casual Format",
      label: "Operational",
      subLabel: "Efficiency",
      icon: Zap
    },
    {
      value: "Quick Serve Indian & Chinese",
      label: "Culinary",
      subLabel: "Specialization",
      icon: UtensilsCrossed
    },
    {
      value: "Standardized Quality",
      label: "Brand",
      subLabel: "Consistency",
      icon: Award
    }
  ];

  return (
    <div className="bg-white font-sans text-slate-900 antialiased selection:bg-red-50">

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

              <div className="max-h-[90vh] overflow-y-auto p-6 md:p-10">
                <div className="text-center mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-[#0F1B2C]">Partner With Us</h2>
                  <p className="text-gray-500 mt-2">Join the Tabla Express growth story.</p>
                </div>
                <Form />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-red-800 uppercase tracking-[0.2em] text-2xl mb-4 block">
              Why Tabla Express?
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight max-w-4xl mx-auto">
              Our track record and experience reflect <span className="text-red-800">our commitment</span> to quality, consistency and client satisfaction.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-0 border-y border-slate-300 py-16">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`flex flex-col items-center text-center px-6 group ${index !== stats.length - 1 ? "md:border-r border-slate-300" : ""
                  }`}
              >
                <div className="mb-6 p-4 rounded-full bg-red-50 text-red-800 group-hover:bg-red-800 group-hover:text-white transition-all duration-300">
                  <stat.icon size={28} strokeWidth={1.5} />
                </div>

                <span className="text-xl lg:text-2xl font-bold text-red-800 mb-3 leading-tight uppercase tracking-tight">
                  {stat.value}
                </span>

                <div className="flex flex-col">
                  <span className="text-slate-800 font-bold text-xs uppercase tracking-widest">
                    {stat.label}
                  </span>
                  <span className="text-slate-400 text-[11px] uppercase tracking-[0.15em] mt-1">
                    {stat.subLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-full md:w-1/2 h-full opacity-90 pointer-events-none z-0"
          style={{
            backgroundImage: "url('/express/15.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center right',
            maskImage: 'linear-gradient(to left, black, transparent)',
            WebkitMaskImage: 'linear-gradient(to left, black, transparent)'
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="max-w-xl">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Target Venues</h2>
              <p className="text-slate-600 text-lg font-light leading-relaxed">
                Strategic licensing opportunities in high-traffic environments across the nation.
              </p>
            </div>
            <div className="hidden md:block h-[1px] flex-1 bg-slate-200 mx-12 mb-4"></div>
            <div className="text-red-800 font-bold text-sm uppercase tracking-[0.2em] mb-3">
              Location Strategy
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {venues.map((venue, index) => (
              <div
                key={index}
                className="group flex items-center justify-between bg-white/80 backdrop-blur-sm px-6 py-5 border border-slate-200 rounded-sm hover:border-red-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default"
              >
                <span className="text-slate-800 text-[14px] group-hover:text-red-800 transition-colors uppercase tracking-tight">
                  {venue}
                </span>
                <ChevronRight size={16} className="text-slate-300 group-hover:text-red-800 group-hover:translate-x-1 transition-all" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SIMPLE FOOTER CTA --- */}
      <section className="py-10 bg-black px-6 text-center">
        <div className="max-w-3xl mx-auto border-t border-slate-100 pt-16">
          <h3 className="text-2xl text-white uppercase mb-4">Ready to Partner?</h3>
          <p className="text-white font-mono text-lg mb-8 leading-relaxed">
            Trusted by Industry Leaders, Built For Long-Lasting Results, And Designed To Deliver Reliable, Enduring Success.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-red-800 text-white px-10 py-4 rounded-md text-md cursor-pointer uppercase tracking-[0.2em] hover:bg-red-900 transition-colors shadow-lg shadow-red-900/10"
          >
            Contact Franchise Team
          </button>
        </div>
      </section>

    </div>
  );
};

export default TablaExpressFullLayout;