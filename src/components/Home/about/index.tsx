"use client";
import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";
// Import Link for the CTA button to redirect pages
import Link from "next/link"; 

const FeatureSection = () => {
  const [count, setCount] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let counter = 1;
          const interval = setInterval(() => {
            if (counter <= 8) {
              setCount(counter);
              counter += 1;
            } else {
              clearInterval(interval);
            }
          }, 250); // Slightly faster count for a snappier feel
        }
      },
      {
        threshold: 0.5,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const featureCards = [
    {
      id: 1,
      title: "Trusted Vendor Partners",
      image: "/shared/partners.webp",
      alt: "trusted vendors partner",
      description:
        "Benefit from established relationships with reliable suppliers, marketing platforms, and tech partners.",
    },
    {
      id: 2,
      title: "Proven Track Record",
      image: "/shared/record.webp",
      alt: "record partner",
      description:
        "With multiple thriving locations in Central Florida and beyond, Tabla offers one of the most reliable and rewarding restaurant franchise opportunities today.",
    },
    {
      id: 3,
      title: "New Locations Expanding!", 
      icon: "fas fa-bolt",
      locations: ["Eden Prairie , MN","Clermont, FL", "Colony, TX"],
      ctaLink: "/Stories", 
    },
    {
      id: 4,
      title: "Higher Revenue",
      image: "/shared/revenue.webp",
      alt: "revenue partner",
      description:
        "Our diverse menu, loyal customer base, and scalable model help maximize profitability in both fast casual franchise and fine dining formats.",
    },
    {
      id: 5,
      title: "Expert Training & Support",
      image: "/shared/record.webp",
      alt: "training partner",
      description:
        "Franchise owners receive 2-3 weeks of comprehensive pre-opening training and full onsite launch assistance. Our mentorship continues as your business grows.",
    },
  ];

  return (
    <section className="py-16 bg-gray-50 text-gray-800">
      {/* Section Title */}
      <div className="text-center mb-12 px-4">
        <h2 className="text-4xl font-extrabold text-gray-900 leading-tight">
          Key Features of the{" "}
          <span className="text-red-700">Tabla Franchise Model</span>
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Discover the core advantages that make our franchise platform an
          unbeatable choice for your entrepreneurial journey.
        </p>
      </div>

      {/* Feature Cards Layout */}
      <div className="grid max-w-7xl mx-auto grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
        {/* Locations Counter - Modernized */}
        <div
          ref={sectionRef}
          className="flex flex-col items-center justify-center p-8 rounded-2xl bg-gradient-to-br from-red-700 to-red-900 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
        >
          <div className="relative">
            <h3 className="text-[7rem] sm:text-[8rem] md:text-[9rem] lg:text-[10rem] font-bold leading-none">
              {count}
              <sup className="absolute -right-6 text-5xl sm:text-6xl lg:text-7xl text-white opacity-80">
                +
              </sup>
            </h3>
          </div>
          <p className="mt-4 text-2xl font-semibold text-center leading-snug">
            Locations Nationwide{" "}
            <span className="block text-xl font-normal opacity-90">
              We&apos;re Always Nearby
            </span>
          </p>
        </div>

        {/* Render Feature Cards with Unique Keys */}
        {featureCards.map((card) => (
          <div
            key={card.id}
            className={`flex flex-col items-center p-8 rounded-2xl shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl
            ${
              card.id === 3
                ? "bg-gradient-to-br from-red-700 to-red-900 text-white relative overflow-hidden" 
                : "bg-white text-gray-800"
            }`}
          >
            {card.id === 3 && (
              // Decorative background element for card 3
              <div className="absolute inset-0 bg-pattern-light opacity-10 z-0"></div>
            )}

            {card.image ? (
              <div className="mb-4">
                <Image
                  src={card.image}
                  alt={card.alt}
                  width={64}
                  height={64}
                  className="w-16 h-16 object-contain"
                />
              </div>
            ) : (
              <div
                className={`mb-4 text-5xl ${
                  card.id === 3 ? "text-yellow-300" : "text-red-600" 
                } z-10`}
              >
                <i className={card.icon}></i>
              </div>
            )}
            <h3 className="text-2xl font-bold text-center mb-2 z-10">
              {card.title}
            </h3>

            {/* General Description for other cards */}
            {card.description && card.id !== 3 && (
              <p className="mt-2 text-center text-gray-600 text-base z-10">
                {card.description}
              </p>
            )}

            {/* --- Location Specific Design for ID 3 --- */}
            {card.id === 3 && card.locations && (
              <>
                <div className="mt-4 w-full px-2 sm:px-4 z-10"> 
                 
                  <ul className="list-none space-y-3 text-center"> 
                    {card.locations.map((location, index) => (
                      <li
                        key={index}
                        className="text-lg bg-red-800 bg-opacity-70 backdrop-blur-sm rounded-lg flex items-center justify-center p-3 font-semibold text-white shadow-md"
                      >
                        <span className="mr-3 text-yellow-300 text-xl">✓</span>
                        {location}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* 🚀 NEW BUTTON ADDED HERE 🚀 */}
                {card.ctaLink && (
                  <Link
                    href={card.ctaLink}
                    className="mt-6 w-full text-center py-3 px-6 bg-white text-red-900 font-bold rounded-xl shadow-lg hover:bg-yellow-300 transition duration-300 transform hover:scale-[1.02] z-10"
                  >
                 Check Tabla Footprints
                  </Link>
                )}
                {/* -------------------------------------- */}
              </>
            )}
            {/* ------------------------------------- */}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureSection;