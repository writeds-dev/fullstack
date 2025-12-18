import React from 'react';
import Image from 'next/image';


const processSteps = [
  {
    step: "STEP 1",
    title: "Customer Comes In",
    description: "Customers walk into the Food Express outlet. The layout is simple and easy to navigate.",
    icon: "/express/1.png", 
  },
  {
    step: "STEP 2",
    title: "Place the Order",
    description: "Customers check the menu and place orders at the counter. Digital payment focus.",
    icon: "/express/2.png", 
  },
  {
    step: "STEP 3",
    title: "Food Preparation",
    description: "Food is prepared quickly using standardized recipes and efficient processes.",
    icon:"/express/3.png", 
  },
  {
    step: "STEP 4",
    title: "Order Pickup",
    description: "Once ready, the order number is called. Customers collect food directly.",
    icon: "/express/4.png",
  },
  {
    step: "STEP 5",
    title: "Take Away",
    description: "The customer takes the food and leaves. No table service involved.",
    icon: "/express/6.png", 
  },
];

const ExpressProcess = () => {
  return (
    <section className="bg-white text-black py-24 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-24 tracking-tight">
          Five <span className='text-red-800'>Step</span> Process
        </h2>

        <div className="relative">
          {/* Timeline Line (Desktop) */}
          <div className="hidden lg:block absolute top-[64px] left-0 w-full h-[2px] bg-gray-100 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 relative z-10">
            {processSteps.map((item, index) => (
              <div key={index} className="flex flex-col group">
                
                {/* Step Label */}
                <span className="text-md font-black text-black tracking-[0.2em]  mb-6 transition-colors group-hover:text-red-800">
                  {item.step}
                </span>

                {/* ICON CONTAINER */}
                <div className="relative mb-10">
                  <div className="w-16 h-16 bg-white border-2 border-gray-100 rounded-2xl flex items-center justify-center text-gray-400 shadow-sm transition-all duration-500 group-hover:border-red-800 group-hover:text-red-800 group-hover:shadow-xl group-hover:shadow-red-800/10 group-hover:-translate-y-2 group-hover:rotate-6 overflow-hidden">
                    
                    {/* Logic: Check if icon is a string (path) or a Component */}
                    {typeof item.icon === 'string' ? (
                      <div className="relative w-10 h-10 transition-transform group-hover:scale-110">
                        <Image 
                          src={item.icon} 
                          alt={item.title} 
                          fill 
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      item.icon
                    )}
                    
                    {/* Hover Indicator Dot */}
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-red-800 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300 border-2 border-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-bold leading-tight text-gray-900 transition-colors group-hover:text-red-800">
                    {item.title}
                  </h3>
                  
                  <p className="text-gray-500 text-md leading-relaxed font-light group-hover:text-gray-700 transition-colors">
                    {item.description}
                  </p>
                </div>
                
                {/* Mobile Connector */}
                <div className="lg:hidden w-[2px] h-10 bg-gray-100 mt-8 ml-8" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpressProcess;