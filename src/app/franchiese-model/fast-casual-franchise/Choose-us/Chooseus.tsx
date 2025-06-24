import React from 'react'
import { FaPepperHot, FaGlobeAsia, FaFireAlt, FaCogs } from "react-icons/fa";
import Image from 'next/image';
const cards = [
  {
    img: "/FastCasual/fresh.webp",
    title: "Fresh & Flavorful",
    desc: "Chef-driven menu with a modern twist on traditional recipes.",
    icon: <FaPepperHot className="text-[#7D0C0C] w-6 h-6" />,
  },
  {
    img: "/FastCasual/diverse.webp",
    title: "Diverse Influences",
    desc: "A menu that celebrates flavors from across India and beyond.",
    icon: <FaGlobeAsia className="text-[#7D0C0C] w-6 h-6" />,
  },
  {
    img: "/FastCasual/live.webp",
    title: "Live Cooking Experience",
    desc: "Guests enjoy watching their meals prepared in a vibrant, open kitchen.",
    icon: <FaFireAlt className="text-[#7D0C0C] w-6 h-6" />,
  },
  {
    img: "/FastCasual/model.webp",
    title: "Efficient Model",
    desc: "Streamlined operations with lower startup costs and high profitability potential.",
    icon: <FaCogs className="text-[#7D0C0C] w-6 h-6" />,
  },
];
const Chooseus = () => {
  return (
    <div>
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-center">
  {/* Section Heading */}
  <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-black mb-16 tracking-tight drop-shadow-lg">
    Why Choose <span className="text-[#7D0C0C]">Tabla</span> Fast Casual?
  </h2>

  {/* Info Rows */}
     <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {cards.map(({ img, title, desc, icon }, i) => (
        <div
          key={i}
          className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden flex flex-col md:flex-row items-stretch group"
        >
          {/* Image Section */}
         <div className="relative w-full md:w-1/2 h-64 md:h-auto">
  <Image
    src={img}
    alt={title}
    className="object-cover w-full h-full"
    width={500} 
    height={500} 
  />
</div>


          {/* Text Section */}
          <div className="flex flex-col justify-center px-6 py-8 md:py-10 md:px-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-100 p-3 rounded-full shadow-md">
                {icon}
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#7D0C0C] tracking-tight leading-snug group-hover:text-[#600808] transition-colors duration-300">
                {title}
              </h3>
            </div>
            <div className="w-14 h-[3px] bg-yellow-500 rounded-full mb-1"></div>
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
              {desc}
            </p>
          </div>
        </div>
      ))}
    </div>

  {/* Closing Value Proposition */}
  <div className="mt-20 relative bg-white border border-gray-200 shadow-2xl rounded-3xl px-8 py-14 sm:px-12 sm:py-16 max-w-5xl mx-auto text-center overflow-hidden">
  {/* Decorative Badge */}
  <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-[#7D0C0C] text-white w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-lg ring-4 ring-white z-10">
    🍛
  </div>

  {/* Title */}
  <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#7D0C0C] mb-6 tracking-tight">
    Why Fast Casual Indian Cuisine is the Future
  </h3>

  {/* Gradient Divider */}
  <div className="h-1 w-24 mx-auto bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 rounded-full mb-6"></div>

  {/* Paragraphs */}
  <div className="relative max-w-3xl mx-auto bg-yellow-50 border-l-4 border-yellow-400 shadow-lg p-6 sm:p-8 rounded-2xl space-y-5">
  {/* Optional Icon or Label */}
  <div className="flex items-center gap-3 mb-4">
    <div className="w-10 h-10 flex items-center justify-center bg-yellow-400/80 text-white font-bold rounded-full shadow-md">
      📌
    </div>
    <h4 className="text-lg font-semibold text-yellow-800">Franchise Insight</h4>
  </div>

  {/* Content Paragraphs */}
  <div className="text-gray-800 text-base sm:text-lg leading-relaxed space-y-5">
    <p>
      Indian cuisine is rapidly growing in popularity across the USA, offering a vibrant and flavorful dining experience that appeals to diverse customers. A fast casual franchise provides the perfect balance of quality, convenience, and affordability — making it an ideal business model for entrepreneurs seeking to tap into this expanding market.
    </p>
   <p>
  Tabla&apos;s franchise model delivers authentic Indian fusion cuisine through streamlined operations — perfect for passionate owners even without prior culinary expertise. Whether you&apos;re new to foodservice or a seasoned operator, Tabla offers the support and brand strength to help you succeed.
</p>

  </div>
</div>
</div>
</section>
    </div>
  )
}

export default Chooseus