import React from 'react';
import Link from 'next/link';

const CallToAction = () => {
  return (
    <section
      className="relative bg-gradient-to-br from-[#0e0e0e] via-[#1a1a1a] to-[#2b2b2b] py-28 px-6 text-white font-sans overflow-hidden"
      aria-labelledby="cta-heading"
      role="region"
    >
      {/* Decorative background blur circles for design */}
      <div
        className="absolute -top-32 -left-32 w-[400px] h-[400px] bg-yellow-500 opacity-10 blur-[120px] rounded-full"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 -right-32 w-[360px] h-[360px] bg-red-600 opacity-10 blur-[120px] rounded-full"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <h2
          id="cta-heading"
          className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 tracking-tight text-white"
        >
          Take the Leap with{' '}
          <span className="text-yellow-400 drop-shadow-lg">Tabla</span>
        </h2>

        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
          Partner with a brand that&rsquo;s redefining dining across America.
          Join our journey and bring Tabla&rsquo;s signature experience to your city.
        </p>

        <Link
          href="/contactUs"
          className="inline-flex items-center gap-3 bg-[#7D0C0C] text-white hover:bg-red-800 font-bold text-base md:text-lg py-4 px-10 rounded-full shadow-2xl transition-transform duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2"
          aria-label="Navigate to contact page to become a Tabla franchise partner"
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
