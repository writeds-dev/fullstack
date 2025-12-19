"use client"
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Home } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ChooseUs from '@/components/express/WhyChooseUs/ChooseUs';
import Beliefs from '@/components/express/TrueBeliefs/Beliefs';
import FAQHandbook from '@/components/express/faq';
import Contact from '@/components/finedining-franchise/CTA/page';
import Testimonial from '@/components/express/Testimonial/page';
import DesignSection from '@/components/express/Designed/page';
import FeaturesSection from '@/components/express/Features/Page';

const imageUrls = [
  '/express/12.png',
  '/express/13.png',
  '/express/14.png',
];

export default function FineDiningPage() {
  const [activeImage, setActiveImage] = useState(imageUrls[0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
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
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="font-sans text-[#0F1B2C] overflow-x-hidden bg-[#F4F7F8]"
      >
        {/* HERO SECTION */}
        <section className="relative w-full min-h-screen lg:h-[90vh] flex flex-col lg:flex-row overflow-hidden border-b border-gray-100">

          {/* Left Content Area */}
          <div className="flex-[1.3] flex flex-col justify-center px-6 md:px-12 lg:px-20 py-16 bg-white lg:bg-transparent z-10">
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.1 }}
            >
              <div className="flex items-center gap-2 text-red-800 font-bold mb-4">
                <Home className="w-5 h-5" />
                <span className="uppercase tracking-[0.2em] text-xs md:text-sm font-bold">Tabla Express Franchise</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0F1B2C] leading-[1.1] mb-6 tracking-tight">
                Meet Tabla Express — A Smart<br /> Fast-Casual Restaurant
              </h1>

              <div className="space-y-4 text-gray-600 text-base md:text-lg max-w-2xl mb-8 leading-relaxed">
                <p>
                  Indian food is booming in the U.S., but the real opportunity is in <strong>Indian Food Express.</strong>
                </p>
                <p>
                  Tabla Express™ is our Quick Serve Express Restaurant (QSR) model designed for today’s fast-moving consumer and tomorrow’s high-growth locations.
                </p>
                <p className="border-l-4 border-red-800 pl-4 py-2 bg-red-50/50 text-[#0F1B2C] font-medium">
                  Think bold Indo-Chinese flavors, fast service, smaller footprints, and lower operating complexity — without compromising quality.
                </p>
              </div>



              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-red-800 hover:bg-red-900 text-white font-bold py-4 px-8 rounded-sm shadow-xl transition-all uppercase text-sm tracking-widest cursor-pointer">
                  Explore Opportunity
                </button>
                <Link
                  href="/contact"
                  className="bg-white hover:bg-gray-50 text-[#0F1B2C] font-bold py-4 px-8 rounded-sm shadow-md transition-all uppercase text-sm tracking-widest border border-gray-100 flex items-center justify-center gap-2"
                >
                  Contact Us
                </Link>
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

        {/* --- 3. PAGE SECTIONS --- */}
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