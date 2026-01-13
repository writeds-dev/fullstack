import Image from "next/image";
import React from "react";
import { Shield, Target, Zap, Award, ArrowDown } from "lucide-react";

// (Keep interfaces Feature, FinancialData, Props the same)
interface Feature { title: string; description: string | (() => string); bg: string; }
interface FinancialData { heading: string; image: { src: string; alt: string; width: number; height: number; }; features: Feature[]; }
interface Props { content: FinancialData; }

const RequirementStacked = ({ content }: Props) => {
  const icons = [
    <Shield key="1" className="w-8 h-8" />,
    <Target key="2" className="w-8 h-8" />,
    <Zap key="3" className="w-8 h-8" />,
    <Award key="4" className="w-8 h-8" />,
  ];

  return (
    <section className="bg-[#050505] relative">
      {/* Sticky Background Image Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden z-0">
        <Image
            src={content.image.src}
            alt={content.image.alt}
            fill
            className="object-cover opacity-30 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/80 to-[#050505]" />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10 -mt-[80vh] pb-32">
        {/* Header */}
        <div className="text-center mb-32 ">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/5 rounded-full border border-white/10 backdrop-blur-md">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-white/70 uppercase tracking-widest text-xs font-bold">
                Core Requirements
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter mb-8 leading-[1.1]">
              {content.heading}
            </h2>
            <div className="flex justify-center animate-bounce text-white/50">
                <ArrowDown className="w-6 h-6" />
            </div>
        </div>

        {/* Stacked Feature Cards */}
        <div className="space-y-12">
            {content.features.map((feature, idx) => (
            <div
                key={idx}
                className="sticky top-32 bg-[#121212] border-t border-white/10 p-8 md:p-12 rounded-[2.5rem] shadow-[0_-20px_40px_-20px_rgba(0,0,0,0.8)] overflow-hidden group transition-all duration-500 hover:-translate-y-2"
                style={{
                    backgroundColor: idx === 0 ? '#121212' : idx === 1 ? '#151515' : idx === 2 ? '#181818' : '#1a1a1a',
                    top: `${130 + idx * 20}px` 
                }}
            >
                <span className="absolute -bottom-10 right-2 lg:text-[12rem] font-black text-white select-none group-hover:text-white/[0.06] transition-colors">
                    {idx + 1}
                </span>

                <div className="relative flex flex-col md:flex-row gap-10 items-start">
                    {/* Icon Box */}
                    <div className="shrink-0 p-6 bg-white/5 border border-white/10 rounded-2xl text-white group-hover:bg-white group-hover:text-black transition-all duration-500">
                        {icons[idx]}
                    </div>

                    <div className="flex-1 pt-2">
                        <h3 className="text-2xl lg:text-3xl font-bold text-white mb-6">
                            <span className="text-white/40 mr-4">0{idx+1}.</span>
                            {feature.title}
                        </h3>
                        <p className="text-xl text-gray-400 leading-relaxed max-w-2xl">
                            {typeof feature.description === "string" ? feature.description : feature.description()}
                        </p>
                    </div>
                </div>
            </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default RequirementStacked;