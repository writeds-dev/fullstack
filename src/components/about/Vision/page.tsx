import React from 'react';
import { Target, ArrowUpRight } from 'lucide-react';

const Vision = () => {
  return (
    <section className="bg-white px-6">
      <div className="max-w-5xl mx-auto">
        {/* Main Card Container */}
        <div className="relative group p-1">
          {/* Subtle Background Glow on Hover */}
          <div className="absolute inset-0 bg-red-50 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10"></div>
          
          <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 md:p-20 text-center space-y-8 shadow-[0_20px_50px_rgba(0,0,0,0.02)]">
            
            {/* Minimalist Icon */}
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-800 transition-transform duration-500 group-hover:scale-110">
                <Target size={32} strokeWidth={1.5} />
              </div>
            </div>

            {/* Content Area */}
            <div className="space-y-4">
              <span className="text-red-800 font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs">
                Our Ambition
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter">
                Our <span className="font-serif text-red-800">Vision.</span>
              </h2>
            </div>

            {/* The Vision Statement */}
            <div className="max-w-3xl mx-auto">
              <p className="text-xl md:text-3xl text-gray-600 font-light leading-relaxed tracking-tight">
                To be the <span className="text-gray-900 font-medium  underline decoration-red-200 underline-offset-8">catalyst</span> that propels the revolution of Indian food and provides a profitable enterprise for our franchise partners.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;