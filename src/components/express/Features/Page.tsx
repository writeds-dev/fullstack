import React from 'react';
import { Check } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    "Investment range",
    "Territory availability",
    "Timeline to open",
    "Support & training",
  ];

  return (
    <section className="flex flex-col lg:flex-row min-h-[600px] bg-[#F4F7F8]">
      {/* Left Content */}
      <div className="flex-1 px-6 md:px-12  flex flex-col justify-center">
        <span className="text-red-800 text-lg mb-4 block uppercase tracking-wide font-semibold">Building Facilities</span>
        <h2 className="text-xl sm:text-4xl md:text-4xl font-bold text-[#0F1B2C] leading-tight mb-8">
          Take the First Step — Before the Market Moves Without You
        </h2>
        <p className="text-gray-800 mb-12 max-w-xl text-md leading-relaxed">
          The demand for fast Indian food express concepts is exploding especially in food courts, campuses, airports, kiosks, and urban hubs. Tabla Express is built specifically to dominate these spaces.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8">
          {features.map((f, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-[#FF5A3C]/10 rounded-full flex items-center justify-center">
                <Check className="w-5 h-5 text-[#FF5A3C]" strokeWidth={2.5} />
              </div>
              <span className="text-gray-900 text-md md:text-lg font-medium">{f}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Content */}
      <div className="flex-1 relative min-h-[400px] lg:min-h-full overflow-hidden rounded-xl ">
        <img
          src="/express/16.png"
          alt="Food Concept"
          className="w-full h-full object-contain transition-transform duration-300 ease-in-out hover:scale-105"
        />
      </div>
    </section>
  );
};

export default FeaturesSection;
