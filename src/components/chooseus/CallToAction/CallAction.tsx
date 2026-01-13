import React from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Users,
  Trophy,
  TrendingUp,
  ArrowRight,
  ChevronRight
} from 'lucide-react';

const CallToAction = () => {
  const benefits = [
    {
      title: 'Operational Support',
      desc: 'Comprehensive training from site selection to daily management.',
      icon: <ShieldCheck className="w-6 h-6" />,
      color: 'bg-blue-50 text-blue-600'
    },
    {
      title: 'Chef-Independent',
      desc: 'Standardized, simplified recipes that don’t rely on a head chef.',
      icon: <Users className="w-6 h-6" />,
      color: 'bg-red-50 text-red-600'
    },
    {
      title: 'Strong Brand',
      desc: 'A trusted identity with a track record across multiple states.',
      icon: <Trophy className="w-6 h-6" />,
      color: 'bg-yellow-50 text-yellow-600'
    },
    {
      title: 'High ROI Growth',
      desc: 'A proven business model designed for scalability and success.',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'bg-green-50 text-green-600'
    }
  ];

  return (
    <section className="py-24 px-6 bg-[#FCFCFC] overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <span className="text-red-800  tracking-[0.2em] uppercase text-sm block mb-4">
              Final Step Towards Success
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight tracking-tighter">
              Build Your Future with <br />
              <span className="text-red-800 font-thin">Tabla Franchise</span>
            </h2>
          </div>
          <div className="max-w-xs pb-2">
            <p className="text-gray-500 text-md leading-relaxed border-l-2 border-red-800 pl-4">
              Join a legacy of culinary excellence. Our support systems ensure you focus on growth while we handle the blueprint.
            </p>
          </div>
        </div>

        {/* Detailed Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((item, idx) => (
            <div
              key={idx}
              className="group bg-white border border-gray-100 p-8 rounded-[2rem] shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2"
            >
              <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 tracking-tight">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {item.desc}
              </p>
              <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-gray-400 group-hover:text-red-800 transition-colors">
                Learn More <ChevronRight size={14} />
              </div>
            </div>
          ))}
        </div>

        {/* Big CTA Action Bar */}
        <div className="relative group overflow-hidden bg-gray-900 rounded-[2.5rem] p-1 shadow-2xl">
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

          <div className="relative bg-white lg:bg-transparent rounded-[2.3rem] py-10 px-8 md:px-16 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h4 className="text-2xl md:text-3xl font-bold text-gray-900 lg:text-white mb-2">
                Ready to become a partner?
              </h4>
              <p className="text-gray-500 lg:text-red-100 text-sm md:text-base">
                Take the first step towards owning a successful franchise today.
              </p>
            </div>

            <Link href="/contact" className="w-full lg:w-auto">
              <button className="w-full lg:w-auto bg-red-800 lg:bg-white text-white lg:text-red-800 px-10 py-5 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-black lg:hover:bg-gray-100 hover:text-white lg:hover:text-black transition-all duration-300">
                GET STARTED NOW
                <ArrowRight size={20} />
              </button>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CallToAction;