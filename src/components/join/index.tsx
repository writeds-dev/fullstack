"use client";

import Image from "next/image";
import { useState } from "react";

interface Marker {
  id: number;
  top: string;
  left: string;
  label: string;
}

interface StateOverlay {
  id: number;
  top: string;
  left: string;
  width: string;
  height: string;
}

export default function Join() {
  const markers: Marker[] = [
    { id: 1, top: "65%", left: "45%", label: "Location 1: FORT WORTH" },
    { id: 2, top: "45%", left: "62%", label: "Location 2: Schaumberg" },
    { id: 5, top: "70%", left: "78%", label: "Location 5: WinterPark, Ovideo, LakeNona, Orlando Cafe" },
  ];

  const stateOverlays: StateOverlay[] = [
    { id: 1, top: "37%", left: "53%", width: "8%", height: "20%" }, 
    { id: 2, top: "75%", left: "63%", width: "15%", height: "18%" }, 
    { id: 3, top: "82%", left: "42%", width: "12%", height: "18%" }, 
    { id: 4, top: "30%", left: "80%", width: "8%", height: "15%" },  
    { id: 5, top: "15%", left: "91%", width: "6%", height: "12%" }, 
  ];

  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="join-us"
      className="bg-red-800 py-8"
      aria-label="Join Us and Growth Locations"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Map with Markers */}
        <div className="relative w-full max-w-full mx-auto">
          <Image
            width={600}
            height={300}
            src="/About/map.webp"
            alt="Restaurant locations map"
            className="w-full h-auto rounded-lg shadow-lg"
            priority
          />

          {/* Markers */}
          {markers.map(({ id, top, left, label }) => (
            <button
              key={id}
              className="absolute cursor-pointer focus:outline-none focus:ring-2 focus:ring-lime-500 focus:ring-offset-2 rounded-full"
              style={{ top, left, transform: "translate(-50%, -50%)" }}
              onMouseEnter={() => setHovered(id)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(id)}
              onBlur={() => setHovered(null)}
              aria-describedby={`tooltip-${id}`}
              aria-label={label}
              type="button"
            >
              <span className="w-5 h-5 bg-lime-500 rounded-full border-2 border-white shadow-lg inline-block" />

              {hovered === id && (
                <div
                  id={`tooltip-${id}`}
                  role="tooltip"
                  className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs sm:text-sm rounded px-3 py-1 whitespace-nowrap z-20 shadow-lg pointer-events-none select-none"
                >
                  {label}
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Info Section */}
        <div className="space-y-6 text-center md:text-left z-10 px-4 sm:px-0">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
            We&apos;re Growing Quickly
          </h2>
          <h3 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
            Ready to <span className="text-lime-500">Join Us?</span>
          </h3>
          <p className="text-lg sm:text-xl text-white font-normal max-w-lg mx-auto md:mx-0 leading-relaxed">
            Fabulous opportunities available! We are aggressively expanding into the USA.
          </p>

          <div className="mt-8">
            <a
              href="#apply-now"
              className="inline-block bg-lime-500 text-black px-8 py-3 rounded-lg text-lg font-semibold shadow-md hover:bg-lime-600 transition"
            >
              Get Started Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
