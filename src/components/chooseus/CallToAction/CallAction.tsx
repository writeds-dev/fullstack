import React from 'react';
import Link from 'next/link';
import { FaCheckCircle } from 'react-icons/fa';

const CallToAction = () => {
  return (
    <section
      className="relative bg-black py-28 px-6 text-white font-sans overflow-hidden"
      aria-labelledby="cta-heading"
    >
      {/* Animated gradient orbs */}
      <div className="" />
      <div className="" />

      <div className="relative z-10 max-w-6xl bg-black mx-auto text-center">
        <h2
          id="cta-heading"
          className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 tracking-tight"
        >
          Build Your Future with{' '}
          <span className="text-yellow-400 ">Tabla Franchise</span>
        </h2>

        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
          Partner with a leading Indian fine-dining franchise. Get access to a proven business
          model, strong brand identity, and complete operational support to grow your restaurant
          business with confidence.
        </p>

        {/* Benefits with icons */}
        <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
          {[
            'Comprehensive training & operational support',
            'Chef-independent, standardized menu',
            'Strong brand & marketing assistance',
            'Proven model with multi-state success',
          ].map((benefit, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl py-4 px-5 hover:bg-white/10 transition"
              role="listitem"
              aria-labelledby={`benefit-${idx}`}
            >
              <FaCheckCircle
                className="text-yellow-400 text-xl flex-shrink-0"
                aria-hidden="true"
              />
              <span
                id={`benefit-${idx}`}
                className="text-base text-gray-200"
              >
                {benefit}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <Link
          href="/contact"
          className="inline-flex items-center gap-3 bg-gradient-to-r from-[#8B0000] to-[#E50914] text-white hover:scale-105 font-bold text-lg py-4 px-10 rounded-full shadow-[0_0_20px_rgba(255,0,0,0.4)] transition-transform duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2"
          aria-label="Contact Tabla to become a franchise partner"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 12H8m8 0l-4-4m4 4l-4 4" />
          </svg>
          Become a Franchise Partner
        </Link>
      </div>
    </section>
  );
};

export default CallToAction;
