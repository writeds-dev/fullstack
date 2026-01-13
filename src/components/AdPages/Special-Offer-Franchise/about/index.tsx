"use client";
import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";

// Icons (Using SVGs for zero dependencies)
const Icons = {
  Zap: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
    </svg>
  ),
  Check: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  ),
  ArrowRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </svg>
  ),
};

const FeatureSection = () => {
  const [count, setCount] = useState(0);
  const sectionRef = useRef(null);

  // Counter Logic
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let counter = 1;
          const interval = setInterval(() => {
            if (counter <= 11) {
              setCount(counter);
              counter += 1;
            } else {
              clearInterval(interval);
            }
          }, 150); // Slightly faster for punchier effect
        }
      },
      { threshold: 0.5 }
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
      description: "Benefit from established relationships with reliable suppliers, marketing platforms, and tech partners.",
    },
    {
      id: 2,
      title: "Proven Track Record",
      image: "/shared/record.webp",
      alt: "record partner",
      description: "With multiple thriving locations in Central Florida and beyond, Tabla offers one of the most reliable restaurant franchise opportunities.",
    },
    {
      id: 3,
      title: "New Locations Open!",
      locations: ["Boston, MA", "Lexington, KY", "Grapevine, TX","St. Petersburg, FL"],
      ctaLink: "/Stories",
    },
    {
      id: 4,
      title: "Higher Revenue",
      image: "/shared/revenue.webp",
      alt: "revenue partner",
      description: "Our diverse menu, loyal customer base, and scalable model help maximize profitability in both fast casual and fine dining formats.",
    },
    {
      id: 5,
      title: "Expert Training & Support",
      image: "/shared/record.webp",
      alt: "training partner",
      description: "Franchise owners receive 2-3 weeks of comprehensive pre-opening training and full onsite launch assistance.",
    },
  ];

  return (
    <section className="py-24 bg-neutral-50" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-gray-900">
            Why Partner with <span className="text-red-700">Tabla?</span>
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Discover the core advantages that make our franchise platform an unbeatable choice for your entrepreneurial journey.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Card 0: The Counter (Integrated as a grid item) */}
          <div className="relative group overflow-hidden rounded-[2rem] bg-white p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col justify-center items-center text-center">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Icons.Zap /> {/* Background decor */}
            </div>
            <span className="text-6xl lg:text-8xl font-black text-red-700 tracking-tighter tabular-nums">
              {count}+
            </span>
            <h3 className="mt-2 text-xl font-bold text-gray-900">Locations Nationwide</h3>
            <p className="text-sm text-gray-500 mt-1">We are always nearby</p>
          </div>

          {/* Map Remaining Cards */}
          {featureCards.map((card) => {
            const isSpecialCard = card.id === 3;

            return (
              <div
                key={card.id}
                className={`relative group overflow-hidden rounded-[2rem] p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl
                  ${isSpecialCard 
                    ? "bg-gradient-to-br from-red-800 to-red-950 text-white shadow-lg ring-1 ring-white/10" 
                    : "bg-white text-gray-900 shadow-sm border border-gray-100 hover:border-red-100"
                  }`}
              >
                {/* --- Special Card Content (Locations) --- */}
                {isSpecialCard ? (
                  <div className="h-full flex flex-col justify-between relative z-10">
                    <div>
                      <div className="flex items-center gap-2 mb-6 text-red-200">
                        <div className="p-2 bg-white/10 rounded-full backdrop-blur-md">
                          <Icons.Zap />
                        </div>
                        <span className="text-sm font-semibold uppercase tracking-wider">Growth Mode</span>
                      </div>
                      <h3 className="text-3xl font-bold mb-6 leading-tight">{card.title}</h3>
                      
                      <ul className="space-y-4">
                        {card.locations?.map((loc, idx) => (
                          <li key={idx} className="flex items-center gap-3 text-lg font-medium">
                            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-green-500 text-white shadow-sm">
                              <Icons.Check />
                            </span>
                            {loc}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {card.ctaLink && (
                      <Link
                        href={card.ctaLink}
                        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-bold text-red-900 transition-colors hover:bg-gray-100"
                      >
                        Check Footprints
                        <Icons.ArrowRight />
                      </Link>
                    )}
                  </div>
                ) : (
                  // --- Standard Card Content ---
                  <div className="h-full flex flex-col items-start">
                    {/* Icon / Image Wrapper */}
                    <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-700">
                      {card.image ? (
                        <Image
                          src={card.image}
                          alt={card.alt}
                          width={32}
                          height={32}
                          className="object-contain"
                        />
                      ) : (
                        <Icons.Zap />
                      )}
                    </div>

                    <h3 className="text-xl font-bold leading-8 tracking-tight text-gray-900 mb-3">
                      {card.title}
                    </h3>
                    <p className="text-base leading-7 text-gray-600 flex-grow">
                      {card.description}
                    </p>
                    
                    {/* Decorative hover line */}
                    <div className="mt-6 h-1 w-12 bg-gray-100 rounded-full group-hover:w-full group-hover:bg-red-700 transition-all duration-500" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;