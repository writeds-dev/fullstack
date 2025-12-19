import React from 'react';
import { Check} from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    "Investment range ",
    "Territory availability ",
    "Timeline to open  ",
    "Support & training  ",
  ];

  return (
    <section className="flex flex-col lg:flex-row min-h-[600px] bg-[#F4F7F8]">
      {/* Left Content */}
      <div className="flex-1 px-6 md:px-12 lg:px-24 py-20 flex flex-col justify-center">
        <span className="text-red-800 text-lg  mb-4 block">Building Facilities</span>
        <h2 className="text-4xl md:text-5xl font-bold text-[#0F1B2C] leading-tight mb-8">
        Take the First Step — Before the Market Moves Without You 
        </h2>
        <p className="text-gray-800 mb-12 max-w-xl text-md leading-relaxed">
        The demand for fast Indian food express concepts is exploding especially in food courts, campuses, airports, kiosks and urban hubs. Tabla Express is built specifically to dominate these spaces.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-4">
          {features.map((f, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="flex-shrink-0 w-6 h-6 bg-[#FF5A3C]/10 rounded-full flex items-center justify-center">
                <Check className="w-3.5 h-3.5 text-[#FF5A3C]" strokeWidth={3} />
              </div>
              <span className="text-gray-900 text-md md:text-base leading-relaxed">{f}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 relative min-h-[400px] lg:min-h-full">
        <img 
          src="/express/16.png" 
          alt="Living Space" 
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default FeaturesSection;