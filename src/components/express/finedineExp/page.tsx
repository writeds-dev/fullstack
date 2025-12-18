import Image from 'next/image'; // Import Image component

const packages = [
  {
    title: 'First-time franchise investors ',
    image: 'https://images.unsplash.com/photo-1554260570-e9689a3418b8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGludmVzdG9yfGVufDB8fDB8fHww',
    description: 'A low-risk, high-support entry into the food industry with a proven, easy-to-run business model.',
  },
  {
    title: 'Multi-unit restaurant operators ',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVzdHVyYW50fGVufDB8fDB8fHww',
    description: 'Built for rapid scaling with standardized systems that ensure consistent profits across multiple sites.',
  },
  {
    title: 'Food court & airport developers ',
    image: 'https://images.unsplash.com/photo-1511214053397-d6c97488c8f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGZvb2QlMjBjb3VydHxlbnwwfHwwfHx8MA%3D%3D',
    description: 'Optimized for high-traffic zones with a compact footprint and lightning-fast service speed.',
  },
  {
    title: 'Fast casual owners expanding into Indian food',
    image: 'https://images.unsplash.com/photo-1707032207662-6e0b71e24628?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aW5kaWFuJTIwZm9vZCUyMGNoaW5lc3xlbnwwfHwwfHx8MA%3D%3D',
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
