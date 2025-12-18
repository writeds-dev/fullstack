"use client"
import React, { useState, useEffect } from 'react';
import { Zap, Globe, Clock,  ArrowRight } from 'lucide-react';

const ExpressModelEditorial = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    { 
      icon: Zap, 
      title: "Fast Casual Format", 
      tag: "Efficiency",
      desc: "A streamlined express restaurant format designed for modern consumer behavior and rapid service.",
      image: "/express/9.png"
    },
    { 
      icon: Clock, 
      title: "Quick Serve Indo-Chinese", 
      tag: "Speed",
      desc: "Authentic, high-demand flavors ready in minutes without compromising quality or taste.",
      image: "/express/11.png"
    },
    { 
      icon: Globe, 
      title: "Strategic Locations", 
      tag: "Reach",
      desc: "Ideal for Indian Food Court Express locations in premium malls, airports, and corporate hubs.",
      image: "/express/10.png"
    }
  ];

  return (
    <div className="bg-[#FCFCFC] text-slate-900 font-sans selection:bg-red-50">
      
      {/* --- ELEGANT HERO SECTION --- */}
      <section className="relative pt-24 pb-16 px-6 max-w-6xl mx-auto text-center">
        <div className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          
          <h1 className="text-5xl md:text-4xl lg:text-5xl font-light tracking-tight leading-[0.85] mb-8">
            Tabla <span className="font-semibold not-italic text-red-900 uppercase">Express</span>
          </h1>
          
          <div className="max-w-2xl mx-auto space-y-8">
            <p className="text-lg text-slate-500 font-light leading-relaxed">
              Redefining the pace of premium Indian cuisine. A high-velocity operation built for the modern urban landscape.
            </p>
            <div className="flex justify-center gap-4">
              <button className="group flex items-center gap-3 bg-red-900 text-white px-8 py-4 rounded-full font-bold hover:bg-black transition-all duration-500 shadow-xl shadow-red-900/10">
                BECOME A PARTNER <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- AESTHETIC FEATURE GRID --- */}
      <section className="py-5 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, i) => (
            <div key={i} className="group space-y-6">
              {/* Artistic Image Container */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-slate-100 shadow-sm transition-all duration-700 group-hover:shadow-2xl group-hover:-translate-y-2">
                <img 
                  src={feature.image} 
                  alt={feature.title} 
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" 
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full shadow-sm">
                  <span className="text-[10px] font-black uppercase tracking-widest text-red-900">{feature.tag}</span>
                </div>
              </div>

              {/* Minimalist Text */}
              <div className="space-y-3 px-2">
                <div className="flex items-center gap-3 text-red-900/40">
                  <feature.icon size={20} strokeWidth={1.5} />
                  <div className="h-[1px] flex-1 bg-slate-100" />
                  <span className="text-[10px] font-mono">0{i+1}</span>
                </div>
                <h3 className="text-2xl font-black tracking-tighter text-slate-900 uppercase">
                  {feature.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed font-light">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- CLEAN STATS STRIP --- */}
      <section className="max-w-6xl mx-auto px-6 mt-10">
        <div className="bg-white border border-slate-100 rounded-[3rem] p-10 md:p-16 shadow-sm flex flex-col md:flex-row justify-between items-center gap-12">
          {[
            { label: "Lower Investment", val: "40%", sub: "Efficiency" },
            { label: "Setup Timeline", val: "90 Days", sub: "Speed" },
            { label: "Daily Volume", val: "500+", sub: "Orders" },
            { label: "Market Status", val: "Top Tier", sub: "ROI" }
          ].map((stat, idx) => (
            <div key={idx} className="text-center md:text-left">
              <p className="text-[10px] font-black text-red-800 uppercase tracking-widest mb-1">{stat.label}</p>
              <h4 className="text-4xl font-black tracking-tighter text-slate-900">{stat.val}</h4>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-1 h-1 rounded-full bg-slate-300" />
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{stat.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default ExpressModelEditorial;