import React from 'react';
import { CheckCircle2, Phone, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const TablaExpressUltimateFixed = () => {
  // Path for the curved line
  const pathData = "M0,250 C150,250 200,80 300,80 C400,80 500,250 600,250 C700,250 800,80 900,80 C1000,80 1100,250 1200,250";

  const features = [
    {
      id: "01",
      title: "Indian food is underrepresented in fast-casual",
      desc: "Quick setup and flexible placement across high-traffic locations.",
      // FIX: Adjusted md:left to tuck it in, and adjusted top positions for better vertical flow on tighter screens
      positionClass: "left-[2%] md:left-[4%] lg:left-[12%] top-48 md:top-44 lg:top-60",
      align: "bottom"
    },
    {
      id: "02",
      title: "Works perfectly for urban & student markets",
      desc: "Faster service equals higher daily order volume and throughput.",
      // FIX: Adjusted md:left to tuck it in closer to center
      positionClass: "left-[28%] md:left-[28%] lg:left-[37%] -top-4 md:-top-8 lg:-top-8",
      align: "top"
    },
    {
      id: "03",
      title: "Consumer demand favors speed quality",
      desc: "Strong appeal to Gen Z, Millennials & busy professionals.",
      // FIX: Adjusted md:left to move it slightly left to prevent overlap with #4
      positionClass: "left-[54%] md:left-[52%] lg:left-[62%] top-48 md:top-44 lg:top-60",
      align: "bottom"
    },
    {
      id: "04",
      title: "Familiar format, bold flavors",
      desc: "Strong alignment with delivery & takeout.",
      // FIX: Changed from right-[4%] to right-[8%] on MD to pull it away from the right edge edge
      positionClass: "right-[2%] md:right-[8%] lg:right-[2%] -top-4 md:-top-8 lg:-top-8",
      align: "top"
    },
  ];

  return (
    <section id='model' className="relative bg-gray-50 py-24 px-4 md:px-8 overflow-hidden font-sans">

      {/* --- BACKGROUND TEXTURE --- */}
      <div className="absolute inset-0 z-0 opacity-[0.4]"
        style={{ backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
      </div>

      {/* Decorative gradient blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-100/40 rounded-full blur-3xl -z-10 mix-blend-multiply filter pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-100/40 rounded-full blur-3xl -z-10 mix-blend-multiply filter pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* --- HEADER --- */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 sm:mb-24 lg:mb-36 gap-8 sm:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-red-800 text-xs font-bold uppercase tracking-widest mb-4 sm:mb-6">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
              Why Choose Us
            </div>
            <h2 className="text-2xl sm:text-5xl md:text-4xl lg:text-5xl font-black text-slate-900 leading-[0.95] tracking-tight">
              THE <span className="text-red-800">INDIAN </span>
              EXPRESS MODEL.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-md lg:pb-2"
          >
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
              Combining national brand power with the surgical efficiency of a modern QSR operation.
            </p>
            <a href="tel:+16896989212" className="group inline-flex items-center gap-2 sm:gap-3 text-slate-900 font-bold border-b-2 border-red-200 pb-1 hover:border-red-800 transition-colors text-sm sm:text-base">
              <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-red-800" />
              <span>+1 (689) 698-9212</span>
              <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-red-800 transform group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* --- TIMELINE ANIMATION (Desktop & Tablet) --- */}
        {/* Added overflow-x-clip to the container as a safety net */}
        <div className="relative h-[400px] sm:h-[500px] lg:h-[600px] hidden md:block overflow-x-clip lg:overflow-visible">

          {/* SVG TRACK */}
          <svg className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-visible" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="gradientTrack" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#e2e8f0" stopOpacity="1" />
                <stop offset="50%" stopColor="#cbd5e1" stopOpacity="1" />
                <stop offset="100%" stopColor="#e2e8f0" stopOpacity="1" />
              </linearGradient>
            </defs>
            <path
              d={pathData}
              stroke="url(#gradientTrack)"
              strokeWidth="2"
              strokeDasharray="10 10"
              fill="none"
              className="drop-shadow-sm"
            />
          </svg>

          {/* PULSING PARTICLE */}
          <motion.div
            className="absolute top-0 left-0 z-20"
            style={{ offsetPath: `path('${pathData}')` }}
            initial={{ offsetDistance: "0%" }}
            animate={{ offsetDistance: "100%" }}
            transition={{ duration: 10, ease: "linear", repeat: Infinity }}
          >
            {/* Main Ball */}
            <div className="w-4 h-4 bg-red-600 rounded-full shadow-[0_0_20px_rgba(220,38,38,0.6)] relative z-10 border-2 border-white"></div>
            {/* Ghost Trail effect */}
            <div className="absolute top-0 left-0 w-4 h-4 bg-red-500 rounded-full animate-ping opacity-40"></div>
          </motion.div>


          {/* CARDS */}
          {features.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              // FIX: Reduced md:w-64 to md:w-56 and lg:w-72 to lg:w-64 to save horizontal space
              className={`absolute ${item.positionClass} w-56 md:w-56 lg:w-64 xl:w-80 group perspective-1000`}
            >
              <div className="relative flex flex-col items-center text-center">

                {/* ANCHOR POINT */}
                <div className={`
                  absolute left-1/2 -translate-x-1/2 
                  ${item.align === 'top' ? 'bottom-[-3.5rem]' : 'top-[-3.5rem]'}
                  w-3 h-3 sm:w-4 sm:h-4 bg-white border-2 border-red-200 rounded-full z-10 
                  group-hover:border-red-600 group-hover:scale-150 transition-all duration-300
                `}>
                  <div className="absolute inset-0 rounded-full bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-ping"></div>
                </div>

                {/* CONNECTOR LINE */}
                <div className={`
                  absolute left-1/2 -translate-x-1/2 w-px h-10 sm:h-12 bg-gradient-to-b from-transparent via-red-200 to-transparent
                  ${item.align === 'top' ? 'bottom-[-3rem]' : 'top-[-3rem]'}
                `}></div>

                {/* GLASS CARD */}
                <div className={`
                  relative p-5 sm:p-6 lg:p-8 rounded-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)]
                  bg-white/80 backdrop-blur-md
                  hover:shadow-[0_20px_40px_rgba(220,38,38,0.1)] hover:-translate-y-2 hover:border-red-100
                  transition-all duration-500 ease-out z-30
                `}>
                  {/* OUTLINE NUMBER */}
                  <span className="
                     absolute -top-6 sm:-top-8 right-3 sm:right-4 text-6xl sm:text-7xl lg:text-8xl font-black text-transparent 
                     opacity-20 select-none pointer-events-none
                     group-hover:opacity-40 transition-opacity duration-500
                   "
                    style={{ WebkitTextStroke: '2px #b91c1c' }}>
                    {item.id}
                  </span>

                  <div className="relative z-10 text-left">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-red-50 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-red-600 group-hover:rotate-6 transition-all duration-300">
                      <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-red-700 group-hover:text-white transition-colors" />
                    </div>

                    <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900 mb-2 leading-tight group-hover:text-red-800 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed group-hover:text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* --- MOBILE VIEW (Elegant Vertical Timeline) --- */}
        <div className="md:hidden relative mt-8 sm:mt-12 pl-2 sm:pl-4">
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px bg-slate-200"></div>

          <div className="space-y-12 sm:space-y-16">
            {features.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative pl-10 sm:pl-12"
              >
                {/* Mobile Connector */}
                <div className="absolute left-[1rem] sm:left-[1.15rem] top-6 sm:top-8 w-6 sm:w-8 h-px bg-red-300"></div>
                <div className="absolute left-[0.75rem] sm:left-[0.9rem] top-[1.35rem] sm:top-[1.85rem] w-3 h-3 bg-red-600 rounded-full border-2 border-white shadow-md z-10"></div>

                <div className="bg-white p-5 sm:p-6 rounded-xl sm:rounded-2xl shadow-sm border border-slate-100">
                  <div className="flex justify-between items-start mb-3 sm:mb-4">
                    <span className="text-4xl sm:text-5xl font-black text-slate-100" style={{ WebkitTextStroke: '1px #cbd5e1' }}>{item.id}</span>
                    <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-red-700" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default TablaExpressUltimateFixed;