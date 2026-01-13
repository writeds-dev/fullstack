"use client";

import Image from "next/image";
import Values from "../../../components/mission/Values/page";
import CalltoAction from "../../../components/mission/CTA/page";
import Awards from "../../../components/mission/awards/page";
import Link from "next/link";
import { MoveRight, Star, Target, ShieldCheck,ArrowRight } from "lucide-react";

export default function Mission() {
  const focusPoints = [
    {
      title: "Genuine and Fresh",
      desc: "Authentic Indian spices combined with real ingredients for an unmatched taste experience.",
      image: "/Mission/fresh.webp",
      number: "01"
    },
    {
      title: "Consistent Quality",
      desc: "Striking the balance between Striking taste and sustainable service quality—every time.",
      image: "/Mission/service.webp",
      number: "02"
    },
    {
      title: "Unbeatable Value",
      desc: "Generous portions and premium quality offered at just the right price point.",
      image: "/Mission/Paneer.webp",
      number: "03"
    },
    {
      title: "Memorable Ambiance",
      desc: "Creating lasting memories through a perfect blend of food, décor, and vibe.",
      image: "/Mission/memory.webp",
      number: "04"
    },
  ];

  return (
    <div className="bg-white font-sans overflow-x-hidden">
      
      {/* ✅ HERO SECTION: Clean & Bright */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6 bg-white text-gray-900 overflow-hidden">
        {/* Subtle Decorative Orb */}
        
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-8">
              <div className="inline-flex items-center space-x-3 bg-red-50 border border-red-100 px-4 py-2 rounded-full">
                <Target className="text-red-700" size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest text-red-900">Our Mission</span>
              </div>

              <h1 className="text-5xl lg:text-7xl md:text-5xl font-black leading-[0.9] tracking-tighter text-gray-900">
                Bring the <br />
                <span className="font-thin text-red-700 lowercase tracking-normal">Experience</span> <br />
                Home.
              </h1>

              <p className="text-xl text-gray-500 leading-relaxed max-w-lg font-light border-l-2 border-red-700 pl-6">
                Become part of a thriving fine dining legacy built on consistency, 
                reliable support, and flavors that tell a story.
              </p>

              <div className="pt-4">
                <Link href="/contact">
                  <button className="group relative bg-red-800 text-white px-10 py-5 rounded-2xl font-bold transition-all duration-300 hover:bg-gray-900 flex items-center gap-4 shadow-xl shadow-red-900/10">
                    Join the Legacy
                    <MoveRight className="group-hover:translate-x-2 transition-transform" />
                  </button>
                </Link>
              </div>
            </div>

            {/* Right Images: Layered Composition */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md aspect-[4/5]  overflow-hidden shadow-2xl z-10 border-[10px] border-gray-50">
                <Image 
                  src="/FineDine/Crousel/05.webp"
                  fill
                  alt="Tabla Ambiance"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-10 -left-10 w-2/3 aspect-square  overflow-hidden border-[10px] border-white shadow-2xl z-20 hidden md:block">
                <Image 
                  src="/FineDine/Crousel/orlando.jpeg" 
                  fill
                  alt="Orlando Exterior" 
                  className="object-cover" 
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ✅ AWARDS SECTION */}
      <div className="bg-white border-y border-gray-50">
        <Awards />
      </div>

      {/* ✅ FOCUS SECTION: Clean White Grid */}
      <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- Header --- */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-32">
          <div className="max-w-2xl">
            <h2 className="text-6xl md:text-6xl font-black text-gray-900 tracking-tighter uppercase leading-[0.85]">
              Our 
              <span className="font-thin text-red-800  tracking-normal"> Focus.</span>
            </h2>
          </div>
          <div className="pb-2">
            <p className="text-gray-500 text-lg font-light max-w-xs border-l-2 border-red-700 pl-6">
              Core priorities that shape every guest’s experience with passion and precision.
            </p>
          </div>
        </div>

        {/* --- Alternating Content --- */}
        <div className="space-y-32 md:space-y-48">
          {focusPoints.map((point, idx) => (
            <div 
              key={idx} 
              className={`flex flex-col gap-12 lg:gap-24 items-center ${
                idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Image Side */}
              <div className="w-full md:w-1/2 group">
                <div className="relative aspect-[4/5] md:aspect-[16/10] overflow-hidden rounded-[2rem] shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]">
                  <Image 
                    src={point.image} 
                    fill 
                    alt={point.title} 
                    className="object-cover transition-transform duration-1000 group-hover:scale-110" 
                  />
                  {/* Floating Icon */}
                  <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl">
                    <Star size={20} className="text-red-700 fill-red-700" />
                  </div>
                </div>
              </div>

              {/* Text Side */}
              <div className="w-full md:w-1/2 space-y-6">
                <div className="flex items-center gap-4">
                  <span className="text-6xl font-black text-gray-700 group-hover:text-red-50 transition-colors">
                    {point.number}
                  </span>
                  <div className="h-[2px] w-12 bg-red-700"></div>
                </div>
                
                <h3 className="text-4xl md:text-3xl font-black text-gray-900 tracking-tight uppercase leading-none">
                  {point.title}
                </h3>
                
                <p className="text-gray-500 text-lg leading-relaxed font-light">
                  {point.desc}
                </p>
                </div>
            </div>
          ))}
        </div>
      </div>

      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 opacity-[0.02] pointer-events-none -z-10">
        <ShieldCheck size={800} strokeWidth={0.5} />
      </div>
    </section>
    
    

      {/* ✅ VALUES & CTA COMPONENTS */}
      <div className="bg-white">
        <Values />
      </div>
      
      <div className="mt-10 mb-20">
        <CalltoAction />
      </div>

    </div>
  );
}