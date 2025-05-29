"use client";

import React from "react";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="bg-black py-16 xl:min-h-[900px] font-serif">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 text-white tracking-tight max-w-4xl mx-auto">
            Fine Dining <span className="text-[#9E0B0F]">Franchise</span>
          </h2>

          <p className="text-white text-lg md:text-xl max-w-xl mx-auto text-center font-light tracking-wide leading-relaxed">
            Leading Indian Restaurant & Catering Brand Since 2008
          </p>
        </div>

        {/* Main Content */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* Left Big Image */}
          <div className="flex-shrink-0 rounded-xl overflow-hidden md:w-[360px] w-full relative" style={{ aspectRatio: "1 / 1" }}>
            <Image
              src="/FineDine/Crousel/03.webp"
              alt="fine dine"
              fill
              className="object-cover rounded-xl"
              priority
              sizes="(max-width: 768px) 100vw, 360px"
            />
          </div>

          {/* Right Content */}
          <div className="flex flex-col flex-grow gap-6">
            <div className="relative bg-[#AAC138] rounded-xl p-8 text-white flex flex-col justify-between overflow-hidden">
              <div
                className="absolute top-1/2 right-4 opacity-80 -translate-y-1/2 pointer-events-none select-none"
                style={{ width: 192, height: 192, position: "absolute" }}
              >
                <Image
                  src="/FineDine/Knife.webp"
                  alt="Knife background"
                  width={192}
                  height={192}
                  className="object-contain"
                  priority
                />
              </div>
              {/* Content */}
              <h2 className="relative text-xl mb-4">
                As a part of our pre-opening support, we provide onboarding and training to prepare you to open.
              </h2>

              <ul className="space-y-6 max-w-md mx-auto">
                <li className="flex items-start gap-4 bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <span className="mt-1 inline-block w-5 h-5 bg-orange-500 rounded-full flex-shrink-0"></span>
                  <p className="text-gray-900 text-base font-medium">
                    Join us for <span className="font-semibold">3 weeks</span> of initial training
                  </p>
                </li>
                <li className="flex items-start gap-4 bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <span className="mt-1 inline-block w-5 h-5 bg-orange-500 rounded-full flex-shrink-0"></span>
                  <p className="text-gray-900 text-base font-medium">
                    Then, onsite support in your{" "}
                    <span className="font-semibold">Tabla</span> as you get ready to open your restaurant
                  </p>
                </li>
              </ul>
            </div>

            {/* Small Images */}
            <div className="flex gap-4">
              {[
                { src: "/FineDine/05.webp", alt: "fine dine dish1" },
                { src: "/FineDine/03.webp", alt: "fine dine dish2" },
                { src: "/FineDine/04.webp", alt: "fine dine dish3" },
              ].map(({ src, alt }) => (
                <div
                  key={src}
                  className="w-1/3 relative rounded-xl overflow-hidden"
                  style={{ aspectRatio: "4 / 3" }}
                >
                  <Image src={src} alt={alt} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
