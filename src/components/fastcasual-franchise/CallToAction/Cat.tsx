"use client"; // Required for useState in Next.js App Router

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Play, Phone, ArrowRight, X } from 'lucide-react';

const CallToAction = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="bg-white">
      {/* Cinematic Video Section */}
      <section className="relative px-6 py-12 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="relative aspect-video w-full overflow-hidden rounded-3xl shadow-2xl bg-black">
            
            {!isPlaying ? (
              /* POSTER MODE */
              <div 
                className="relative w-full h-full cursor-pointer group"
                onClick={() => setIsPlaying(true)}
              >
                <Image 
                  src="/About/BANNER.png" 
                  alt="Franchise Video Preview" 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Video Interaction Layer */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center p-6">
                  <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/30 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#7D0C0C] group-hover:border-[#7D0C0C]">
                    <Play className="fill-current text-white w-8 h-8 translate-x-0.5" />
                  </div>
                  <h3 className="text-xs font-black uppercase tracking-[0.4em] mb-2 opacity-80">Click to Play</h3>
                  <p className="text-2xl md:text-4xl font-black uppercase tracking-tighter">The Tabla Story</p>
                </div>
              </div>
            ) : (
              /* ACTIVE VIDEO MODE */
              <div className="relative w-full h-full">
                <button 
                  onClick={() => setIsPlaying(false)}
                  className="absolute top-4 right-4 z-20 bg-black/50 hover:bg-[#7D0C0C] text-white p-2 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                <iframe
                  src="https://www.youtube.com/embed/V3cKLFpBamI?autoplay=1&rel=0&modestbranding=1"
                  className="absolute inset-0 w-full h-full" 
                  title="YouTube video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            )}

          </div>
        </div>
      </section>

      {/* Modern Content Grid */}
      <section className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-[2px] bg-[#7D0C0C]"></div>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#7D0C0C]">Partnership</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-gray-900 leading-[0.9] tracking-tighter uppercase">
                Own the <br /> 
                <span className="text-transparent" style={{ WebkitTextStroke: "1px #111" }}>Experience</span>
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed max-w-xl font-light">
                Join a global network of successful restaurateurs. With Tabla's proven model, 
                we provide the blueprint, the flavors, and the support.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <Link
                href="/contact"
                className="group relative px-8 py-5 bg-black text-white rounded-full text-xs font-bold uppercase tracking-widest overflow-hidden transition-all"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Become a Partner <ArrowRight className="w-4 h-4" />
                </span>
                <div className="absolute inset-0 bg-[#7D0C0C] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Link>

              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="h-12 w-12 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-gray-50 transition-colors">
                  <Phone className="w-4 h-4 text-gray-600" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Inquiries</p>
                  <p className="text-sm font-bold text-gray-900">+1 (689) 698-9212</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Creative Image Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/FastCasual/fastcasual-1.webp"
                alt="Franchise interior"
                fill
                className="object-cover"
              />
            </div>
            
            {/* Floating Secondary Image */}
            <div className="absolute -bottom-10 -left-10 w-2/3 aspect-square bg-white p-3 rounded-2xl shadow-2xl hidden md:block">
              <div className="relative w-full h-full rounded-xl overflow-hidden border border-gray-50">
                <Image
                  src="/FastCasual/fastcasual-11.webp"
                  alt="Food presentation"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default CallToAction;