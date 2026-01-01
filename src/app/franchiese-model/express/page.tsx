"use client"
import React, { useState, useEffect } from 'react';
import { Home, X } from 'lucide-react';
import { motion } from 'framer-motion';

import ChooseUs from '@/components/express/WhyChooseUs/ChooseUs';
import Beliefs from '@/components/express/TrueBeliefs/Beliefs';
import FAQHandbook from '@/components/express/faq';
import Contact from '@/components/finedining-franchise/CTA/page';
import Testimonial from '@/components/express/Testimonial/page';
import DesignSection from '@/components/express/Designed/page';
import FeaturesSection from '@/components/express/Features/Page';
// import TablaExpressSection from '@/components/express/Model/page';

import Form from '@/shared/form';

const imageUrls = [
  '/express/e-1.jpg',
  '/express/express3.jpg',
  '/express/e-2.jpg',
];

export default function FineDiningPage() {
  const [activeImage, setActiveImage] = useState(imageUrls[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isModalOpen]);

  // Function to handle smooth scroll to ID
  const scrollToModel = () => {
    const section = document.getElementById('model');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <div className="font-sans text-[#0F1B2C] overflow-x-hidden bg-[#F4F7F8]">
        
        {/* HERO SECTION */}
        <section className="relative w-full min-h-screen md:min-h-[600px] lg:h-[700px] flex flex-col lg:flex-row overflow-hidden border-b border-gray-100">

          {/* Left Content Area */}
          <div className="flex-[1.3] flex flex-col justify-center px-6 md:px-12 lg:px-20 py-20 sm:py-10 md:py-20 lg:py-30 bg-white lg:bg-transparent z-10">
            <div>
              <div className="flex items-center gap-2 text-red-800 py-10 md:py-10 lg:py-10 font-bold ">
                <Home className="w-5 h-5" />
                <span className="uppercase tracking-[0.2em] text-xs md:text-sm font-bold ">Tabla <span className='text-red-800'>Express</span> Franchise</span>
              </div>

              <h1 className="text-4xl md:text-3xl lg:text-5xl font-extrabold text-[#0F1B2C] leading-[1.1] mb-6 tracking-tight">
                Meet Tabla <span className='text-red-800'> Express</span> — A Smart<br /> Fast-Casual Food Chain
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
                <p className="border-l-4 border-red-800 pl-4 py-2 bg-red-50/50 text-[#0F1B2C] font-medium">
                  Our top 20 menu items are always available and ready for quick-serve express.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                {/* Updated Button: Scrolls to #model */}
                <button
                  onClick={scrollToModel}
                  className="bg-red-800 hover:bg-red-900 text-white font-bold py-4 px-8 rounded-sm shadow-xl transition-all uppercase text-sm tracking-widest cursor-pointer"
                >
                  Explore Opportunity
                </button>
                
                {/* Contact Us still opens the Modal (Popup) */}
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white hover:bg-gray-50 text-[#0F1B2C] font-bold py-4 px-8 rounded-sm shadow-md transition-all uppercase text-sm tracking-widest border border-gray-100 flex items-center justify-center gap-2 cursor-pointer"
                >
                  Contact Us
                </button>
              </div>
            </div>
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
        
          <div id="model" className="scroll-mt-20">
            
          </div>

          <ChooseUs />
          <Testimonial />
          <FAQHandbook />
          <FeaturesSection />
          <Contact />
        </div>
        {isModalOpen && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="relative w-full max-w-2xl bg-white rounded-lg shadow-2xl overflow-y-auto max-h-[90vh]">
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-600 hover:text-red-800 transition-colors z-50 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="p-2 md:p-6">
                 <Form />
              </div>
            </div>
          </div>
        )}

      </div>
    </>
  );
}