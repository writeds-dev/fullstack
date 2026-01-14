"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, MapPin, ChevronRight } from "lucide-react";

export interface Marker {
  id: number;
  top: string;
  left: string;
  label: string;
  storeList?: string[];
}

export interface JoinContent {
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  mapImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  markers: Marker[];
}

interface JoinProps {
  content: JoinContent;
}

export default function JoinClean({ content }: JoinProps) {
  const [activeId, setActiveId] = useState<number | null>(null);

  return (
    <section className="bg-stone-50 py-24 overflow-visible">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 border-b border-stone-200 pb-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold tracking-wider uppercase mb-4">
              {content.subtitle}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 tracking-tight">
              {content.title}
            </h2>
            <p className="mt-4 text-lg text-stone-500 max-w-xl leading-relaxed">
              {content.description || "Join our rapidly growing network."}
            </p>
          </div>
          
          <div className="hidden md:block">
            <a
              href={content.ctaHref}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-stone-900 text-white font-semibold shadow-lg hover:bg-orange-600 hover:shadow-orange-200 transition-all duration-300"
            >
              {content.ctaText}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          
          {/* --- LEFT COLUMN: FULL LIST (NO SCROLL) --- */}
          <div className="lg:col-span-4 flex flex-col order-2 lg:order-1">
            <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
              <div className="p-4 bg-stone-50 border-b border-stone-100 flex justify-between items-center">
                <span className="text-xs font-bold text-stone-400 uppercase tracking-widest">Available Locations</span>
                <span className="text-xs font-bold text-stone-900">{content.markers.length} Active</span>
              </div>
              
              <div className="flex flex-col">
                {content.markers.map((marker) => {
                   const isActive = activeId === marker.id;
                   return (
                    <button
                      key={marker.id}
                      onMouseEnter={() => setActiveId(marker.id)}
                      onMouseLeave={() => setActiveId(null)}
                      className={`w-full text-left p-5 border-b border-stone-50 last:border-0 transition-all duration-200
                        ${isActive ? "bg-orange-50/50" : "bg-white hover:bg-stone-50"}
                      `}
                    >
                      <div className="flex items-center justify-between group">
                        <div className="flex items-start gap-4">
                          <div className={`mt-1 w-2 h-2 rounded-full transition-colors ${isActive ? 'bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]' : 'bg-stone-300'}`} />
                          <div>
                            <h3 className={`font-bold text-lg transition-colors ${isActive ? 'text-stone-900' : 'text-stone-600'}`}>
                              {marker.label}
                            </h3>
                            {marker.storeList && (
                              <p className="text-sm text-stone-400 mt-1">
                                {marker.storeList.join(", ")}
                              </p>
                            )}
                          </div>
                        </div>
                        <ChevronRight className={`w-5 h-5 text-stone-300 transition-transform duration-300 ${isActive ? 'translate-x-1 text-orange-500' : ''}`} />
                      </div>
                    </button>
                   );
                })}
              </div>
            </div>

            {/* Mobile CTA */}
            <div className="mt-8 md:hidden">
              <a
                href={content.ctaHref}
                className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-stone-900 text-white font-semibold shadow-xl"
              >
                {content.ctaText}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* --- RIGHT COLUMN: STICKY MAP --- */}
          <div className="lg:col-span-8 order-1 lg:order-2 lg:sticky lg:top-24">
            
            <div 
              className="relative w-full rounded-3xl overflow-hidden bg-gray-300 shadow-2xl shadow-stone-200/50 border border-stone-100"
              style={{ aspectRatio: `${content.mapImage.width} / ${content.mapImage.height}` }}
            >
              
              <Image
                src={content.mapImage.src}
                alt={content.mapImage.alt}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
              />

              {/* MARKERS OVERLAY */}
              <div className="absolute inset-0 w-full h-full pointer-events-none">
                {content.markers.map((marker) => {
                  const isActive = activeId === marker.id;
                  return (
                    <div
                      key={marker.id}
                      className="absolute pointer-events-auto"
                      style={{ 
                        top: marker.top, 
                        left: marker.left,
                        zIndex: isActive ? 50 : 10 
                      }}
                    >
                      <div
                        onMouseEnter={() => setActiveId(marker.id)}
                        onMouseLeave={() => setActiveId(null)}
                        className="relative -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                      >
                        
                        {/* PIN ICON */}
                        <div className={`relative transition-transform duration-300 ${isActive ? 'scale-125 -translate-y-2' : 'scale-100'}`}>
                           <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-black/20 blur-[2px] rounded-full"></div>
                           <MapPin 
                              className={`w-8 h-8 drop-shadow-md transition-colors duration-300 fill-current
                                ${isActive ? 'text-orange-600' : 'text-stone-700 hover:text-stone-900'}
                              `} 
                           />
                           <div className="absolute top-[9px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white rounded-full shadow-inner"></div>
                        </div>

                        {/* TOOLTIP (Now shows Full Store List) */}
                        <div className={`
                          absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-max max-w-[240px]
                          bg-stone-900 text-white p-4 rounded-xl shadow-xl
                          transition-all duration-300 origin-bottom
                          ${isActive ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-2 pointer-events-none"}
                        `}>
                          <p className="font-bold text-base mb-2 text-center border-b border-stone-700 pb-2">
                            {marker.label}
                          </p>
                          
                          {/* UPDATED: Displays the list of locations inside the card */}
                          {marker.storeList && marker.storeList.length > 0 && (
                             <div className="space-y-1.5">
                                {marker.storeList.map((store, i) => (
                                   <div key={i} className="flex items-center gap-2 text-xs text-stone-300">
                                      <div className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0"></div>
                                      <span>{store}</span>
                                   </div>
                                ))}
                             </div>
                          )}
                          
                          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-3 h-3 bg-stone-900 transform rotate-45"></div>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            </div> 
          </div>
          
        </div>
      </div>
    </section>
  );
}