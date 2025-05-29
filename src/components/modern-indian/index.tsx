"use client";

import Image from "next/image";
import { Check } from "lucide-react";

export default function ModernIndian() {
  return (
    <div className="bg-gradient-to-b from-[#F3F3F4] to-white pt-10 pb-20 overflow-x-hidden font-sans">
      {/* Top Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-center gap-10 px-6 md:px-20 py-20 max-w-[1200px] mx-auto overflow-hidden">
        <div
          className="absolute inset-0 bg-center bg-no-repeat bg-cover pointer-events-none z-1 opacity-30"
          style={{ backgroundImage: "url('/shared/green2.webp')" }}
        >
          <div className="absolute inset-0 bg-white/20"></div>
        </div>

        <div className="relative flex-shrink-0 w-full max-w-[400px] md:max-w-[400px] rounded-[20px] overflow-hidden shadow-lg bg-[url('/FastCasual/leaf.png')] bg-no-repeat bg-right-bottom bg-[length:150px]">
          <Image
            src="/FastCasual/05.webp"
            alt="fastcasual"
            width={400}
            height={400}
            className="w-full h-auto object-cover aspect-square"
            priority
          />
          <Image
            src="/FastCasual/04.webp"
            alt="fast casual2"
            width={200}
            height={200}
            className="absolute bottom-[-15px] right-[-15px] w-[100px] sm:w-[140px] md:w-[180px] rounded-[20px] object-cover shadow-xl"
            priority
          />
        </div>

        {/* Right Text Content */}
        <div className="w-full max-w-[600px]">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-black leading-tight">
            Fast Casual <span className="text-[#9E0B0F]">Franchise</span>
          </h1>
          <p className="text-gray-700 text-lg md:text-xl mb-8 leading-relaxed">
            Leading Indian Restaurant & Catering Brand Since 2008. As a part of
            our pre-opening support, we provide onboarding and training to
            prepare you to open.
          </p>
          <ul className="space-y-4 max-w-md mx-auto">
            {[
              "Join us for 2 weeks of initial training",
              "Then, onsite support in your Tabla as you get ready to open your restaurant",
            ].map((text, idx) => (
              <li
                key={idx}
                className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer"
              >
                <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-green-100">
                  <Check className="w-5 h-5 text-green-600" />
                </span>
                <span className="text-gray-900 font-semibold text-base leading-snug">
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-20">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            Our Commitment to{" "}
            <span className="text-[#9E0B0F] underline decoration-yellow-400 decoration-4">
              Excellence
            </span>
          </h2>
        </div>

        {/* Three Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto mb-20 items-center">
          {/* Focus */}
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="w-16 h-16">
              <Image
                src="https://www.tablafranchise.com/shared/focus.svg"
                alt="Our Focus"
                width={64}
                height={64}
                className="mx-auto"
              />
            </div>
            <div
              className="
                bg-white bg-opacity-60 backdrop-blur-md
                rounded-[30px] shadow-2xl
                p-10 md:p-12
                w-full max-w-xs
                border border-gray-200
                transition-transform duration-300 ease-in-out
                hover:scale-[1.05] hover:shadow-3xl
              "
            >
              <h3 className="font-semibold text-[#035131] text-2xl mb-6 border-b-4 border-black pb-3">
                Our Focus
              </h3>
              <ul className="list-disc list-outside space-y-4 text-gray-800 text-lg pl-6">
                <li>Authentic & Fresh</li>
                <li>Consistent & Reliable</li>
                <li>Value for Money</li>
                <li>Memorable Experience</li>
              </ul>
            </div>
          </div>

          {/* Center Image */}
          <div className="flex justify-center flex-shrink-0">
            <div className="w-[280px] h-[280px] rounded-[30px] shadow-2xl overflow-hidden">
              <Image
                src="/Contact/customer.webp"
                alt="Fine Dine"
                width={280}
                height={280}
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </div>

          {/* Core Values */}
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="w-16 h-16">
              <Image
                src="https://www.tablafranchise.com/shared/values.svg"
                alt="Core Values"
                width={64}
                height={64}
                className="mx-auto"
              />
            </div>
            <div
              className="
                bg-white bg-opacity-60 backdrop-blur-md
                rounded-[30px] shadow-2xl
                p-10 md:p-12
                w-full max-w-xs
                border border-gray-200
                transition-transform duration-300 ease-in-out
                hover:scale-[1.05] hover:shadow-3xl
              "
            >
              <h3 className="font-semibold text-[#035131] text-2xl mb-6 border-b-4 border-black pb-3">
                Core Values
              </h3>
              <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-gray-800 text-lg list-disc list-outside pl-6">
                {[
                  "Guest Friendly",
                  "Integrity",
                  "Committed",
                  "Authenticity",
                  "Hospitality",
                  "Creative",
                  "Team Work",
                  "Eco Friendly",
                ].map((item) => (
                  <li key={item} className="whitespace-pre-line">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto items-center">
          {/* Left Image */}
          <div className="flex justify-center flex-shrink-0">
            <div className="w-[280px] h-[280px] rounded-[30px] shadow-2xl overflow-hidden">
              <Image
                src="/Contact/plate.webp"
                alt="Fine Dine Image"
                width={280}
                height={280}
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </div>

          {/* Mission */}
          <div className="flex flex-col items-center text-center space-y-6 max-w-xs mx-auto">
            <div className="w-16 h-16">
              <Image
                src="https://www.tablafranchise.com/shared/mission.svg"
                alt="Mission"
                width={64}
                height={64}
                className="mx-auto"
              />
            </div>
            <div
              className="
                bg-white bg-opacity-60 backdrop-blur-md
                rounded-[30px] shadow-2xl
                p-10
                w-full
                border border-gray-200
                transition-transform duration-300 ease-in-out
                hover:scale-[1.05] hover:shadow-3xl
              "
            >
              <h3 className="font-bold text-[#035131] text-2xl mb-5 border-b-4 border-black pb-3">
                Mission
              </h3>
              <p className="text-gray-700 text-base leading-relaxed">
                Elevating Indian & South Asian Cuisines and creating convenient access
                in local communities.
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center flex-shrink-0">
            <div className="w-[280px] h-[280px] rounded-[30px] shadow-2xl overflow-hidden">
              <Image
                src="/Contact/lemon.webp"
                alt="Fine Dine"
                width={280}
                height={280}
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <div className="max-w-3xl mx-auto bg-yellow-50 border-l-8 border-yellow-400 p-8 rounded-md shadow-md mt-20">
        <h2 className="flex items-center text-2xl font-bold text-yellow-800 mb-4 gap-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7 text-yellow-600 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 2a7 7 0 00-7 7c0 3.866 3 6 3 6v3a1 1 0 001 1h6a1 1 0 001-1v-3s3-2.134 3-6a7 7 0 00-7-7z"
            />
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 21h6" />
          </svg>
          Vision
        </h2>
        <p className="text-yellow-900 leading-relaxed text-lg">
          To be the catalyst that propels the revolution of Indian food and
          provide a profitable enterprise for our franchises where they can
          maximize their ROI.
        </p>
      </div>
    </div>
  );
}
