import React from 'react';
import Image from 'next/image';
import {
  Search,
  Calendar,
  Settings,
  MapPin,
  Home,
  Users,
  Wallet,
  Target,
} from 'lucide-react';

const cards = [
  { id: 1, title: 'Guest Friendliness', Icon: Search, desc: 'We prioritize our guests in our every action and decision.', color: 'text-red-700', bgColor: 'bg-red-50' },
  { id: 2, title: 'Hospitality', Icon: Calendar, desc: 'We aim to welcome everyone with warmth, care, and respect.', color: 'text-orange-700', bgColor: 'bg-orange-50' },
  { id: 3, title: 'Integrity', Icon: Settings, desc: 'We uphold ethical standards in all our operations.', color: 'text-amber-700', bgColor: 'bg-amber-50' },
  { id: 4, title: 'Creative', Icon: MapPin, desc: 'Our talented kitchen staff strive to innovate and bring new flavors.', color: 'text-rose-700', bgColor: 'bg-rose-50' },
  { id: 5, title: 'Committed', Icon: Home, desc: 'We are committed to our mission, our guests, and our team.', color: 'text-red-800', bgColor: 'bg-red-50' },
  { id: 6, title: 'Teamwork', Icon: Users, desc: 'Our team exhibits collaborative culture to achieve excellence.', color: 'text-orange-800', bgColor: 'bg-orange-50' },
  { id: 7, title: 'Authenticity', Icon: Wallet, desc: 'We are always true to our roots and traditions.', color: 'text-amber-800', bgColor: 'bg-amber-50' },
  { id: 8, title: 'Eco Friendliness', Icon: Target, desc: 'We commit to environmental sustainability through eco-practices.', color: 'text-rose-800', bgColor: 'bg-rose-50' },
];

const Values = () => {
  return (
    <section className="bg-white py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Headline Section */}
        <div className="text-center mb-24 space-y-4">
          <h2 className="text-sm font-bold tracking-[0.4em] uppercase text-red-700">The Soul of Tabla</h2>
          <h3 className="text-5xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase leading-none">
            Our Core <span className="font-serif text-red-800 tracking-normal"> Values.</span>
          </h3> 
          <div className="h-1.5 w-24 bg-red-700 mx-auto rounded-full"></div>
        </div>

        {/* --- Block 1: Left Cards, Right Image --- */}
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-32">
          {/* Grid of 4 Cards */}
          <div className="lg:w-3/5 order-2 lg:order-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {cards.slice(0, 4).map(({ id, title, Icon, desc, color, bgColor }) => (
                <div key={id} className="group relative bg-white border border-gray-100 p-8 rounded-[2rem] hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                  <div className={`w-14 h-14 mb-6 flex items-center justify-center rounded-2xl ${bgColor} ${color} group-hover:scale-110 transition-transform`}>
                    <Icon size={24} strokeWidth={2.5} />
                  </div>
                  <h4 className="text-xl font-black text-gray-900 mb-3 uppercase tracking-tight group-hover:text-red-700 transition-colors">
                    {title}
                  </h4>
                  <p className="text-gray-500 text-sm leading-relaxed font-light">
                    {desc}
                  </p>
                  <div className="absolute top-6 right-8 text-4xl font-black text-gray-500 group-hover:text-red-50 -z-0 transition-colors">
                    0{id}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Big Image 1 */}
          <div className="lg:w-2/5 order-1 lg:order-2">
            <div className="relative aspect-[4/5]  overflow-hidden shadow-2xl border-[12px] border-gray-50 group">
              <Image src="/Home/Laknona.webp" fill alt="Value Image" className="object-cover transition-transform duration-1000 group-hover:scale-110" />
            </div>
          </div>
        </div>

        {/* --- Block 2: Right Cards, Left Image --- */}
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Big Image 2 */}
          <div className="lg:w-2/5">
            <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-gray-50 group">
              <Image src="/Home/Schamburg.webp" fill alt="Value Image" className="object-cover transition-transform duration-1000 group-hover:scale-110" />
            </div>
          </div>

          {/* Grid of 4 Cards */}
          <div className="lg:w-3/5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {cards.slice(4, 8).map(({ id, title, Icon, desc, color, bgColor }) => (
                <div key={id} className="group relative bg-white border border-gray-100 p-8 rounded-[2rem] hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                  <div className={`w-14 h-14 mb-6 flex items-center justify-center rounded-2xl ${bgColor} ${color} group-hover:scale-110 transition-transform`}>
                    <Icon size={24} strokeWidth={2.5} />
                  </div>
                  <h4 className="text-xl font-black text-gray-900 mb-3 uppercase tracking-tight group-hover:text-red-700 transition-colors">
                    {title}
                  </h4>
                  <p className="text-gray-500 text-sm leading-relaxed font-light">
                    {desc}
                  </p>
                  <div className="absolute top-6 right-8 text-4xl font-black text-gray-50 group-hover:text-red-50 -z-0 transition-colors">
                    0{id}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Values;