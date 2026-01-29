import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const packages = [
  {
    title: 'Full-Service Dining',
    image: '/FineDine/Full-Dine.webp',
    description: 'Bespoke seating arrangements for in-house fine dining, hosting up to 150 guests.',
    tag: 'Hospitality'
  },
  {
    title: 'Expansive Menu',
    image: '/FineDine/menu.webp',
    description: 'A symphony of Indian, Chinese, and Thai authentic flavors and modern fusion.',
    tag: 'Culinary'
  },
  {
    title: 'Full Bar',
    image: '/FineDine/bar.webp',
    description: 'Curated alcoholic and non-alcoholic beverages to elevate your palate.',
    tag: 'Beverages'
  },
  {
    title: 'Events',
    image: '/FineDine/event.webp',
    description: 'Transform special occasions into unforgettable celebrations at your venue.',
    tag: 'Moments'
  },
];

export default function ElegantFinePackages() {
  return (
    <section className="bg-[#FCFBFA] py-24 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-baseline mb-20 gap-8">
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-[1px] bg-[#7D0C0C]"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#7D0C0C]">Exclusivity</span>
            </div>
            <h2 className="text-5xl md:text-5xl font-black text-gray-900 tracking-tighter leading-[0.85] uppercase">
              The <span className="text-transparent font-outline" style={{ WebkitTextStroke: '1px #111' }}>FineDine</span> 
              <em className="font-serif italic text-[#7D0C0C] lowercase font-normal"> experience</em>
            </h2>
          </div>
          <div className="lg:max-w-xs">
            <p className="text-gray-500 text-sm leading-relaxed border-l border-gray-200 pl-6">
              Indulge in our carefully curated culinary adventures designed for the discerning palate.
            </p>
          </div>
        </div>

        {/* Staggered Package Cards */}
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg, index) => (
            <div
              key={pkg.title}
              className={`group relative flex flex-col ${index % 2 !== 0 ? 'lg:pt-16' : ''} transition-all duration-700`}
            >
              {/* Image Container */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-gray-100 shadow-sm transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2">
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                
                {/* Floating Tag */}
                <div className="absolute top-4 left-4">
                  <span className="bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest text-black">
                    {pkg.tag}
                  </span>
                </div>
              </div>

              {/* Content Box */}
              <div className="pt-6 space-y-3">
                <div className="flex justify-between items-start">
                   <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-[#7D0C0C] transition-colors">
                    {pkg.title}
                  </h3>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight className="w-4 h-4 text-[#7D0C0C]" />
                  </div>
                </div>
                
                <p className="text-sm text-gray-500 leading-relaxed font-light">
                  {pkg.description}
                </p>
                
                <div className="pt-2">
                  <div className="w-0 h-[1px] bg-[#7D0C0C] group-hover:w-full transition-all duration-500" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Decorative Label */}
        <div className="mt-32 flex justify-center">
          <div className="flex flex-col items-center gap-4 text-center">
             <div className="w-px h-20 bg-black"></div>
             <p className="text-xl font-black uppercase tracking-[0.6em] text-black">Since 2008</p>
          </div>
        </div>

      </div>
    </section>
  );
}