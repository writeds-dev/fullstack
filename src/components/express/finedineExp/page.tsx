import Image from 'next/image'; // Import Image component

const packages = [
  {
    title: 'First-time franchise investors ',
    image: '/express/9.png',
    description: 'A low-risk, high-support entry into the food industry with a proven, easy-to-run business model.',
  },
  {
    title: 'Multi-unit restaurant operators ',
    image: '/express/9.png',
    description: 'Built for rapid scaling with standardized systems that ensure consistent profits across multiple sites.',
  },
  {
    title: 'Food court & airport developers ',
    image: '/express/9.png',
    description: 'Optimized for high-traffic zones with a compact footprint and lightning-fast service speed.',
  },
  {
    title: 'Fast casual owners expanding into Indian food',
    image: '/express/9.png',
    description:"Effortlessly add authentic Indian flavors to your portfolio without the operational complexity of traditional dining",
  },
];

export default function FinePackages() {
  return (
    <section className="bg-white text-gray-900 py-24 px-4 sm:px-8 md:px-20" aria-label="Fine Dining Packages">
      <div className="max-w-7xl mx-auto">
        {/* Heading and Description */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-[#7D0C0C]">
              Limited Territories <em className="italic font-serif text-black">High Demand</em> <span className="text-[#7D0C0C]">Act Early. </span>
            </h2>
            <div className="w-20 h-1 bg-yellow-500 mt-3 rounded"></div>
          </div>
          <p className="text-gray-600 text-lg max-w-md leading-relaxed">
           Express locations fill faster than traditional formats. 
Early partners gain first-mover advantage in high-traffic zones
          </p>
        </div>

        {/* Package Cards */}
        <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {packages.map((pkg) => (
            <div
              key={pkg.title}
              className="group overflow-hidden bg-white shadow-md hover:shadow-2xl border border-gray-100 transform hover:-translate-y-1 transition duration-300"
            >
              <div className="relative w-full h-60 overflow-hidden">
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  layout="fill" 
                  objectFit="cover" 
                    loading="lazy"
                  className="group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-xl font-bold text-[#7D0C0C] group-hover:text-yellow-600 transition-colors duration-300">
                  {pkg.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 group-hover:text-gray-800 leading-relaxed transition-colors duration-300">
                  {pkg.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
