import React from 'react'
import Image from 'next/image'
import {
  Coffee,
  ForkKnife,
  CheckCircle,
  Handshake,
  Leaf,
  TrendingUp,
} from 'lucide-react';

const features = [
  {
    title: 'Real Indian Cuisine',
    icon: <ForkKnife size={24} />,
    desc: 'A soulful journey through India’s diverse culinary heritage, crafted using authentic ingredients, traditional techniques, and modern finesse. Each dish reflects deep-rooted flavors, carefully balanced spices, and a commitment to preserving the true essence of Indian cuisine while presenting it in an elevated, contemporary form.',
    image: "/FineDine/finedine.webp"
  },
  {
    title: 'Hybrid Business Model',
    icon: <Coffee size={24} />,
    desc: 'A unique and future-ready dining concept that seamlessly combines the sophistication of fine dining with the efficiency and accessibility of fast casual service. This hybrid approach allows guests to enjoy premium-quality food in a refined setting while maintaining speed, convenience, and flexibility for modern lifestyles.',
    image: "/FineDine/bar.webp"
  },
  {
    title: 'Chef-Driven Consistency',
    icon: <CheckCircle size={24} />,
    desc: 'Guided by experienced chefs and standardized culinary systems, every recipe is perfected, documented, and executed with precision. This ensures that guests experience the same authentic taste, quality, and presentation across all locations, maintaining the integrity of the brand at every touchpoint.',
    image: "/FineDine/menu.webp"
  },
  {
    title: 'Heritage Hospitality',
    icon: <Handshake size={24} />,
    desc: 'Hospitality inspired by India’s age-old traditions of warmth, respect, and generosity, where every guest is treated like family. From attentive service to thoughtful details, the experience is designed to create comfort, connection, and lasting memories rooted in cultural values.',
    image: "/FineDine/event.webp"
  },
];

const TimelineChooseUs = () => {
  return (
    <section className="bg-white py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-32 space-y-4">
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#7D0C0C]">
            The Competitive Edge
          </span>
          <h2 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter uppercase leading-none">
            What Sets <span className="text-transparent" style={{ WebkitTextStroke: '1px #111' }}>Tabla</span> Apart
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto font-light italic">
            "It’s not just about food; it’s about the philosophy of the kitchen."
          </p>
        </div>

        {/* Vertical Timeline Path */}
        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gray-100 hidden lg:block -translate-x-1/2" />

          <div className="space-y-32 lg:space-y-12">
            {features.map((item, index) => (
              <div 
                key={index} 
                className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-0 ${
                  index % 2 !== 0 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image Side */}
                <div className="w-full lg:w-1/2 flex justify-center lg:px-20">
                  <div className="relative group w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-[#7D0C0C]/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                {/* Timeline Node (The Circle in the middle) */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 bg-white border border-gray-100 rounded-full items-center justify-center z-10 shadow-sm transition-colors group-hover:border-[#7D0C0C]">
                  <div className="w-2 h-2 rounded-full bg-[#7D0C0C]" />
                </div>

                {/* Content Side */}
                <div className={`w-full lg:w-1/2 lg:px-20 text-center ${index % 2 !== 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                  <div className={`flex items-center gap-4 mb-4 justify-center ${index % 2 !== 0 ? 'lg:justify-end' : 'lg:justify-start'}`}>
                    <div className="p-3 bg-gray-50 rounded-xl text-[#7D0C0C]">
                      {item.icon}
                    </div>
                    <span className="text-xs font-mono text-gray-400 tracking-widest">/ 0{index + 1}</span>
                  </div>
                  <h3 className="text-3xl font-black text-gray-900 uppercase tracking-tighter mb-4">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TimelineChooseUs