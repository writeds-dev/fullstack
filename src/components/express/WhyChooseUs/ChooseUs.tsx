import React from 'react';
import Image from 'next/image';
import {
  Zap,
  TrendingUp,
  Clock,
  Users,
  ShieldCheck
} from 'lucide-react';
import type { ReactElement } from 'react';

interface Feature {
  title: string;
  icon: ReactElement;
  desc: string;
}

const expressFeatures: Feature[] = [
  {
    title: 'Built for Today’s Investor',
    icon: <TrendingUp size={24} />,
    desc: 'Quick setup and flexible placement across high-traffic locations.',
  },
  {
    title: 'High Volume Efficiency',
    icon: <Clock size={24} />,
    desc: 'Faster service equals higher daily order volume and throughput.',
  },
  {
    title: 'Modern Dining Appeal',
    icon: <Users size={24} />,
    desc: 'Strong appeal to Gen Z, Millennials & busy professionals.',
  },
  {
    title: 'Proven Scalability',
    icon: <ShieldCheck size={24} />,
    desc: 'Standardized systems designed for rapid expansion across the US.',
  },
];

const ChooseUsNew = () => {
  return (
    <section className="bg-white py-20 px-6 overflow-hidden" aria-label="Tabla Express Model">
      <div className="max-w-7xl mx-auto">
        
        {/* --- CENTERED HEADER --- */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7D0C0C]/5 text-[#7D0C0C] font-bold text-[10px] uppercase tracking-[0.3em] border border-[#7D0C0C]/10">
            <Zap size={14} className="fill-[#7D0C0C]" />
            Scale with Velocity
          </div>
          
          <h2 className="text-5xl md:text-4xl font-black text-gray-900 leading-tight tracking-tighter">
            THE INDIAN <span className="text-[#7D0C0C]">EXPRESS</span> MODEL
          </h2>
          
          <p className="text-lg text-gray-500 leading-relaxed italic">
            Combining national brand power with the surgical efficiency of a modern QSR operation.
          </p>
        </div>

        {/* --- NEW SYMMETRIC LAYOUT --- */}
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Features */}
          <div className="w-full lg:w-1/3 space-y-12 order-2 lg:order-1">
            {expressFeatures.slice(0, 2).map((item, idx) => (
              <div key={idx} className="group text-left lg:text-right space-y-3">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gray-50 text-[#7D0C0C] group-hover:bg-[#7D0C0C] group-hover:text-white transition-all duration-500 shadow-sm">
                  {item.icon}
                </div>
                <h4 className="text-xl font-black text-gray-900 uppercase tracking-tight">{item.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Center Image - The Hero Asset */}
          <div className="w-full lg:w-1/3 relative order-1 lg:order-2">
            <div className="relative z-10 w-full h-[450px] rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-gray-50">
              <Image
                src="/express/8.png"
                alt="Express Model Kitchen"
                layout="fill"
                objectFit="cover"
                className="hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#7D0C0C]/40 to-transparent mix-blend-multiply" />
            </div>
            {/* Decorative Rings */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#7D0C0C]/5 rounded-full blur-3xl -z-10 animate-pulse" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#7D0C0C]/5 rounded-full blur-3xl -z-10 animate-pulse delay-700" />
          </div>

          {/* Right Features */}
          <div className="w-full lg:w-1/3 space-y-12 order-3">
            {expressFeatures.slice(2, 4).map((item, idx) => (
              <div key={idx} className="group text-left space-y-3">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gray-50 text-[#7D0C0C] group-hover:bg-[#7D0C0C] group-hover:text-white transition-all duration-500 shadow-sm">
                  {item.icon}
                </div>
                <h4 className="text-xl font-black text-gray-900 uppercase tracking-tight">{item.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>


      </div>
    </section>
  );
};

export default ChooseUsNew;