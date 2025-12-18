"use client"

import React, { useState } from 'react';
import { Award, CookingPot, TrendingUp, Zap, Settings, ChevronRight, X } from 'lucide-react';
import Form from '@/shared/form';

const benefits = [
  {
    title: "Proven Brand Power",
    description: "Capitalize on Tabla's legacy of bold Indo-Chinese fusion and high market demand.",
    icon: <Award className="w-10 h-10 text-[#C41230]" />,
  },
  {
    title: "Chef-Less Efficiency",
    description: "Standardized 'Wok-Smart' prep modules. No specialized Chinese chefs required.",
    icon: <CookingPot className="w-10 h-10 text-[#C41230]" />,
  },
  {
    title: "High Velocity ROI",
    description: "Optimized express model designed for quick turnarounds and low overheads.",
    icon: <TrendingUp className="w-10 h-10 text-[#C41230]" />,
  },
  {
    title: "Precision Inventory",
    description: "Zero-waste supply chain with proprietary sauces and pre-portioned ingredients.",
    icon: <Zap className="w-10 h-10 text-red-800" />,
  },
];

const TablaPartnerSection = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen w-full font-sans bg-white overflow-hidden relative">
      {isFormOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setIsFormOpen(false)}
          />
          
          {/* Form Container */}
          <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl animate-in zoom-in-95 duration-300">
            {/* Close Button */}
            <button 
              onClick={() => setIsFormOpen(false)}
              className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
            >
              <X className="w-6 h-6 text-gray-900 cursor-pointer" />
            </button>

            <div className="p-8 md:p-12">
              <Form />
            </div>
          </div>
        </div>
      )}

      {/* LEFT SECTION: Bold Branding */}
      <div className="relative w-full lg:w-5/12 p-10 md:p-20 flex flex-col justify-center border-r border-gray-100">
        <div className="absolute top-10 left-0 text-[12rem] font-black text-gray-50 select-none leading-none -z-0">
          Tabla
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-1 w-12 bg-[#C41230]"></div>
            <span className="text-sm font-black uppercase tracking-[0.3em] text-gray-400">Franchise Program</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-[0.9] mb-8">
            OWN THE <br />
            <span className="text-red-800">EXPRESS</span> <br />
            REVOLUTION
          </h1>
          
          <p className="text-gray-500 text-lg md:text-xl leading-relaxed max-w-md mb-10">
            Tabla Express is redefining American Chinese dining. Become a partner in a 
            high-growth, tech-driven culinary venture.
          </p>

          <button 
            onClick={() => setIsFormOpen(true)} // Open Popup
            className="flex items-center gap-3 bg-black text-white px-10 py-5 rounded-full font-bold hover:bg-red-800 transition-all group"
          >
            APPLY FOR FRANCHISE
            <ChevronRight className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>

      {/* RIGHT SECTION: Dark Modern Benefits */}
      <div className="w-full lg:w-7/12 bg-[#111] relative p-10 md:p-24 flex flex-col justify-center">
        <div className="absolute right-0 top-0 w-64 h-64 bg-[#C41230] opacity-10 rounded-full blur-[100px]"></div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-16">
          {benefits.map((item, index) => (
            <div key={index} className="flex flex-col items-start group">
              <div className="mb-6 p-4 bg-[#1a1a1a] border border-white/5 rounded-2xl group-hover:bg-[#C41230] transition-colors duration-500">
                {React.cloneElement(item.icon, { className: "w-8 h-8 text-white" })}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wider">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed border-l-2 border-[#C41230] pl-4">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Tech Support Callout */}
        <div className="mt-20 p-8 rounded-3xl bg-gradient-to-br from-[#1a1a1a] to-[#000] border border-white/10 flex flex-col md:flex-row items-center gap-8">
          <div className="p-4 bg-[#C41230] rounded-full">
            <Settings className="w-10 h-10 text-white animate-spin-slow" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white uppercase mb-1">
              Tech-Enabled Ecosystem
            </h3>
            <p className="text-gray-400 text-sm max-w-md">
              The digital backbone for your business success.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-in {
          animation-duration: 300ms;
          animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
          animation-fill-mode: forwards;
        }
        .fade-in {
          animation-name: fadeIn;
        }
        .zoom-in-95 {
          animation-name: zoomIn;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes zoomIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default TablaPartnerSection;