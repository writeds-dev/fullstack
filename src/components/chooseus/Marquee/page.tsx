import React from 'react';
import './index.scss';

const Marquee = () => {
  const keywords = [
    "Authentic Indian Flavors",
    "Proven Business Model",
    "E2 Visa Approved",
    "Chef-Independent Operations",
    "Global Expansion",
  ];

  // Helper component to keep code DRY
  const MarqueeRow = () => (
    <div className="marquee-content flex items-center py-6">
      {keywords.map((text, index) => (
        <div key={index} className="flex items-center">
          <span className="text-2xl md:text-4xl font-black uppercase tracking-tighter mx-8 text-gray-900">
            {text}
          </span>
          <span className="w-3 h-3 rounded-full bg-red-800 mx-4 shrink-0"></span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="marquee-wrapper relative py-12 bg-white overflow-hidden">
      {/* Background Decorative Line */}
      <div className="absolute inset-0 flex items-center pointer-events-none">
        <div className="w-full h-[1px] bg-gray-100"></div>
      </div>

      <div className="marquee-container relative flex overflow-hidden border-y border-gray-100 bg-white/50 backdrop-blur-sm">
        {/* We render the row twice for a seamless loop */}
        <MarqueeRow />
        <MarqueeRow />
      </div>

      {/* Side Gradients for Fade Effect */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-white via-white/80 to-transparent z-10"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-white via-white/80 to-transparent z-10"></div>
    </div>
  );
};

export default Marquee;