"use client";
import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";

// Icons same as above...
const Icons = {
    Zap: () => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" /></svg>),
    Check: () => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>),
    ArrowRight: () => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" /></svg>),
  };

const FeatureSectionEditorial = () => {
  const [count, setCount] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let counter = 1;
          const interval = setInterval(() => {
            if (counter <= 11) { setCount(counter); counter += 1; } else { clearInterval(interval); }
          }, 150);
        }
      }, { threshold: 0.5 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => { if (sectionRef.current) observer.unobserve(sectionRef.current); };
  }, []);

  const featureCards = [
    { id: 1, title: "Trusted Vendor Partners", description: "Benefit from established relationships with reliable suppliers, marketing platforms, and tech partners." },
    { id: 2, title: "Proven Track Record", description: "With multiple thriving locations in Central Florida and beyond, Tabla offers one of the most reliable restaurant franchise opportunities." },
    { id: 3, title: "New Locations Coming Soon!", locations: ["Boston, MA,", "Lexington, KY", "Grapevine, TX","St. Petersburg, FL"], ctaLink: "/Stories" },
    { id: 4, title: "Higher Revenue", description: "Our diverse menu, loyal customer base, and scalable model help maximize profitability in both fast casual and fine dining formats." },
    { id: 5, title: "Expert Training & Support", description: "Franchise owners receive 2-3 weeks of comprehensive pre-opening training and full onsite launch assistance." },
  ];

  return (
    <section className="py-24 bg-stone-50 text-stone-900" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Left Column: Sticky Header */}
          <div className="lg:col-span-4">
            <div className="sticky top-24">
              <p className="text-red-700 font-bold uppercase tracking-widest text-xs mb-4">The Tabla Advantage</p>
              <h2 className="text-5xl font-serif font-medium leading-tight mb-8">
                Why partner <br/> with us?
              </h2>
              <p className="text-lg text-stone-600 mb-12 leading-relaxed">
                Discover the core advantages that make our franchise platform an unbeatable choice for your entrepreneurial journey.
              </p>
              
              {/* Minimal Counter */}
              <div className="py-8 border-y border-stone-200">
                <span className="block text-6xl font-serif text-stone-900 mb-1">{count}+</span>
                <span className="text-sm font-medium text-stone-500">Active Locations</span>
              </div>
            </div>
          </div>

          {/* Right Column: List Layout */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {featureCards.map((card) => {
               const isSpecial = card.id === 3;
               
               return (
                <div 
                  key={card.id}
                  className={`relative p-8 md:p-10 rounded-xl transition-all duration-300
                  ${isSpecial 
                    ? "bg-red-900 text-white shadow-xl" 
                    : "bg-white border border-stone-100 shadow-sm hover:border-stone-300 hover:shadow-md"
                  }`}
                >
                  <div className="flex flex-col md:flex-row gap-6 md:items-start">
                    
                    {/* Icon/Number */}
                    <div className={`shrink-0 flex items-center justify-center w-12 h-12 rounded-full border 
                      ${isSpecial ? "border-white/20 bg-white/10 text-white" : "border-stone-200 bg-stone-50 text-red-800"}`}>
                        {isSpecial ? <Icons.Zap /> : <span className="font-serif font-bold text-xl">{card.id}</span>}
                    </div>

                    <div className="flex-1">
                      <h3 className={`text-2xl font-serif mb-3 ${isSpecial ? "text-white" : "text-stone-900"}`}>
                        {card.title}
                      </h3>
                      
                      {isSpecial ? (
                        <div>
                          <div className="flex flex-wrap gap-3 mt-4">
                            {card.locations?.map((loc, i) => (
                              <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-sm border border-white/10">
                                <Icons.Check /> {loc}
                              </span>
                            ))}
                          </div>
                          {card.ctaLink && (
                             <Link href={card.ctaLink} className="inline-block mt-6 text-sm font-bold uppercase tracking-widest border-b border-white pb-1 hover:text-red-200 hover:border-red-200 transition-colors">
                               View Success Stories
                             </Link>
                          )}
                        </div>
                      ) : (
                        <p className="text-stone-600 leading-relaxed text-lg">
                          {card.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
               )
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default FeatureSectionEditorial;