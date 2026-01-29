"use client";

import Link from "next/link";
import { ArrowRight, Check, Compass } from "lucide-react";

export default function ThankYou() {
  return (
    <div className="relative min-h-screen bg-white flex items-center justify-center overflow-hidden">
      
      {/* Background Architectural Accent */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-full bg-gray-50"></div>
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gray-50"></div>
        <span className="absolute top-20 left-20 text-[15vw] font-black text-gray-50 uppercase select-none">
          Success
        </span>
      </div>

      <div className="relative z-10 max-w-2xl w-full px-6 text-center space-y-10">
        
        {/* Animated Icon Box */}
        <div className="flex justify-center">
          <div className="relative group">
            <div className="absolute -inset-4 border border-[#7D0C0C]/20 rounded-full animate-spin-slow group-hover:border-[#7D0C0C]/40 transition-colors"></div>
            <div className="w-24 h-24 bg-white border border-gray-100 rounded-full flex items-center justify-center shadow-2xl relative z-10">
              <Check className="w-10 h-10 text-[#7D0C0C]" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {/* Narrative Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-3">
            <div className="w-8 h-[1px] bg-[#7D0C0C]"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#7D0C0C]">Confirmed</span>
          </div>
          <h1 className="text-3xl md:text-7xl font-black text-gray-900 tracking-tighter uppercase leading-none">
            Thank 
            <span className="text-transparent font-outline" style={{ WebkitTextStroke: '1px #111' }}> You</span>
          </h1>
          <p className="text-gray-500 text-lg md:text-xl font-light leading-relaxed max-w-md mx-auto font-serif pt-4">
            "Your interest in the Tabla legacy has been recorded. Our team will contact you within 24 hours."
          </p>
        </div>

        {/* CTA Section */}
        <div className="pt-8 flex flex-col items-center gap-6">
          <Link
            href="/"
            className="group flex items-center gap-4 bg-red-800 text-white px-10 py-5 rounded-full text-xs font-black uppercase tracking-widest hover:bg-[#7D0C0C] transition-all duration-500 shadow-xl"
          >
            Return to Homepage
            <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
          </Link>
          
          <div className="flex items-center gap-2 opacity-30">
            <Compass className="w-4 h-4" />
            <span className="text-[9px] font-bold uppercase tracking-widest">Awaiting Contact</span>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .font-outline {
          color: transparent;
          -webkit-text-stroke: 1px #111;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
      `}</style>
    </div>
  );
}