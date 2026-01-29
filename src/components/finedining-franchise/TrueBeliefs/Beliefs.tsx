import { FC } from 'react'
import { Star, Heart, TrendingUp, Users, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'

const Beliefs: FC = () => {
  const secondaryBeliefs = [
    {
      title: "A Culinary Journey Like No Other",
      desc: "Our diverse menu brings guests back again and again for unforgettable flavor journeys.",
      icon: <Star className="w-5 h-5" />
    },
    {
      title: "Create Moments that Matter",
      desc: "You're not just serving food—you're crafting meaningful memories for every guest.",
      icon: <Heart className="w-5 h-5" />
    },
    {
      title: "A Proven Path for Growth",
      desc: "Join a profitable model with a proven track record and thriving locations.",
      icon: <TrendingUp className="w-5 h-5" />
    }
  ];

  return (
    <section className="bg-white py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-[2px] bg-[#7D0C0C]"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#7D0C0C]">Our Core Philosophy</span>
            </div>
            <h2 className="text-5xl md:text-4xl font-black text-gray-900 tracking-tighter leading-[0.85] uppercase">
              What Tabla 
              <span className="text-red-800 font-outline" style={{ WebkitTextStroke: '1px #ffffff' }}> Franchise</span> Believes in
            </h2>
          </div>
          <p className="text-gray-500 text-lg max-w-sm leading-relaxed border-l-2 border-gray-100 pl-6">
            Our principles guide every franchisee on a journey of support, quality, and lasting impact.
          </p>
        </div>

        {/* Main Content: Split Narrative */}
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Image Side with Decorative Element */}
          <div className="w-full lg:w-1/2 relative group">
            <div className="absolute -top-6 -left-6 w-24 h-24 border-t-2 border-l-2 border-[#7D0C0C] -z-10 group-hover:top-0 group-hover:left-0 transition-all duration-500"></div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="/FineDine/Crousel/03.webp" 
                alt="Premium restaurant franchise opportunities" 
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                loading="lazy"
              />
            </div>
            {/* Stat Floating Badge */}
            <div className="absolute -bottom-8 -right-8 bg-black p-8 rounded-2xl text-white shadow-2xl hidden md:block">
               <p className="text-xs font-bold uppercase tracking-widest text-white mb-1">Founding Value</p>
               <p className="text-xl font-bold">Integrity In Every Dish</p>
            </div>
          </div>

          {/* Feature List Side */}
          <div className="w-full lg:w-1/2 space-y-12">
            
            {/* Feature 1 */}
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-14 h-14 bg-[#7D0C0C]/5 rounded-2xl flex items-center justify-center text-[#7D0C0C]">
                <Users className="w-6 h-6" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-gray-900">Start Strong with Expert Support</h3>
                <p className="text-gray-500 leading-relaxed font-light text-lg">
                  We walk with you every step of the way, from hands-on training to personal onsite support that ensures your success.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-14 h-14 bg-[#7D0C0C]/5 rounded-2xl flex items-center justify-center text-[#7D0C0C]">
                <Star className="w-6 h-6" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-gray-900">A Premium Brand for Guests to Trust</h3>
                <p className="text-gray-500 leading-relaxed font-light text-lg">
                  Tabla is more than a name—it is a trusted symbol of excellence in modern Indian dining across the globe.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Cards Section */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-gray-100">
          {secondaryBeliefs.map((item, idx) => (
            <div key={idx} className="p-10 border-b md:border-b-0 md:border-r border-gray-100 last:border-r-0 hover:bg-gray-50 transition-colors">
              <div className="text-[#7D0C0C] mb-6">{item.icon}</div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Beliefs