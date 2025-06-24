"use client"
import React from 'react';
import { useRouter } from 'next/navigation';

const CalltoAction = () => {
  const router = useRouter();

  const goToForm = () => {
    router.push('/contact');
  };

  return (
    <section
      className="relative bg-white text-black py-12 px-4 sm:py-16 sm:px-6 md:py-20 md:px-20 rounded-3xl shadow-lg border border-gray-200 max-w-7xl mx-auto"
      aria-label="Call to action to join the Tabla franchise"
      role="region"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
        {/* Text & Image Block */}
        <div
          className="space-y-6 relative p-6 sm:p-12 rounded-xl bg-cover bg-left"
          style={{ backgroundImage: "url('/Mission/chose.webp')" }}
        >
          <div
            className="absolute inset-0 bg-white/80 rounded-xl pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-md mx-auto md:mx-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight text-[#7D0C0C]">
              Join the <span className="underline">Tabla</span> <span>Franchise</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed mt-4">
              Be part of a growing brand that&apos;s redefining Indian dining across the
              country. Partner with us and bring Tabla to your city.
            </p>
            <button
              onClick={goToForm}
              type="button"
              className="mt-6 bg-[#7D0C0C] text-white px-6 py-3 cursor-pointer rounded-full font-semibold hover:bg-[#5c0808] transition shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
              aria-label="Become a partner in Tabla franchise"
            >
              Become a Partner
            </button>
          </div>
        </div>

        {/* Video Block */}
        <div
          className="rounded-xl overflow-hidden border border-gray-200 shadow-md relative"
          style={{ paddingBottom: '56.25%' }}
          aria-label="Tabla franchise promotional video"
        >
          <iframe
            src="https://player.vimeo.com/video/951267091?h=a3aa651a1a&autoplay=1&muted=1&loop=1&title=0&byline=0&portrait=0"
            className="absolute top-0 left-0 w-full h-full"
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            title="Tabla Franchise Video"
            aria-describedby="video-description"
          />
          <p id="video-description" className="sr-only">
            Promotional video about joining the Tabla franchise, autoplaying muted in loop.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CalltoAction;
