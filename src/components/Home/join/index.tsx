"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";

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
    <section className="bg-white py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* HEADER SECTION */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-orange-500"></span>
            <span className="text-sm font-bold uppercase tracking-widest text-orange-600">
              {content.subtitle}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight leading-tight">
            {content.title}
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-xl">
            {content.description || "Join our rapidly growing network. Explore our current and upcoming locations across the country."}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: LOCATIONS LIST */}
          <div className="lg:col-span-4 flex flex-col gap-6 order-2 lg:order-1">
            <div className="bg-gray-50 rounded-2xl p-2 border border-gray-100 shadow-inner">
              <div className="flex flex-col gap-2 h-[500px] overflow-y-auto custom-scrollbar pr-2">
                {content.markers.map((marker) => (
                  <button
                    key={marker.id}
                    onMouseEnter={() => setActiveId(marker.id)}
                    onMouseLeave={() => setActiveId(null)}
                    className={`group w-full p-4 rounded-xl text-left transition-all duration-300 border
                      ${
                        activeId === marker.id
                          ? "bg-white border-gray-200 shadow-lg scale-[1.02] z-10"
                          : "bg-transparent border-transparent hover:bg-gray-100/50 hover:border-gray-200"
                      }
                    `}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                           <MapPin className={`w-4 h-4 ${activeId === marker.id ? "text-orange-500" : "text-gray-400"}`} />
                           <span
                            className={`font-bold text-lg ${
                                activeId === marker.id ? "text-gray-900" : "text-gray-500"
                            }`}
                            >
                            {marker.label}
                            </span>
                        </div>
                       
                        {marker.storeList && marker.storeList.length > 0 && (
                          <p className={`mt-2 text-sm leading-relaxed transition-colors ${activeId === marker.id ? "text-gray-600" : "text-gray-400"}`}>
                            {marker.storeList.join(", ")}
                          </p>
                        )}
                      </div>
                      
                      <div className={`mt-1 transition-opacity duration-300 ${activeId === marker.id ? "opacity-100" : "opacity-0"}`}>
                        <ArrowRight className="w-5 h-5 text-gray-900" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* CTA BUTTON */}
            <a
              href={content.ctaHref}
              className="group flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-gray-900 text-white font-semibold shadow-xl shadow-gray-200 hover:bg-gray-800 hover:scale-[1.02] transition-all duration-300"
            >
              {content.ctaText}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* RIGHT COLUMN: MAP DISPLAY */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <div className="relative w-full rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 shadow-2xl">
              
              {/* --- PRODUCTION FIX WRAPPER --- */}
              {/* This wrapper forces the div to keep the exact aspect ratio of your map image */}
              <div 
                className="relative w-full"
                style={{ 
                    // This calc preserves the aspect ratio so markers never drift
                    aspectRatio: `${content.mapImage.width} / ${content.mapImage.height}` 
                }}
              >
                <Image
                  src={content.mapImage.src}
                  alt={content.mapImage.alt}
                  fill
                  priority
                  // 'contain' ensures the whole map is always visible within the box
                  className="object-contain" 
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />

                {/* MARKERS LAYER */}
                {content.markers.map((marker) => (
                  <div
                    key={marker.id}
                    // Inline styles for % positioning are crucial here
                    style={{ top: marker.top, left: marker.left }}
                    className="absolute z-10"
                  >
                    <div
                      onMouseEnter={() => setActiveId(marker.id)}
                      onMouseLeave={() => setActiveId(null)}
                      className="relative -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                      style={{ zIndex: activeId === marker.id ? 50 : 10 }}
                    >
                      {/* PULSING DOT */}
                      <div className="relative flex items-center justify-center w-12 h-12">
                        <span
                          className={`absolute inline-flex rounded-full transition-all duration-500
                          ${
                            activeId === marker.id
                              ? "opacity-30 animate-ping w-full h-full bg-orange-500"
                              : "opacity-0 w-1/2 h-1/2 bg-gray-400 group-hover:opacity-20"
                          }
                        `}
                        ></span>

                        <div
                          className={`relative rounded-full border-2 border-white shadow-md transition-all duration-300 ease-out
                          ${
                            activeId === marker.id
                              ? "w-6 h-6 bg-gray-900 scale-110"
                              : "w-4 h-4 bg-gray-500 group-hover:bg-gray-700 group-hover:scale-110"
                          }
                        `}
                        />
                      </div>

                      {/* TOOLTIP CARD */}
                      <div className={`
                        absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-[200px]
                        bg-white text-gray-900 p-4 rounded-xl shadow-2xl border border-gray-100
                        transition-all duration-300 origin-bottom
                        ${activeId === marker.id ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-2 pointer-events-none"}
                      `}>
                        <p className="text-sm font-bold border-b border-gray-100 pb-2 mb-2 text-center">
                          {marker.label}
                        </p>
                        
                        {marker.storeList && marker.storeList.length > 0 && (
                            <div className="space-y-1">
                                {marker.storeList.map((store, i) => (
                                    <div key={i} className="text-xs text-gray-500 font-medium flex items-center gap-1.5">
                                        <div className="w-1 h-1 rounded-full bg-orange-500"></div>
                                        {store}
                                    </div>
                                ))}
                            </div>
                        )}
                        
                        {/* Little Triangle at bottom */}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] w-4 h-4 bg-white transform rotate-45 border-r border-b border-gray-100 shadow-sm"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
             {/* Map Caption */}
             <p className="mt-4 text-center text-sm text-gray-400 font-medium">
                Interact with the map to see details
             </p>
          </div>

        </div>
      </div>
    </section>
  );
}