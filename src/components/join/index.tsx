"use client";

import "./index.scss";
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
  // Green markers data (unchanged)
  const markers: Marker[] = [
    { id: 1, top: "65%", left: "45%", label: "Location 1: FORT WORTH" },
    { id: 2, top: "45%", left: "62%", label: "Location 2: Schaumberg" },
    { id: 5, top: "70%", left: "78%", label: "Location 5: WinterPark, Ovideo, LakeNona, Oranldo Cafe" },
  ];


  const stateOverlays: StateOverlay[] = [
    { id: 101, top: "37%", left: "53%", width: "8%", height: "20%" }, 
    { id: 102, top: "75%", left: "63%", width: "15%", height: "18%" }, 
    { id: 103, top: "82%", left: "42%", width: "12%", height: "18%" }, 
    { id: 104, top: "30%", left: "80%", width: "8%", height: "15%" },  
    { id: 105, top: "15%", left: "91%", width: "6%", height: "12%" }, 
  ];

  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div id="join-us" className="why-choose bg-red-800 relative py-8">
      <Image
        width={200}
        height={200}
        src="/shared/spoon.webp"
        className="orange-img orange-three"
        alt=""
      />
      <Image
        width={300}
        height={300}
        src="/shared/onion.webp"
        className="orange-img orange-four"
        alt=""
      />
      <Image
        width={100}
        height={100}
        src="/shared/green-leaf.webp"
        className="orange-img orange-two"
        alt=""
      />
      <div className="max-w-6xl mx-auto p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="relative w-full max-w-3xl mx-auto">
          <Image
            width={600}
            height={300}
            src="/About/map.png"
            alt="Restaurant map"
            className="w-full"
          />
          {stateOverlays.map(({ id, top, left, width, height }) =>
            hovered === id ? (
              <div
                key={id}
                className="absolute rounded-lg border-4 border-lime-500 shadow-lg pointer-events-none"
                style={{
                  top,
                  left,
                  width,
                  height,
                  transform: "translate(-50%, -50%)",
                  backgroundColor: "rgba(31, 21, 21, 0.15)",
                  transition: "all 0.3s ease",
                  zIndex: 15,
                }}
              />
            ) : null
          )}

          {markers.map(({ id, top, left, label }) => (
            <div
              key={id}
              className="absolute cursor-pointer"
              style={{ top, left, transform: "translate(-50%, -50%)" }}
              onMouseEnter={() => setHovered(id)}
              onMouseLeave={() => setHovered(null)}
              aria-label={label}
              role="button"
              tabIndex={0}
            >
              <div className="w-5 h-5 bg-lime-500 rounded-full border-2 border-white shadow-lg" />
              {hovered === id && (
                <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap z-20 shadow-lg pointer-events-none">
                  {label}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Section */}
        <div className="space-y-4 z-10">
          <h2 className="text-5xl font-bold text-white mt-3 mb-6">
            We&apos;re Growing Quickly
          </h2>
          <h2 className="text-5xl font-bold text-white mt-3 mb-6">
            Ready to <span className="text-lime-500">Join Us?</span>
          </h2>
          <h3 className="text-[24px] font-normal text-white">
            Fabulous opportunities available! We are aggressively expanding into USA.
          </h3>

          <div className="mt-8">
            <a
              href="#apply-now"
              className="bg-lime-500 text-white px-6 py-3 rounded-lg text-lg font-semibold shadow-md hover:bg-lime-600"
            >
              Get Started Today
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
