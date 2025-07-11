"use client";

import Image from "next/image";
import { useState } from "react";

interface Marker {
  id: number;
  top: string;
  left: string;
  label: string;
}

export default function Join() {
  const markers: Marker[] = [
    { id: 1, top: "65%", left: "45%", label: "FORT WORTH" },
    { id: 2, top: "45%", left: "62%", label: "Schaumburg" },
    { id: 3, top: "70%", left: "78%", label: "WinterPark, Ovideo, LakeNona, Orlando Cafe" },
    { id: 4, top: "45%", left: "82%",  label: "Coming Soon:Claremont ,FL" },
    { id: 5, top: "35%", left: "90%",  label: "Coming Soon:Richmond ,FL" },
    
  ];
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="join-us"
      className="bg-red-800 py-12"
      aria-label="Join Us and Growth Locations"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Map with Markers */}
        <div className="relative w-full max-w-full mx-auto img-order">
          <Image
            width={600}
            height={200}
            src="/About/map.png"
            alt="Fine Dining Franchise"
            className="w-full h-auto rounded-lg"
            priority
          />
          {markers.map(({ id, top, left, label }) => (
            <button
              key={id}
              className="absolute cursor-pointer focus:outline-none focus:ring-2 focus:ring-lime-500 focus:ring-offset-2 rounded-full transition-all duration-300 ease-in-out"
              style={{ top, left, transform: "translate(-50%, -50%)" }}
              onMouseEnter={() => setHovered(id)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(id)}
              onBlur={() => setHovered(null)}
              aria-describedby={`tooltip-${id}`}
              aria-label={label}
              type="button"
            >
              <span className="w-5 h-5 bg-lime-500 rounded-full border-2 border-white shadow-lg inline-block transform transition-transform duration-300 group-hover:scale-125" />
              {hovered === id && (
                <div
                  id={`tooltip-${id}`}
                  role="tooltip"
                  className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs sm:text-sm rounded px-3 py-1 whitespace-nowrap z-20 shadow-lg pointer-events-none select-none transition-opacity duration-200 opacity-100"
                >
                  {label}
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Info Section */}
        <div className="space-y-6 text-center md:text-left z-10 px-4 sm:px-0 content-order">
          <h2 className="text-4xl xl:text-5xl font-extrabold text-white leading-tight">
            We&apos;re Growing Quickly
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Ready to <span className="text-lime-500">Join Us?</span>
          </h3>
          <p className="text-lg sm:text-xl text-white font-normal mx-auto md:mx-0 leading-relaxed">
            Fabulous opportunities available! We are aggressively expanding into the USA.
          </p>

          <div className="mt-8">
            <a
              href="#home-form"
              className="inline-block bg-green-900 text-white px-8 py-3 rounded-lg text-lg font-semibold shadow-md hover:bg-green-900 transition"
            >
              Get Started Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
