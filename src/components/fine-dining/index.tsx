"use client";

import React from "react";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="dining-area"
      className="bg-gray-100 py-12"
      aria-labelledby="about-heading"
    >
      <div className="max-w-6xl mx-auto  px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2
            id="about-heading"
            className="text-4xl xl:text-5xl font-extrabold text-red-800 leading-tight mb-1  tracking-tight"
          >
            Fine Dining <span className="text-black">Franchise</span>
          </h2>

          <p className="text-lg md:text-2xl text-center text-black tracking-wide leading-relaxed">
            Leading Indian Restaurant & Catering Brand Since 2008
          </p>
        </div>

        {/* Main Content */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* Left Big Image */}
          <div
            className="image-order flex-shrink-0 rounded-xl overflow-hidden md:w-[360px] w-full relative dining-img-outer"
            style={{ aspectRatio: "1 / 1" }}
          >
            <Image
              src="/FineDine/Crousel/0.2.webp"
              alt="Interior of Tabla fine dining restaurant showing elegant setting"
              fill
              className="object-cover rounded-xl"
              priority
              sizes="(max-width: 768px) 100vw, 360px"
            />
          </div>

          {/* Right Content */}
          <div className="flex flex-col flex-grow gap-6 content-order">
            <section
              className="relative bg-green-900 rounded-xl p-8 text-white flex flex-col justify-between overflow-hidden"
              aria-labelledby="training-support-heading"
            >
              <div
                className="absolute top-1/2 right-4 opacity-80 -translate-y-1/2 pointer-events-none select-none"
                style={{ width: 192, height: 192, position: "absolute" }}
                aria-hidden="true"
              >
                <Image
                  src="/FineDine/knife.webp"
                  alt=""
                  width={192}
                  height={192}
                  className="object-contain"
                  priority
                />
              </div>

              {/* Content */}
              <h3
                id="training-support-heading"
                className="relative text-xl mb-5 text-center"
              >
                As a part of our pre-opening support, we provide onboarding and training to prepare you to open.
              </h3>

              <ul className="space-y-6 max-w-md mx-auto" role="list">
                <li className="flex items-start gap-4 bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <span
                    className="mt-1 inline-block w-5 h-5 bg-orange-500 rounded-full flex-shrink-0"
                    aria-hidden="true"
                  />
                  <p className="text-gray-900 text-lg">
                    Join us for <strong>3 weeks</strong> of initial training
                  </p>
                </li>
                <li className="flex items-start gap-4 bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <span
                    className="mt-1 inline-block w-5 h-5 bg-orange-500 rounded-full flex-shrink-0"
                    aria-hidden="true"
                  />
                  <p className="text-gray-900 text-lg">
                    Then, onsite support in your <strong>Tabla</strong> as you get ready to open your restaurant
                  </p>
                </li>
              </ul>
            </section>

            {/* Small Images */}
            <div className="flex gap-4" role="list">
              {[
                { src: "/FineDine/Home-1.webp", alt: "Plated fine dining dish with garnish" },
                { src: "/FineDine/Home-2.webp", alt: "Elegant fine dining entree with sauce" },
                { src: "/FineDine/Home-3.webp", alt: "Close-up of colorful Indian cuisine dish" },
              ].map(({ src, alt }) => (
                <div
                  key={src}
                  className="w-1/3 relative rounded-xl overflow-hidden"
                  style={{ aspectRatio: "4 / 3" }}
                  role="listitem"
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
