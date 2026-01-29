import React from "react";
import { MoveRight, Zap, Target } from "lucide-react";
import Link from "next/link";

const TrainingComponent = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <p className="text-red-800 font-bold tracking-[0.2em] uppercase text-sm mb-4">
              Step-by-Step Excellence
            </p>
            <h2 className="text-2xl md:text-2xl font-light text-slate-900 leading-[1.1] tracking-tight">
              <span className="font-serif font-normal"> As part of our pre-opening support, we provide onboarding and training to ensure you launch your franchise confidently and successfully.</span>
            </h2>
          </div>
          <div className="h-px bg-slate-200 flex-grow mx-8 hidden lg:block mb-6"></div>
        </div>

        {/* Bento-style Clean Grid */}
        <div className="grid md:grid-cols-12 gap-6">
          
          {/* Box 1: Training */}
          <div className="md:col-span-7 bg-red-800 text-white p-12 rounded-[2rem] flex flex-col justify-between group hover:bg-slate-900 transition-all duration-500">
            <div>
              <div className="w-12 h-12 bg-red-800 rounded-full flex items-center justify-center mb-10 shadow-sm group-hover:bg-blue-600 transition-colors">
                <Zap className="w-5 h-5 text-white group-hover:text-white" />
              </div>
              <p className="text-xl md:text-3xl text-white leading-snug group-hover:text-white transition-colors">
                Join us for <span className="font-bold underline decoration-blue-500/30 group-hover:decoration-blue-500">2 weeks</span> of comprehensive training covering operations, team setup, and guest service.
              </p>
            </div>
            <div className="mt-12 text-white font-mono text-xs uppercase tracking-widest">
              Phase 01 — Preparation
            </div>
          </div>

          {/* Box 2: Support */}
          <div className="md:col-span-5 border-2 border-slate-100 p-12 rounded-[2rem] flex flex-col justify-between hover:border-blue-100 hover:shadow-xl hover:shadow-blue-50/50 transition-all">
            <div>
              <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center mb-10">
                <Target className="w-5 h-5 text-white" />
              </div>
              <p className="text-xl text-slate-600 leading-relaxed">
              On-site support at your Tabla location as you prepare to open.
              </p>
            </div>
            <div className="mt-12 text-black font-mono text-xs uppercase tracking-widest">
              Phase 02 — Execution
            </div>
          </div>

        </div>

        {/* Minimal Bottom Bar */}

      </div>
    </section>
  );
};

export default TrainingComponent;