import React from 'react';
import {
  Home, DollarSign, FileText, Star, Wine, Megaphone, MapPin, Cpu,
} from 'lucide-react';
import Link from 'next/link';
import FastCasualImageSlider from '../fastslider/page';
import FineDiningImageSlider from '../fineslider/page';
import './index.scss';

function InfoItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4 p-3 border-b border-gray-100 last:border-b-0">
      <div className="text-xl text-brand-accent p-2 rounded-lg bg-gray-50/50" aria-hidden="true">{icon}</div>
      <div className="flex-grow">
        {label && <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{label}</p>}
        <p className="text-lg font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
}

const images = [
  "/Fine-Invest/f-2.webp",
  "/Fine-Invest/f-3.webp",
  "/Fine-Invest/f-4.webp",
  "/Fine-Invest/f-5.webp",
  "/Fine-Invest/f-6.webp",
  "/Fine-Invest/f-7.webp",
  "/Fine-Invest/f-8.webp",
  
];

const images2 = [
  "/Fast-Invest/f-1.webp",
  "/Fast-Invest/f-2.webp",
  "/Fast-Invest/f-3.webp",
  "/Fast-Invest/f-4.webp",
  "/Fast-Invest/f-5.webp",
  
];

const extendedImages = [...images, images[0]];
const extendedImages1 = [...images2, images2[0]];

const cards = [
  {
    icon: <DollarSign size={20} />,
    title: 'Royalty Fee',
    subtitle: '6% of Gross Sales/Week',
    desc: 'Royalty funds ensure your success by providing continued support, training, and operational excellence.',
  },
  {
    icon: <Megaphone size={20} />,
    title: 'Brand Development',
    subtitle: '2% of Gross Revenue/Week',
    desc: 'Constant brand awareness campaigns and business development initiatives across all franchise outlets.',
  },
  {
    icon: <MapPin size={20} />,
    title: 'Local Advertising',
    subtitle: '2% of Gross Revenue/Month',
    desc: 'Dedicated funds for hyper-local marketing to drive foot traffic and boost community presence.',
  },
  {
    icon: <Cpu size={20} />,
    title: 'Technology Fee',
    subtitle: '$500/$750 per month',
    desc: 'Covers advanced proprietary systems to improve operations and elevate the customer experience.',
  },
];

