import React from 'react';
import Link from 'next/link';

const CalltoAction = () => {
  return (
    <section
      className="relative bg-white text-black py-12 px-4 sm:py-16 sm:px-6 md:py-20 md:px-20 rounded-3xl shadow-lg border border-gray-200 max-w-7xl mx-auto"
      aria-label="Call to action to join the Tabla franchise"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
        {/* Text & Image Block */}
        <section
          className="space-y-6 relative p-6 sm:p-12 rounded-xl bg-cover bg-left"
          style={{ backgroundImage: "url('/Mission/chose.webp')" }}
          aria-labelledby="cta-text"
          role="region"
        >
          <div
            className="absolute inset-0 bg-white/80 rounded-xl pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-md mx-auto md:mx-0">
            <h2
              id="cta-text"
              className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight text-[#7D0C0C]"
            >
              Join the <span className="font-bold">Tabla</span> <span>Franchise</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed mt-4">
              Be part of a growing brand that&apos;s redefining Indian dining across the
              country. Partner with us and bring Tabla to your city.
            </p>

            {/* Call to Action Button */}
            <Link
              href="/contact"
              className="mt-6 inline-block bg-[#7D0C0C] text-white px-6 py-3 rounded-full font-semibold hover:bg-red-800 
                         focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-yellow-400"
              aria-label="Become a partner in Tabla franchise"
            >
              Become a Partner
            </Link>
          </div>
        </section>

        {/* Video Block */}
        <section
          className="rounded-xl overflow-hidden border border-gray-200 shadow-md relative"
          style={{ paddingBottom: '56.25%' }}
          aria-labelledby="video-heading"
          role="region"
        >
          {/* Hidden heading for screen readers */}
          <h2 id="video-heading" className="sr-only">
            Tabla Franchise Promotional Video
          </h2>

          <iframe
            src="https://player.vimeo.com/video/951267091?h=a3aa651a1a&autoplay=1&muted=1&loop=1&title=0&byline=0&portrait=0"
            className="absolute top-0 left-0 w-full h-full"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            title="Tabla Franchise Promotional Video"
            aria-describedby="video-description"
            style={{ border: 'none' }}
          />

          <p id="video-description" className="sr-only">
            Promotional video about joining the Tabla franchise, autoplaying muted in loop.
          </p>
        </section>
      </div>
    </section>
  );
};

export default CalltoAction;
