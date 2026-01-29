import Image from 'next/image';

const packages = [
  { image: '/FastCasual/fc-1.webp' },
  { image: '/FastCasual/fc-2.webp' },
  { image: '/FastCasual/fc-3.webp' },
  { image: '/FastCasual/fc-4.webp' },
  { image: '/FastCasual/fc-5.webp' },
  { image: '/FastCasual/fc-6.webp' },
  { image: '/Invest/i-6.jpg' },
];

const Gallery = () => {
  return (
    <section className="bg-white py-20 px-6 sm:px-10 md:px-20" aria-label="Image Gallery">
      <div className="max-w-7xl mx-auto">
        
        {/* Modern Clean Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
          <div className="relative">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-gray-900 uppercase leading-none">
              Must <span className="text-[#7D0C0C]">Experience</span>
            </h2>
            <p className="text-[#7D0C0C] font-serif  text-2xl mt-1">FastCasual</p>
            <div className="w-12 h-1 bg-yellow-500 mt-4"></div>
          </div>
          <p className="text-gray-500 text-base max-w-sm leading-relaxed font-light border-l border-gray-200 pl-6">
            A curated visual story of our finest flavors and atmosphere. Every frame captures a moment of culinary craft.
          </p>
        </div>

        {/* Structured Grid - Flex ki jagah CSS Grid use kiya hai symmetry ke liye */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative overflow-hidden bg-white group rounded-sm transition-all duration-500 shadow-sm hover:shadow-xl
                ${index === 0 ? 'md:col-span-2 md:row-span-1' : ''} // Pehli image ko highlight karne ke liye
              `}
            >
              <div className="relative aspect-square md:aspect-auto md:h-72 overflow-hidden">
                <Image
                  src={pkg.image}
                  alt={`Gallery Image ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110 ease-out"
                />
                
                {/* Minimal Overlay - Sirf hover par halka sa color highlight */}
                <div className="absolute inset-0 bg-[#7D0C0C]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                
                {/* Number Indicator - Top Right */}
                <span className="absolute top-4 right-4 text-white/50 font-mono text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  0{index + 1}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;