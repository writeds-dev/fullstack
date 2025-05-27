'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRightCircle } from 'lucide-react';

const images = [
  '/About/Lakenona.jpg',
  '/About/orlando.jpg',
  '/About/oviedo.jpg',
  '/About/Winterpark.jpg',
];

const locations = ['Lake Nona', 'Orlando', 'Oviedo', 'WinterPark'];

export default function TablaFranchisePage() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="bg-white text-black overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0e0e0e] via-[#1a1a1a] to-[#111] text-white py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 overflow-hidden shadow-2xl">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1400&q=80"
            alt="Tabla Ambience"
            className="w-full h-full object-cover opacity-10"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-xl mx-auto md:mx-0 px-4 sm:px-0"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-5 sm:mb-6">
              Let’s Know <span className="text-[#7D0C0C]">Tabla </span>
            </h1>
            <p className="text-gray-300 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 leading-relaxed">
              Tabla Indian Restaurant isn’t just about food — it’s about bringing people together over the rich, vibrant flavors of India. What started in 2008 as a family-run restaurant in Orlando by Anshu and Nora Jain has grown into a beloved name across the U.S. Known for its flavorful Indian, Indo-Chinese, and Thai dishes, Tabla mixes tradition with creativity in every bite. From comforting curries to fusion street food, Tabla serves up something for everyone — now right here in Schaumburg.
            </p>
            <a
              href="#founders"
              className="inline-flex items-center gap-3 bg-[#7D0C0C] hover:bg-red-700 text-white px-4 py-2 sm:px-5 sm:py-3 rounded-full font-semibold transition-shadow shadow-lg text-sm sm:text-base"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
              Get Started
            </a>
          </motion.div>

          {/* Carousel - hidden on mobile */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="hidden md:flex flex-col items-center relative px-4"
            style={{ minWidth: 0 }} // prevent overflow from flex children
          >
            <div
              className="relative flex items-center justify-center
                w-48 h-44
                sm:w-64 sm:h-56
                md:w-[380px] md:h-[400px]
                lg:w-[440px] lg:h-[460px]
                overflow-visible mb-6"
            >
              {images.map((src, i) => {
                const diff = (i - index + images.length) % images.length;
                const isActive = diff === 0;
                const transformClass = {
                  0: 'z-30 scale-100',
                  1: 'translate-x-14 sm:translate-x-20 z-20 scale-90 opacity-60',
                  [images.length - 1]: '-translate-x-14 sm:-translate-x-20 z-20 scale-90 opacity-60',
                }[diff] || 'opacity-0 scale-90 z-10';

                const sizeClasses = isActive
                  ? 'w-36 h-52 sm:w-48 sm:h-64 md:w-[340px] md:h-[380px] lg:w-[420px] lg:h-[440px]'
                  : 'w-28 h-40 sm:w-36 sm:h-52 md:w-[260px] md:h-[280px] lg:w-[320px] lg:h-[340px]';

                return (
                  <motion.img
                    key={i}
                    src={src}
                    alt={`Slide ${i + 1}`}
                    className={`absolute rounded-2xl shadow-xl object-cover transition-transform duration-700 ease-in-out ${transformClass} ${sizeClasses}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isActive ? 1 : 0 }}
                    transition={{ duration: 0.7 }}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    style={{ userSelect: 'none' }}
                  />
                );
              })}
            </div>

            {/* Floating Location Text */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.h3
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="
                  absolute top-6 left-1/2 transform -translate-x-1/2
                  text-xl sm:text-2xl md:text-3xl
                  font-extrabold font-sans
                  text-[#7D0C0C]
                  bg-white
                  px-6 py-2 rounded-xl
                  pointer-events-none select-none
                  z-40
                  tracking-wide
                  whitespace-nowrap
                  shadow-md
                  border-2 border-[#7D0C0C]
                "
                style={{ maxWidth: '90vw' }}
              >
                {locations[index]}
              </motion.h3>
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section
        className="relative py-20 overflow-hidden bg-[#f9f6f2]"
      >
        {/* Background subtle pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-5 bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')]"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col md:flex-row items-center gap-12 md:gap-16">
          {/* Text Content */}
          <div className="flex-1 bg-white rounded-3xl shadow-lg p-10 sm:p-16 border border-[#f1d8c0] max-w-full min-w-0">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-6 border-l-8 border-[#7D0C0C] pl-6 text-[#7D0C0C]">
              Our Story
            </h2>

            <div className="text-gray-700 text-base sm:text-lg space-y-6 leading-relaxed">
              <p>
                We started Tabla in 2008 with a vision to bring authentic and good quality Indian food to our hometown, Orlando.
              </p>
              <p>
                What began as a local restaurant quickly became a community favorite. Later, we added a ballroom to allow guests a welcoming space to meet, celebrate, and create memories over delicious food.
              </p>
            </div>

            <blockquote className="mt-10 bg-[#ffe6d1] border-l-8 border-[#d35400] p-6 rounded-xl shadow-md italic text-[#b94800] text-lg sm:text-xl font-semibold relative">
              <svg
                className="absolute top-4 left-4 w-8 h-8 text-[#d35400] opacity-60"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M7.17 6A5.994 5.994 0 0 0 2 12c0 3.31 2.69 6 6 6v-2a4 4 0 0 1 0-8h1V6H7.17zm10 0A5.994 5.994 0 0 0 12 12c0 3.31 2.69 6 6 6v-2a4 4 0 0 1 0-8h1V6h-1.83z" />
              </svg>
              <p className="pl-10 relative z-10">
                “The passion and drive to take <span className="font-bold text-[#b94800]">Tabla</span> to the next step—closer to the dream of becoming a franchise and evolving as a company. What started as a way to serve a city is now a mission to serve the nation.”
              </p>
            </blockquote>
          </div>

          {/* Video Content */}
          <div className="flex-1 max-w-lg w-full relative rounded-3xl shadow-xl overflow-hidden border-4 border-[#d35400] hover:scale-[1.03] transition-transform duration-300 ease-in-out">
            <iframe
              title="Tabla Story Video"
              src="https://player.vimeo.com/video/951267091?h=a3aa651a1a&autoplay=1&muted=1"
              className="w-full aspect-video rounded-3xl"
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section
        id="founders"
        className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 py-16 sm:py-20 md:py-24 lg:py-28 space-y-12 bg-gray-50 text-gray-900"
      >
        {[{
          name: 'Anshu Jain',
          role: 'Founder & CEO',
          title: 'grow the Tabla franchise with bold vision',
          image: 'shared/AnshuJain.jpg',
          bio: `Anshu Jain has been learning, innovating, and leading for over 25 years. 
            As a co-founder of Stealth Management Group, Anshu owns and manages multiple hotels and businesses all over the country.
            Envisioning a nationwide presence for Tabla, Nora began working with franchise development companies and regulators in 2023 to register as a nationwide franchisor.`,
        }, {
          name: 'Nora Jain',
          role: 'Co-Founder & President',
          title: 'shape the future of Tabla’s identity',
          image: 'shared/NoraJain.jpg',
          bio: `Nora Jain is the Co-Founder and COO of Gourmet Chefs, LLC and Tabla Franchise LLC., 
            and the visionary behind the Tabla Restaurant Brand. With a master's degree in Structural Engineering 
            from Arizona State University, Nora combines her technical expertise with a deep passion for the culinary arts.`,
        }].map((founder, i) => (
          <div
            key={founder.name}
            className={`grid grid-cols-1 md:grid-cols-12 gap-8 items-center max-w-full min-w-0 ${
              i % 2 === 0 ? 'md:grid-flow-row-dense' : ''
            }`}
          >
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className={`relative col-span-5 rounded-3xl shadow-lg overflow-hidden group max-w-full min-w-0 ${
                i % 2 === 0 ? 'md:col-start-8' : 'md:col-start-1'
              }`}
            >
              <img
                src={founder.image}
                alt={founder.name}
                className="w-full h-full object-cover rounded-3xl transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute bottom-5 left-5 bg-white bg-opacity-90 backdrop-blur-sm rounded-3xl p-4 max-w-[80%] shadow-md">
                <h4 className="text-gray-900 font-extrabold text-lg truncate">{founder.name}</h4>
                <p className="text-red-700 font-semibold uppercase text-sm tracking-wide truncate">{founder.role}</p>
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className={`col-span-7 space-y-6 max-w-full min-w-0 ${
                i % 2 === 0 ? 'md:text-left' : 'md:text-right'
              }`}
            >
              <span className="inline-block bg-red-100 text-red-700 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wide">
                Founder Insight
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                I’m <span className="underline decoration-red-600">{founder.name}</span>, and I’m here to {founder.title}
              </h2>

              <blockquote className="relative bg-white border-l-8 border-red-600 rounded-xl p-6 shadow-lg italic text-gray-800 font-serif text-base sm:text-lg leading-relaxed before:absolute before:top-3 before:left-6 before:text-6xl before:text-red-100 before:opacity-30 before:select-none before:pointer-events-none before:content-['“']">
                {founder.bio}
              </blockquote>

              <button className="group mt-6 inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full text-base font-semibold shadow-lg transition-transform duration-300">
                Learn More
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </motion.div>
          </div>
        ))}
      </section>

      {/* Our Journey & Milestones */}
      <section className="w-full bg-white py-10 relative overflow-x-hidden">
        <div
          className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 relative z-10"
          style={{
            backgroundImage: "url('/About/geo.png')",
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center top',
            backgroundSize: 'contain',
            pointerEvents: 'none',
          }}
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-black mb-6">
            Our Journey & Milestones
          </h2>
          <p className="max-w-3xl mx-auto text-center text-gray-700 mb-10 text-lg sm:text-xl font-medium">
            Explore the story behind Tabla’s rise and commitment to authentic flavors.
          </p>
        </div>
        <div className="w-full max-w-screen overflow-hidden shadow-xl border-t border-b border-blue-200 relative z-10">
          <img
            src="/Investment/journey.png"
            alt="Company timeline"
            className="w-full h-auto object-contain"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </div>
      </section>

      {/* Our Vision Section */}
      <section className="bg-gradient-to-b from-[#fff9ec] via-[#fffdfa] to-white py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 px-6 sm:px-10 md:px-16 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative border-l-8 border-[#F4D58D] pl-8 sm:pl-10 md:pl-12 space-y-8 bg-white rounded-3xl shadow-2xl p-8 sm:p-10 md:p-12 max-w-full min-w-0"
          >
            <div className="absolute -top-6 sm:-top-7 left-8 bg-[#F4D58D] text-white w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 sm:w-7 sm:h-7 text-[#7f1d1d]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path d="M12 4v16m8-8H4" />
              </svg>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold font-serif text-gray-900">
              Our Vision
            </h2>
            <div className="h-1 w-20 sm:w-24 md:w-28 bg-gradient-to-r from-[#F4D58D] via-[#f0c254] to-[#cba02e] rounded-full" />
            <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed font-light max-w-3xl">
              To be the catalyst that propels the revolution of Indian food and provide a profitable enterprise for our franchises where they can maximize their ROI.
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