const Investment = () => {
  return (
    <div className="bg-white text-gray-800">

      {/* INVESTMENT BREAKDOWN SECTION - Sleek and modern header */}
      <section className="py-20 px-6 sm:px-12 md:px-20 relative overflow-hidden bg-gray-50" aria-labelledby="investment-breakdown-heading">
        <div className="max-w-7xl mx-auto text-center">
          <h2 id="investment-breakdown-heading" className="text-4xl sm:text-5xl font-extrabold text-[#6D0707] tracking-tight mb-4">
            Franchise Investment Models
          </h2>
          <p className="max-w-3xl mx-auto text-xl text-gray-600 mb-16">
            Choose the perfect model to achieve your business goals—from high-efficiency quick service to premium, elevated dining.
          </p>

          <div className="flex flex-col gap-16"> {/* Changed from grid to flex-col for alternating layout */}

            {/* 1. FAST CASUAL - Image on the left, text on the right (default order) */}
            <div className="flex flex-col lg:flex-row items-center gap-12 bg-white rounded-3xl shadow-xl overflow-hidden group transition-all duration-700 hover:shadow-2xl">
              {/* Image Section */}
              <div className="relative w-full lg:w-1/2 h-[300px] sm:h-[350px] lg:h-[500px] overflow-hidden">
                <FastCasualImageSlider  images={extendedImages} duration={3000} />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition duration-700" />
              </div>

              {/* Info Card */}
              <div className="p-8 lg:p-10 space-y-6 w-full lg:w-1/2" aria-labelledby="fast-casual-heading" role="region">
                <div className="flex items-center gap-3">
                  <div className="bg-yellow-500 text-white p-2 rounded-full shadow-md">
                    <Home size={20} aria-hidden="true" />
                  </div>
                  <h3 id="fast-casual-heading" className="text-2xl font-bold text-gray-900">
                    Fast Casual Concept
                  </h3>
                </div>

                <p className="text-gray-600 leading-relaxed text-base border-l-4 border-yellow-400 pl-4 ">
                  Perfect for entrepreneurs seeking high-efficiency and a lower-cost entry into the market.
                </p>

                <ul className="space-y-4">
                  <InfoItem
                    icon={<DollarSign />}
                    label="Startup Investment (Estimated)"
                    value="$185,000 – $400,000"
                  />
                  <InfoItem
                    icon={<FileText />}
                    label="Initial Franchise Fee"
                    value="$36,000"
                  />
                  <InfoItem
                    icon={<Star />}
                    label="Model Focus"
                    value="Efficiency, Speed, High-Traffic Locations"
                  />
                </ul>
              </div>
            </div>

            {/* 2. FINE DINING - Image on the right, text on the left for large screens */}
            <div className="flex flex-col lg:flex-row-reverse items-center gap-12 bg-white rounded-3xl shadow-xl overflow-hidden group transition-all duration-700 hover:shadow-2xl">
              {/* Image Section */}
              <div className="relative w-full lg:w-1/2 h-[300px] sm:h-[350px] lg:h-[500px]">
                <FineDiningImageSlider images={extendedImages1} duration={3000} />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition duration-500" />
              </div>

              {/* Info Card */}
              <div className="p-8 lg:p-10 space-y-6 w-full lg:w-1/2" role="region" aria-labelledby="fine-dining-heading">
                <div className="flex items-center gap-3">
                  <div className="bg-[#6D0707] text-white p-2 rounded-full shadow-md">
                    <Wine size={20} aria-hidden="true" />
                  </div>
                  <h3 id="fine-dining-heading" className="text-2xl font-bold text-gray-900">
                    Fine Dining Experience
                  </h3>
                </div>

                <p className="text-gray-600 leading-relaxed text-base border-l-4 border-[#6D0707] pl-4 py-1">
                  Ideal for owners looking to create a high-end dining experience with elevated revenue potential.
                </p>

                <ul className="space-y-4">
                  <InfoItem
                    icon={<DollarSign />}
                    label="Startup Investment (Estimated)"
                    value="$324,000 – $629,000"
                  />
                  <InfoItem
                    icon={<FileText />}
                    label="Initial Franchise Fee"
                    value="$45,000"
                  />
                  <InfoItem
                    icon={<Star />}
                    label="Model Focus"
                    value="Ambiance, Service, Elevated Cuisine"
                  />
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- ONGOING INVESTMENT SECTION - Dynamic and Engaging --- */}
      <section className="py-24  px-4 sm:px-8 md:px-16 lg:px-24 bg-gray-50 relative overflow-hidden">

        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Content - Focus on the value proposition */}
          <div className="lg:sticky lg:top-10 bg-gray-50 rounded-3xl p-8 md:p-12 shadow-inner border border-gray-100 h-full">
            <h2 className="text-4xl md:text-4xl lg:text-3xl font-extrabold mb-4 leading-tight">
              Ongoing Partnership & Support
            </h2>
            <p className="text-gray-600 text-md sm:text-xl mb-8">
              Our commitment goes beyond the initial investment. The ongoing fees are reinvested directly into your success, providing industry-leading tools, powerful marketing, and dedicated support from our expert team.
            </p>
          <div className="relative p-8 bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
  <svg
    className="absolute top-6 left-6 w-10 h-10 text-gray-200 dark:text-gray-700"
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M7.17 6A5.17 5.17 0 0 0 2 11.17v6.66A.17.17 0 0 0 2.17 18H8a.17.17 0 0 0 .17-.17v-6.66A5.17 5.17 0 0 0 3 6h4.17zM18.17 6A5.17 5.17 0 0 0 13 11.17v6.66a.17.17 0 0 0 .17.17H19a.17.17 0 0 0 .17-.17v-6.66A5.17 5.17 0 0 0 14 6h4.17z"/>
  </svg>

  <p className="relative text-lg leading-relaxed text-gray-700 dark:text-gray-300 mt-6 pl-12">
    Our partnership doesn’t stop after delivery. You’ll receive ongoing performance analysis,
    proactive strategy adjustments, and access to exclusive resources designed to keep your brand
    ahead of the competition.
  </p>
</div>


            <div className='mt-5'>
              <Link href="/contact" passHref legacyBehavior>
              <a 
                className="inline-flex items-center justify-center bg-[#6D0707] text-white py-3 px-10 rounded-full font-semibold text-lg shadow-lg hover:bg-red-700 transition-all duration-300 transform hover:scale-[1.02] active:scale-95 group"
                aria-label="Contact us to join our franchise"
              >
                Start Your Journey
                <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </Link>
            </div>
          </div>

          {/* Right Content - Cards in a modern grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {cards.map((card, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl  bg-white shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-2xl hover:border-yellow-300"
                aria-labelledby={`${card.title.toLowerCase().replace(/\s+/g, '-')}-heading`} role="region"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-yellow-500/10 text-yellow-600 p-3 rounded-xl">
                    {card.icon}
                  </div>
                  <div>
                    <h3 id={`${card.title.toLowerCase().replace(/\s+/g, '-')}-heading`} className="text-xl font-bold text-gray-900">{card.title}</h3>
                    <p className="text-lg text-[#6D0707] font-semibold">{card.subtitle}</p>
                  </div>
                </div>
                
                <p className="text-md text-gray-500 mt-3 border-t border-gray-100 pt-3">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Investment;