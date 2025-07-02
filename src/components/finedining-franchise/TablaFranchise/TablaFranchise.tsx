import React from 'react';
import Link from 'next/link';
import { FaCheckCircle, FaTools, FaSitemap, FaUserGraduate, FaBullhorn, FaUtensils } from "react-icons/fa";

const Card = [
  {
    title: "Brand Identity",
    desc: "A well-established brand identity built on trust, taste, and tradition.",
    icon: <FaCheckCircle />,
  },
  {
    title: "Turnkey Setup",
    desc: "Complete restaurant setup assistance from day one.",
    icon: <FaTools />,
  },
  {
    title: "Training & Ops",
    desc: "Comprehensive training and operational support at every step.",
    icon: <FaUserGraduate />,
  },
  {
    title: "Marketing Support",
    desc: "Ongoing marketing, promotions, and national branding efforts.",
    icon: <FaBullhorn />,
  },
  {
    title: "Chef-Curated Menu",
    desc: "A menu designed by expert chefs using premium ingredients.",
    icon: <FaUtensils />,
  },
  {
    title: "Clear & Confident",
    desc: "Access to proven business systems and scalable growth models.",
    icon: <FaSitemap />,
  },
];

const TablaFranchise = () => {
  return (
    <div>
      <section className="py-24 px-8 sm:px-12 lg:px-16 bg-gray-300 text-white">
        <div className="max-w-7xl mx-auto space-y-16">
        
          {/* Heading */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#2B3A42]">
              Why Partner with <span className="text-[#C1351D] underline">Tabla</span> Franchise?
            </h2>
            <p className="text-lg sm:text-xl text-black max-w-3xl mx-auto leading-relaxed">
              As a Tabla Franchise partner, you&apos;ll benefit from a proven system, chef-driven menu, and full operational support tailored for success.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {Card.map(({ title, desc, icon }, index) => (
              <div
                key={index}
                className="group relative bg-white border border-transparent rounded-lg p-6 sm:p-8 shadow-xl transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-2xl hover:ring-2 hover:ring-[#ED8B1A]"
              >
                {/* Icon */}
                <div className="w-16 h-16 bg-[#FFDD9E] group-hover:bg-[#FF9C4E] rounded-full flex items-center justify-center mb-6 shadow-lg transition-all duration-300">
                  <span className="text-3xl text-[#FF7A00] group-hover:scale-110 transition-transform duration-300">
                    {icon}
                  </span>
                </div>
        
                {/* Title */}
                <h3 className="text-2xl font-semibold text-[#2B3A42] mb-3 group-hover:text-[#FF7A00] transition-colors duration-300">
                  {title}
                </h3>
        
                {/* Description */}
                <p className="text-gray-600 text-base sm:text-lg">{desc}</p>
        
                {/* Optional Glow */}
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-yellow-300 via-orange-400 to-yellow-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-lg"></div>
              </div>
            ))}
          </div>

          {/* Expansion Text */}
          <div className="relative bg-[#0D0D0D]/80 border border-[#1A1A1A]/40 backdrop-blur-xl rounded-3xl p-12 shadow-xl text-white space-y-10">
            {/* Header with Icon */}
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-yellow-500 text-black text-2xl rounded-full flex items-center justify-center shadow-xl ring-4 ring-yellow-400/50">
                💡
              </div>
              <h3 className="text-3xl font-bold tracking-wide text-white">
                Why Choose <span className="text-yellow-400">Tabla?</span>
              </h3>
            </div>
        
            {/* Body Content */}
            <div className="space-y-6 text-white/90 text-base sm:text-lg leading-relaxed">
              <p>
                Whether you&apos;re an entrepreneur looking to invest in food & hospitality or an experienced restaurateur ready to expand,{" "}
                <strong className="text-yellow-300 font-semibold">Tabla offers a franchise model</strong> that blends creativity, profitability, and operational consistency.
              </p>
              <p>
                Each Tabla location reflects our signature essence — elegant interiors, attentive service, and an inspired Indian menu with{" "}
                <em>vegetarian, vegan, and non-vegetarian options</em>. From luxury dine-in to elevated takeout, every experience is a celebration of flavor and culture.
              </p>
        
              {/* Callout Block */}
              <div className="bg-yellow-500/10 border-l-4 border-yellow-400 p-5 rounded-2xl shadow-inner">
                <p className="text-lg sm:text-xl font-semibold text-yellow-200">
                  Don&apos;t miss your chance to lead a premium dining revolution. Join the Tabla Franchise family and grow with one of America&apos;s top Indian restaurant brands.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-gradient-to-r from-[#FF7A00] to-[#C1351D] hover:from-red-700 hover:to-red-800 text-white font-semibold rounded-full text-lg shadow-xl hover:shadow-2xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-red-400/50"
              aria-label="Inquire about Tabla Franchise"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 8V7a2 2 0 00-2-2H5a2 2 0 00-2 2v1m18 0v10a2 2 0 01-2 2H5a2 2 0 01-2-2V8m18 0l-9 6-9-6"
                />
              </svg>
              Inquire Now
            </Link>
          </div>
        
        </div>
      </section>
    </div>
  );
}

export default TablaFranchise;
