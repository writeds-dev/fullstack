"use client";

import React from "react";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section
      id="dining-area"
      className="bg-gray-100 py-20"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2
            id="about-heading"
            className="text-4xl lg:text-5xl font-extrabold text-red-800 leading-tight tracking-tight mb-3"
          >
            Fine Dining <span className="text-black">Franchise</span>
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-800 font-medium">
            Leading Indian Restaurant & Catering Brand Since 2008
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left - Primary Image */}
          <div className="relative w-full h-[400px] sm:h-[500px] rounded-xl overflow-hidden shadow-xl">
            <Image
              src="/FineDine/Crousel/0.2.webp"
              alt="best restaurant franchise usa"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 360px"
            />
          </div>

          {/* Right - Info Block */}
          <div className="flex flex-col gap-8">
            {/* Onboarding Block */}
            <div className="relative bg-green-900 text-white rounded-3xl p-8 shadow-2xl overflow-hidden">
              <Image
                src="/FineDine/knife.webp"
                alt="best restaurant franchise usa"
                width={192}
                height={192}
                className="absolute top-1/2 right-4 transform -translate-y-1/2 opacity-20 pointer-events-none"
                aria-hidden="true"
              />

              <h3 className="text-xl sm:text-2xl font-semibold text-center mb-6 relative z-10">
                Pre-Opening Support & Training
              </h3>

              <ul className="space-y-5 max-w-md mx-auto z-10 relative">
                <li className="flex items-start gap-4 bg-white text-gray-900 p-5 rounded-xl shadow-md hover:shadow-lg transition">
                  <span className="mt-1 w-4 h-4 bg-orange-500 rounded-full" />
                  <p className="text-lg">
                    Join us for <strong>3 weeks</strong> of comprehensive training
                  </p>
                </li>
                <li className="flex items-start gap-4 bg-white text-gray-900 p-5 rounded-xl shadow-md hover:shadow-lg transition">
                  <span className="mt-1 w-4 h-4 bg-orange-500 rounded-full" />
                  <p className="text-lg">
                    Get onsite support during your <strong>restaurant launch</strong>
                  </p>
                </li>
              </ul>
            </div>

            {/* Small Image Grid */}
            <div className="grid grid-cols-3 gap-4">
              {[
                {
                  src: "/FineDine/Home-1.webp",
                  alt: "Plated fine dining dish with garnish",
                },
                {
                  src: "/FineDine/Home-2.webp",
                  alt: "Elegant fine dining entree with sauce",
                },
                {
                  src: "/FineDine/Home-3.webp",
                  alt: "Close-up of colorful Indian cuisine dish",
                },
              ].map(({ src, alt }) => (
                <div
                  key={src}
                  className="relative h-32 sm:h-40 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition"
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
