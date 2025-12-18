import React from 'react';
import {  Zap, TrendingUp, Users } from 'lucide-react';

const TablaExpressSection = () => {
  const features = [
    {
      title: "Streamlined Kitchen",
      desc: "An efficient kitchen & labor model designed for high-speed QSR operations.",
      icon: <Zap className="w-8 h-8" />
    },
    {
      title: "High Throughput",
      desc: "Faster service equals higher daily order volume without sacrificing quality.",
      icon: <TrendingUp className="w-8 h-8" />
    },
    {
      title: "Modern Dining",
      desc: "Perfect for Gen Z, Millennials & professionals seeking quick Indian-Chinese fusion.",
      icon: <Users className="w-8 h-8" />
    }
  ];

  return (
    <div className="bg-white font-sans py-16 px-4 md:px-10  mx-auto">
      
      {/* Main Content Section */}
      <div className="flex flex-col lg:flex-row gap-16 items-center mb-20">
        
        {/* Left Image/Video Section */}
        <div className="relative w-full lg:w-1/2">
          {/* Badge: Express Model */}
          <div className="absolute -top-6 -left-6 z-20 bg-[#a50d12] text-white p-5 w-28 h-32 flex flex-col justify-center items-center rounded-sm shadow-xl">
             <div className="flex items-center gap-1">
               <span className="text-2xl font-bold uppercase tracking-tighter">Express</span>
             </div>
             <p className="text-[10px] uppercase font-bold text-center leading-tight mt-1">Model 2025</p>
          </div>

          {/* Image with Red Overlay */}
          <div className="relative overflow-hidden rounded-sm group">
            <div className="absolute inset-0 bg-[#a50d12]/40 z-10 mix-blend-multiply"></div>
            <img 
              src="/express/8.png" 
              alt="Tabla Express Kitchen" 
              className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Right Text Content */}
        <div className="w-full lg:w-1/2">
          <div className="flex items-center gap-2 mb-4">
             <span className="h-[2px] w-6 bg-[#a50d12]"></span>
             <span className="text-[#a50d12] font-bold text-sm tracking-widest uppercase">Designed to Scale Fast</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-[1.1] mb-6">
            The Indian Restaurant Express Model for Today’s Investor
          </h2>

          <p className="text-lg text-gray-700 font-medium mb-6">
            Tabla Express combines the power of a national brand with the efficiency of an Indian QSR Express operation.
          </p>

          <div className="space-y-4 text-gray-600 leading-relaxed text-sm md:text-base border-l-2 border-gray-100 pl-4">
            <p>• Best for quick setup across high-traffic locations.</p>
            <p>• Perfect for Indian Restaurant Express USA expansion.</p>
            <p>• Signature curries, wraps & rice bowls built for speed.</p>
          </div>

          {/* Action Quote Section */}
          <div className="mt-10 p-6 bg-gray-50 border-l-4 border-[#a50d12] rounded-r-lg">
            <h4 className="text-xl font-bold text-gray-900 mb-3">
              This Indian Chinese fusion is built for modern dining habits.
            </h4>
            <button className="bg-[#a50d12] text-white px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-black transition-colors duration-300">
              Get Express Overview
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Features/Menu Section */}
      <div className="text-center mb-10">
        <h3 className="text-3xl font-bold text-gray-900">Menu Built for Speed & Flavor</h3>
        <p className="text-gray-500 mt-2">Consistent taste across every location without sacrificing authenticity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((item, idx) => (
          <div key={idx} className="group flex items-start p-8 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-100 rounded-xl hover:border-[#a50d12]/30 hover:shadow-xl transition-all duration-300">
            <div className="mr-5 text-[#a50d12] bg-red-50 p-4 rounded-lg group-hover:bg-[#a50d12] group-hover:text-white transition-colors duration-300">
              {item.icon}
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TablaExpressSection;