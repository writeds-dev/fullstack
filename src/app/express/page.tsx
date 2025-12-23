"use client"
import React, { useState, useEffect } from 'react';
import { Home, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Component Imports
import ChooseUs from '@/components/express/WhyChooseUs/ChooseUs';
import Beliefs from '@/components/express/TrueBeliefs/Beliefs';
import FAQHandbook from '@/components/express/faq';
import Contact from '@/components/finedining-franchise/CTA/page';
import Testimonial from '@/components/express/Testimonial/page';
import DesignSection from '@/components/express/Designed/page';
import FeaturesSection from '@/components/express/Features/Page';

import Form from '@/shared/form';

const imageUrls = [
  '/express/e-1.jpg',
  '/express/e-2.jpg',
  '/express/e-3.jpg',
];

export default function FineDiningPage() {
  const [activeImage, setActiveImage] = useState(imageUrls[0]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isModalOpen]);

  return (
    <>
      {/* --- FORM MODAL POPUP --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-lg shadow-2xl overflow-hidden z-[160]"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 z-50 p-2 bg-red-900 cursor-pointer hover:bg-red-800 hover:text-white rounded-full transition-all group"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="max-h-[90vh] overflow-y-auto p-6 md:p-10">
                <Form />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- LOADING SCREEN --- */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0F1B2C] text-white"
          >
            <motion.div className="text-center flex flex-col items-center px-4">
              <motion.img
                src="/express/expresslogo.png"
                alt="Tabla Logo"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-32 md:w-48 mb-6 brightness-0 invert"
              />

              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-sm uppercase tracking-[0.5em] text-red-500 mb-2 font-bold"
              >
                Welcome to
              </motion.h2>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="text-3xl md:text-6xl font-black tracking-tighter"
              >
                Introducing <br />
                <span className="text-white">Tabla Express</span>
              </motion.h1>

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 1.2, duration: 1 }}
                className="h-[2px] bg-red-800 mt-6 max-w-xs w-full"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- MAIN PAGE CONTENT --- */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="font-sans text-[#0F1B2C] overflow-x-hidden bg-[#F4F7F8]"
      >
        {/* HERO SECTION */}
        <section className="relative w-full min-h-screen md:min-h-[600px] lg:h-[700px] flex flex-col lg:flex-row overflow-hidden border-b border-gray-100">

          {/* Left Content Area */}
          <div className="flex-[1.3] flex flex-col justify-center px-6 md:px-12 lg:px-20 py-20 sm:py-10 md:py-20 lg:py-30 bg-white lg:bg-transparent z-10  ">
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.1 }}
            >
              <div className="flex items-center gap-2 text-red-800 py-10 md:py-10 lg:py-10 font-bold ">
                <Home className="w-5 h-5" />
                <span className="uppercase tracking-[0.2em] text-xs md:text-sm font-bold ">Tabla Express Franchise</span>
              </div>

              <h1 className="text-4xl md:text-3xl lg:text-5xl font-extrabold text-[#0F1B2C] leading-[1.1] mb-6 tracking-tight">
                Meet Tabla Express — A Smart<br /> Fast-Casual Restaurant
              </h1>

              <div className="space-y-4 text-gray-600 text-base md:text-lg max-w-2xl mb-8 leading-relaxed">
                <p>
                  Indian food is booming in the U.S., but the real opportunity is  <strong> <span className='text-red-800'>Express.</span></strong>
                </p>
                <p>
                  Tabla Express™ is our Quick Serve Express Restaurant  designed for today’s fast-moving consumer and tomorrow’s high-growth locations.
                </p>
                <p className="border-l-4 border-red-800 pl-4 py-2 bg-red-50/50 text-[#0F1B2C] font-medium">
                  Think bold Indo-Chinese flavors, fast service, smaller footprints, and lower operating complexity — without compromising quality.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-red-800 hover:bg-red-900 text-white font-bold py-4 px-8 rounded-sm shadow-xl transition-all uppercase text-sm tracking-widest cursor-pointer"
                >
                  Explore Opportunity
                </button>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white hover:bg-gray-50 text-[#0F1B2C] font-bold py-4 px-8 rounded-sm shadow-md transition-all uppercase text-sm tracking-widest border border-gray-100 flex items-center justify-center gap-2 cursor-pointer"
                >
                  Contact Us
                </button>
              </div>
            </motion.div>
          </div>

          <div className="flex-1 relative min-h-[450px] md:min-h-[550px] lg:min-h-full">
            <motion.div
              key={activeImage}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${activeImage})` }}
            >
              <div className="absolute inset-0 bg-black/10"></div>
            </motion.div>

            {/* Thumbnails Overlay */}
            <div className="absolute bottom-6 md:bottom-10 left-0 right-0 flex gap-3 px-4 justify-center z-20">
              {imageUrls.map((url, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(url)}
                  className={`relative w-20 h-20 md:w-28 md:h-28 border-4 transition-all duration-300 overflow-hidden rounded-sm shadow-2xl ${activeImage === url ? 'border-red-800 scale-105' : 'border-white opacity-80 hover:opacity-100'
                    }`}
                >
                  <img src={url} alt={`Slide ${index}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* --- PAGE SECTIONS --- */}
        <div className="relative z-20 bg-white shadow-[0_-10px_40px_rgba(0,0,0,0.03)]">
          <DesignSection />
          <Beliefs />
          <ChooseUs />
          <Testimonial />
          <FAQHandbook />
          <FeaturesSection />
          <Contact />
        </div>
      </motion.div>
    </>
  );
}