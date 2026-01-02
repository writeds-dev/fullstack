import React from 'react';
// Updated imports to include relevant icons
import { Soup, Building2, Timer, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const FreightProcessTimeline = () => {
  // Adjusted Path for 3 Items: Low (Left) -> High (Center) -> Low (Right)
  const pathData = "M0,200 C300,200 400,50 600,50 C800,50 900,200 1200,200";

  const features = [
    {
      id: "01",
      // Icon changed to represent food/cuisine
      icon: <Soup className="w-6 h-6" />,
      title: "Indian food is underrepresented in fast-casual",
      desc: "Quick setup and flexible placement across high-traffic locations.",
      positionClass: "left-[5%] md:left-[5%] lg:left-[10%] top-48 md:top-40 lg:top-52",
      align: "bottom"
    },
    {
      id: "02",
      // Icon changed to represent urban/city locations
      icon: <Building2 className="w-6 h-6" />,
      title: "Works perfectly for urban & student markets",
      desc: "Faster service equals higher daily order volume and throughput.",
      positionClass: "left-[50%] -translate-x-1/2 -top-4 md:-top-12 lg:-top-16",
      align: "top"
    },
    {
      id: "03",
      // Icon changed to represent speed/time
      icon: <Timer className="w-6 h-6" />,
      title: "Consumer demand favors speed quality",
      desc: "Strong appeal to Gen Z, Millennials & busy professionals.",
      positionClass: "right-[5%] md:right-[5%] lg:right-[10%] top-48 md:top-40 lg:top-52",
      align: "bottom"
    },
  ];

  return (
    <section className="relative bg-white py-24 px-4 md:px-8 overflow-hidden font-sans selection:bg-orange-100 selection:text-orange-900">

      {/* --- BACKGROUND ACCENTS --- */}
      <div className="absolute inset-0 z-0 opacity-[0.6]"
        style={{ backgroundImage: 'radial-gradient(#e2e8f0 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-orange-50/50 rounded-full blur-[100px] -z-10" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* --- HEADER --- */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-20 lg:mb-32 gap-10 border-b border-slate-100 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 text-white text-xs font-bold uppercase tracking-widest mb-6 shadow-lg shadow-slate-900/20">
              <span className="w-2 h-2 rounded-full bg-[#ff6b4a] animate-pulse"></span>
              
Why Choose Us
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight">
             THE
              <span className="text-red-800"> INDIAN EXPRESS MODEL</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-xs lg:pb-2 text-right lg:text-left"
          >
            <p className="text-slate-500 font-medium mb-4">
            Combining national brand power with the surgical efficiency of a modern QSR operation.
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-red-800 font-bold hover:text-red-800 transition-colors group">
              <span>Get a Quote</span>
              <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </div>
            </a>
          </motion.div>
        </div>

        {/* --- DESKTOP TIMELINE (Hidden on Mobile) --- */}
        <div className="relative h-[450px] lg:h-[550px] hidden md:block overflow-visible">

          {/* SVG TRACK */}
          <svg className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-visible" viewBox="0 0 1200 300" preserveAspectRatio="none">
            <defs>
              <linearGradient id="gradientTrackFreight" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#ff6b4a" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            {/* Shadow Path */}
            <path d={pathData} stroke="rgba(0,0,0,0.05)" strokeWidth="4" fill="none" transform="translate(0, 4)" />
            {/* Main Path */}
            <path d={pathData} stroke="url(#gradientTrackFreight)" strokeWidth="3" strokeDasharray="8 8" fill="none" />
          </svg>

          {/* MOVING PARTICLE */}
          <motion.div
            className="absolute top-0 left-0 z-20"
            style={{ offsetPath: `path('${pathData}')` }}
            initial={{ offsetDistance: "0%" }}
            animate={{ offsetDistance: "100%" }}
            transition={{ duration: 8, ease: "linear", repeat: Infinity }}
          >
            <div className="relative">
              {/* Optional: Put a small icon inside the moving particle */}
              <div className="absolute top-0 left-0 w-4 h-4 bg-orange-500/30 rounded-full animate-ping"></div>
              <div className="w-4 h-4 bg-[#ff6b4a] rounded-full border-2 border-white relative z-10 shadow-sm"></div>
            </div>
          </motion.div>


          {/* CARDS */}
          {features.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`absolute ${item.positionClass} w-72 lg:w-80 group perspective-1000 z-10`}
            >
              <div className="relative flex flex-col items-center text-center">

                {/* CONNECTOR DOT */}
                <div className={`
                  absolute left-1/2 -translate-x-1/2 
                  ${item.align === 'top' ? 'bottom-[-2.5rem]' : 'top-[-2.5rem]'}
                  w-3 h-3 bg-slate-200 rounded-full z-0 group-hover:bg-[#ff6b4a] transition-colors duration-300
                `}></div>

                {/* CONNECTOR LINE */}
                <div className={`
                  absolute left-1/2 -translate-x-1/2 w-px h-10 bg-slate-200
                  ${item.align === 'top' ? 'bottom-[-2.5rem]' : 'top-[-2.5rem]'}
                  group-hover:bg-[#ff6b4a]/30 transition-colors duration-300
                `}></div>

                {/* THE CARD */}
                <div className={`
                  relative bg-white rounded-2xl p-6 lg:p-8
                  shadow-[0_10px_30px_-10px_rgba(0,0,0,0.08)] 
                  border border-slate-100
                  group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-10px_rgba(255,107,74,0.15)] group-hover:border-orange-100
                  transition-all duration-300 ease-out w-full
                `}>
                  {/* Top Accent Line */}
                  <div className="absolute top-0 left-8 right-8 h-0.5 bg-[#ff6b4a] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

                  {/* Watermark Number */}
                  <span className="absolute right-4 -bottom-6 text-8xl font-black text-slate-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none select-none">
                    {item.id}
                  </span>

                  <div className="relative z-10 flex flex-col items-center">
                    <div className="mb-4 relative">
                      <div className="w-14 h-14 bg-orange-50 rounded-2xl rotate-3 group-hover:rotate-12 transition-transform duration-300 flex items-center justify-center text-[#ff6b4a]">
                        {item.icon}
                      </div>
                      {/* Checkmark Badge for Step 1 */}
                      {item.id === "01" && (
                        <div className="absolute -right-2 -bottom-2 bg-white rounded-full p-0.5 shadow-sm">
                          <CheckCircle2 className="w-5 h-5 text-green-500 fill-white" />
                        </div>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-2 leading-tight">
                      {item.title}
                    </h3>

                    <p className="text-sm text-slate-500 font-medium leading-relaxed group-hover:text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* --- MOBILE VIEW (Connected Journey) --- */}
        <div className="md:hidden relative mt-8 pl-4">
          {/* Main Vertical Line */}
          <div className="absolute left-8 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#ff6b4a] via-slate-200 to-slate-100"></div>

          <div className="space-y-12">
            {features.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-16"
              >
                {/* Timeline Node */}
                <div className="absolute left-6 top-0 w-4 h-4 -translate-x-[7px] bg-white border-4 border-[#ff6b4a] rounded-full z-10 shadow-sm"></div>

                <div className="bg-white p-6 rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-orange-50 rounded-lg text-[#ff6b4a]">
                      {item.icon}
                    </div>
                    <span className="text-4xl font-black text-slate-100 select-none">{item.id}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default FreightProcessTimeline;