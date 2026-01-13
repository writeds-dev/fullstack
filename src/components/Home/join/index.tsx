"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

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
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADER */}
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
            {content.subtitle}
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900">
            {content.title}
          </h2>
        </div>

        {/* CONTAINER */}
        <div className="grid lg:grid-cols-3 rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm">
          {/* LEFT – LIST */}
          <div className="col-span-1 border-r border-gray-200 flex flex-col h-[500px]">
            <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
              <p className="text-md font-semibold text-gray-700">
                Locations ({content.markers.length})
              </p>
            </div>

            <div className="flex-1 overflow-y-auto">
              {content.markers.map((marker) => (
                <button
                  key={marker.id}
                  onMouseEnter={() => setActiveId(marker.id)}
                  onMouseLeave={() => setActiveId(null)}
                  className={`w-full px-6 py-4 flex items-center justify-between text-left border-b border-gray-100 transition duration-200
                    ${
                      activeId === marker.id
                        ? "bg-gray-100 text-gray-900"
                        : "text-gray-600 hover:bg-gray-50"
                    }
                  `}
                >
                  <div className="flex flex-col pr-4">
                    <span
                      className={`font-medium ${
                        activeId === marker.id
                          ? "text-gray-900"
                          : "text-gray-700"
                      }`}
                    >
                      {marker.label}
                    </span>

                    {/* Show storeList in sidebar */}
                    {marker.storeList && marker.storeList.length > 0 && (
                      <span className="text-sm text-gray-500 mt-1 leading-relaxed">
                        {marker.storeList.join(", ")}
                      </span>
                    )}
                  </div>

                  {activeId === marker.id && (
                    <ArrowRight className="w-4 h-4 text-gray-900 shrink-0" />
                  )}
                </button>
              ))}
            </div>

            <div className="p-6 border-t border-gray-100 bg-white z-10">
              <a
                href={content.ctaHref}
                className="block text-center py-3 rounded-lg bg-gray-900 text-white font-medium hover:bg-gray-800 transition shadow-md"
              >
                {content.ctaText}
              </a>
            </div>
          </div>

          {/* RIGHT – MAP (FIXED FOR PRODUCTION) */}
          <div className="col-span-2 relative h-[500px] bg-gray-100 overflow-hidden flex items-center justify-center p-4">
            <div 
              className="relative w-full max-w-full"
              style={{ 
                aspectRatio: `${content.mapImage.width} / ${content.mapImage.height}` 
              }}
            >
              <Image
                src={content.mapImage.src}
                alt={content.mapImage.alt}
                fill
                className="object-cover" 
                sizes="(max-width: 1024px) 100vw, 66vw"
              />

              {content.markers.map((marker) => (
                <div
                  key={marker.id}
                  style={{ top: marker.top, left: marker.left }}
                  className="absolute"
                >
                  <div
                    onMouseEnter={() => setActiveId(marker.id)}
                    onMouseLeave={() => setActiveId(null)}
                    className="relative -translate-x-1/2 -translate-y-1/2 cursor-pointer p-3 group"
                    style={{ zIndex: activeId === marker.id ? 50 : 10 }}
                  >
                    {/* --- POINTER DOT ANIMATION --- */}
                    <div className="relative flex items-center justify-center">
                      <span
                        className={`absolute inline-flex rounded-full opacity-40 transition-all
                        ${
                          activeId === marker.id
                            ? "animate-ping w-8 h-8 bg-gray-400 duration-1000"
                            : "w-6 h-6 bg-gray-300 group-hover:animate-ping duration-[2000ms]"
                        }
                      `}
                      ></span>

                      <div
                        className={`relative rounded-full border-2 border-white shadow-lg transition-all duration-300 ease-out z-10
                        ${
                          activeId === marker.id
                            ? "w-5 h-5 bg-gray-900 scale-110"
                            : "w-3.5 h-3.5 bg-gray-600 group-hover:bg-gray-800 group-hover:scale-105"
                        }
                      `}
                      />
                    </div>

                    {/* TOOLTIP */}
                    {activeId === marker.id && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 bg-white text-gray-900 p-3 rounded-lg shadow-xl border border-gray-100 min-w-[160px] z-50">
                        <div className="text-sm font-bold border-b border-gray-100 pb-1 mb-1 whitespace-nowrap">
                          {marker.label}
                        </div>

                        {marker.storeList && marker.storeList.length > 0 && (
                          <div className="flex flex-col gap-1">
                            {marker.storeList.map((store, i) => (
                              <span
                                key={i}
                                className="text-sm text-gray-500 whitespace-nowrap"
                              >
                                • {store}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Triangle Pointer */}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] border-4 border-transparent border-t-white" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}