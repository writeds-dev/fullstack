"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";

export interface Marker {
  id: number;
  top: string;
  left: string;
  label: string;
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

export default function Join({ content }: JoinProps) {
  const [hovered, setHovered] = useState<number | null>(null);

  // Split subtitle for styling
  const subtitleWords = content.subtitle.split(" ");
  const mainSubtitle = subtitleWords.slice(0, -1).join(" ");
  const highlightWord = subtitleWords.slice(-1);

  return (
    <section
      id="join-us"
      className="relative bg-white py-24 overflow-hidden"
      aria-label="Join Us and Growth Locations"
    >
      {/* Decorative Background Blob (Subtle) */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-red-100/50 rounded-full blur-3xl opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center relative z-10">

        {/* TEXT SECTION */}
        <div className="lg:col-span-5 space-y-8 order-2 lg:order-1 text-center lg:text-left">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-bold uppercase tracking-wider mb-2">
              <MapPin className="w-3 h-3" />
              Global Presence
            </div>

            <h2 className="text-4xl lg:text-3xl font-extrabold tracking-tight text-stone-900 leading-[1.1]">
              {content.title}
            </h2>

            <h3 className="text-2xl lg:text-3xl font-medium text-stone-600">
              {mainSubtitle}{" "}
              <span className="relative inline-block text-red-700 font-bold">
                {highlightWord}
                {/* Underline decoration */}
                <svg className="absolute w-full h-2 bottom-0 left-0 translate-y-1 text-red-300 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
              </span>
            </h3>
          </div>

          <p className="text-lg text-stone-600 leading-relaxed font-light">
            {content.description}
          </p>

          <div className="pt-2">
            <a
              href={content.ctaHref}
              className="group inline-flex items-center gap-3 bg-red-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-xl shadow-red-900/10 hover:bg-red-800 hover:shadow-2xl hover:shadow-red-900/20 transition-all duration-300 transform hover:-translate-y-1"
            >
              {content.ctaText}
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* MAP SECTION (Right Side) - FIXED CROPPING */}
        <div className="lg:col-span-7 order-1 lg:order-2 relative z-20">
          {/* Main Container defining aspect ratio */}
          <div className="relative w-full aspect-[4/3]">

            {/* --- LAYER 1: The Image (Clipped and Framed) --- */}
            {/* This layer has overflow-hidden to round the image corners */}
            <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-stone-300/50 bg-black ring-8 ring-white z-0">
              <Image
                width={content.mapImage.width}
                height={content.mapImage.height}
                src={content.mapImage.src}
                alt={content.mapImage.alt}
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                priority
              />
            </div>

            {/* --- LAYER 2: The Markers (Unclipped) --- */}
            {/* This layer sits on top (z-20) and allows overflows.
                pointer-events-none on wrapper ensures clicks pass through where there are no markers. */}
            <div className="absolute inset-0 z-20 pointer-events-none font-sans">
              {content.markers.map(({ id, top, left, label }) => (
                <div
                  key={id}
                  // pointer-events-auto re-enables interaction for the marker itself
                  className="absolute pointer-events-auto"
                  style={{ top, left, transform: "translate(-50%, -50%)" }}
                >
                  <button
                    className="relative group focus:outline-none block"
                    onMouseEnter={() => setHovered(id)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(id)}
                    onBlur={() => setHovered(null)}
                    aria-describedby={`tooltip-${id}`}
                    aria-label={label}
                  >
                    {/* Ripple Effect */}
                    <span className="absolute -inset-2 rounded-full bg-red-500/20 animate-ping" />
                    <span className="absolute -inset-4 rounded-full bg-red-500/10 animate-pulse duration-1000" />

                    {/* The Dot */}
                    <div className="relative w-4 h-4 bg-red-600 rounded-full border-[3px] border-white shadow-lg transition-transform duration-300 group-hover:scale-125" />

                    {/* Modern Tooltip (White) - Now can overflow! */}
                    <div
                      id={`tooltip-${id}`}
                      className={`
                        absolute bottom-full left-1/2 -translate-x-1/2 mb-5 px-4 py-2
                        bg-white text-stone-900 text-sm font-bold tracking-wide
                        rounded-xl shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)]
                        border border-stone-100 whitespace-nowrap
                        transition-all duration-300 origin-bottom z-30
                        ${hovered === id ? "opacity-100 scale-100 translate-y-0 visible" : "opacity-0 scale-95 translate-y-2 invisible pointer-events-none"}
                      `}
                    >
                      {label}
                      {/* Tooltip Arrow */}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-2 w-4 h-4 bg-white border-b border-r border-stone-100 rotate-45 transform rounded-sm" />
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}