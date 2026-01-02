"use client"
import React, { useState, useEffect } from 'react';
import { Home, X, ArrowRight, CheckCircle2 } from 'lucide-react';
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
  '/express/express3.jpg',
  '/express/e-2.jpg',
];

export default function FineDiningPage() {
  const [activeImage, setActiveImage] = useState(imageUrls[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Handle Scroll Lock
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isModalOpen]);

  // Smooth Scroll
  const scrollToModel = () => {
    const section = document.getElementById('model');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <div className="font-sans text-slate-900 bg-white selection:bg-red-100 selection:text-red-900">
        
        {/* --- HERO SECTION --- */}
        <section className="relative pt-14 pb-16 lg:pt-22 lg:pb-24 overflow-hidden border-b border-slate-100">
          
          {/* Subtle background accent (Skewed Gray Block) */}
          <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -z-10 skew-x-12 origin-top transform translate-x-32" />

          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* --- LEFT CONTENT (Your Original Text) --- */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 border border-red-100 text-red-800 text-xs font-bold uppercase tracking-widest mb-6 w-fit">
                    <Home className="w-3.5 h-3.5" />
                    <span>Tabla Express Franchise</span>
                  </div>

                  {/* H1 Headline */}
                  <h1 className="text-4xl md:text-4xl lg:text-4xl font-extrabold text-slate-900 leading-[1.1] mb-8 tracking-tight">
                    Meet Tabla <span className="text-red-700">Express</span> <br />
                    A Smart Fast-Casual Food Chain
                  </h1>

                  {/* Body Paragraphs */}
                  <div className="space-y-6 text-lg text-slate-600 mb-10 leading-relaxed">
                    <p>
                        Indian food is booming in the U.S., but the real opportunity is <strong><span className='text-red-700'>Express.</span></strong>
                    </p>
                    <p>
                        Tabla Express™ is our Quick Serve Express Restaurant designed for today’s fast-moving consumer and tomorrow’s high-growth locations.
                    </p>

                    {/* Highlighted Blocks (Styled Cleanly) */}
                    <div className="space-y-3">
                        <div className="border-l-4 border-red-700 pl-5 py-3 bg-red-50/60 rounded-r-lg">
                            <p className="text-slate-800 font-medium text-base">
                                Think bold Indo-Chinese flavors, fast service, smaller footprints, and lower operating complexity — without compromising quality.
                            </p>
                        </div>
                        <div className="border-l-4 border-red-700 pl-5 py-3 bg-red-50/60 rounded-r-lg">
                            <p className="text-slate-800 font-medium text-base">
                                Our top 20 menu items are always available and ready for quick-serve express.
                            </p>
                        </div>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={scrollToModel}
                      className="group inline-flex items-center justify-center gap-2 bg-red-800 hover:bg-red-900 text-white font-bold py-4 px-8 rounded-lg shadow-lg shadow-red-900/20 transition-all hover:-translate-y-1 uppercase tracking-widest text-sm"
                    >
                      <span>Explore Opportunity</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    
                    <button
                      onClick={() => setIsModalOpen(true)}
                      className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-900 font-bold py-4 px-8 rounded-lg border border-slate-200 shadow-sm transition-all hover:-translate-y-1 hover:border-slate-300 uppercase tracking-widest text-sm"
                    >
                      <span>Contact Us</span>
                    </button>
                  </div>
                </motion.div>
              </div>

              {/* --- RIGHT IMAGE GALLERY (Clean Design) --- */}
              <div className="lg:col-span-6 relative">
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="relative"
                >
                  {/* Main Image Card */}
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-slate-100 relative mb-6 border border-slate-100">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeImage}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${activeImage})` }}
                      >
                         {/* Subtle Overlay for better contrast if needed */}
                         <div className="absolute inset-0 bg-black/5"></div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Thumbnails Row */}
                  <div className="grid grid-cols-3 gap-4">
                    {imageUrls.map((url, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveImage(url)}
                        className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 shadow-sm ${
                          activeImage === url 
                            ? 'ring-2 ring-red-700 ring-offset-2 opacity-100 scale-[1.02]' 
                            : 'opacity-70 hover:opacity-100 hover:scale-[1.02]'
                        }`}
                      >
                        <img src={url} alt={`Slide ${index}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              </div>

            </div>
          </div>
        </section>

        {/* --- PAGE CONTENT STACK --- */}
        <div className="relative z-10 bg-white shadow-[0_-10px_40px_rgba(0,0,0,0.03)]">
          <DesignSection />
          <Beliefs />
          
          {/* Scroll Anchor */}
          <div id="model" className="scroll-mt-24"></div>

          <ChooseUs />
          <Testimonial />
          <FeaturesSection />
          <FAQHandbook />
          <Contact />
        </div>

        {/* --- MODAL POPUP (Laptop Optimized) --- */}
        <AnimatePresence>
          {isModalOpen && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6">
              
              {/* Backdrop */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsModalOpen(false)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              />

              {/* Modal Container */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl flex flex-col max-h-[85vh] overflow-hidden z-10"
              >
                {/* Header with Close Button */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white sticky top-0 z-20">
                  <h3 className="font-bold text-slate-800">Franchise Inquiry</h3>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="p-2 bg-slate-50 hover:bg-red-50 text-slate-500 hover:text-red-600 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                {/* Scrollable Form Content */}
                <div className="overflow-y-auto p-6 custom-scrollbar">
                   <div className="text-center mb-6">
                      <h2 className="text-2xl font-bold text-slate-900">Partner With Us</h2>
                      <p className="text-slate-500 text-sm mt-1">Fill out the details below to get started.</p>
                   </div>
                   <Form />
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </>
  );
}