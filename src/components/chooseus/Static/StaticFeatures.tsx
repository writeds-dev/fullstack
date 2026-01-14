import Image from 'next/image';
import Link from 'next/link';
import {
  FaUtensils,
  FaPepperHot,
  FaStar,
  FaStoreAlt,
  FaHandsHelping,
  FaChartLine,
} from 'react-icons/fa';
import { ArrowUpRight } from 'lucide-react';

const features = [
  {
    icon: <FaUtensils />,
    title: 'Chef-Independent Operations',
    desc: 'Simplified, standardized recipes ensure consistent quality without relying on a head cheff.',
    image: '/Mission/chef2.webp',
  },
  {
    icon: <FaPepperHot />,
    title: 'Authentic Indian Cuisine',
    desc: 'A menu crafted with genuine Indian spices and flavors, offering a true taste of India.',
    image: '/Mission/casual.webp',
  },
  {
    icon: <FaStar />,
    title: 'Established Brand',
    desc: 'A trusted name with a track record of successful locations.',
    image: '/Mission/build2.webp',
  },
  {
    icon: <FaStoreAlt />,
    title: 'Ownership Models',
    desc: 'Choose between full-service Fine Dining or Fast Casual to match your market and vision.',
    image: '/Mission/3.webp',
  },
  {
    icon: <FaHandsHelping />,
    title: 'Comprehensive Support',
    desc: 'Assistance in training, operations, marketing, and management for your success.',
    image: '/Investment/support.webp',
  },
  {
    icon: <FaChartLine />,
    title: 'Proven Success',
    desc: 'Proven success with restaurants operating in Florida, Texas, Chicago, and expanding to additional locations soon.',
    image: '/About/newmap.webp',
  },
];

const Feature = () => {
  return (
    <section className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Modern Minimalist Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 border-b border-gray-100 pb-12">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-light tracking-tighter text-gray-900 leading-[0.9]">
              The <span className="font-serif  text-red-800">Advantage</span> of <br />
              <span className="font-bold uppercase tracking-tight">Partnering.</span>
            </h2>
          </div>
          <div className="max-w-xs">
            <p className="text-gray-800 text-md md:text-base leading-relaxed">
              Step into a legacy where culture and innovation converge to deliver a high-yield franchise experience.
            </p>
          </div>
        </div>

        {/* Dynamic Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
          {features.map((item, i) => (
            <div key={i} className="group flex flex-col space-y-6">

              {/* Image with Floating Frame Effect */}
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 rounded-sm">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
                {/* Number Overlay */}
                <div className="absolute top-4 right-4 text-white/50 font-serif italic text-xl">
                  0{i + 1}
                </div>
              </div>

              {/* Text Content */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-red-50 text-red-800 rounded-full group-hover:bg-red-800 group-hover:text-white transition-colors duration-300">
                    {item.icon}
                  </div>
                  <Link href="/contact" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="text-gray-400 hover:text-red-800" />
                  </Link>
                </div>

                <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-md leading-relaxed group-hover:text-gray-700">
                  {item.desc}
                </p>

                <div className="pt-2">
                  <div className="h-[1px] w-full bg-gray-100 group-hover:bg-red-800 transition-colors duration-500"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Callout */}
        <div className="mt-24 p-12 bg-gray-700  text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64  blur-[100px] "></div>
          <h3 className="text-3xl md:text-4xl font-light mb-6">Ready to start your <span className=" font-serif">Journey?</span></h3>
          <Link href="/contact">
            <button className="bg-white text-black cursor-pointer px-12 py-4 rounded-full font-bold hover:bg-red-800 hover:text-white transition-all duration-300 shadow-xl">
              Get Started Now
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Feature;