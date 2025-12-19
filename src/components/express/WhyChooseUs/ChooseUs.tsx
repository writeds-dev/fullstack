import React from 'react';
import { Building2, Home, Briefcase, CheckCircle2, Phone } from 'lucide-react';

const TablaExpress = () => {
  const features = [
    {
      id: "01",
      title: "Built for Today’s Investor",
      desc: "Quick setup and flexible placement across high-traffic locations.",
      icon: <CheckCircle2 className="text-red-800 w-8 h-8" />,
    },
    {
      id: "02",
      title: "Modern Dining Appeal",
      desc: "Strong appeal to Gen Z, Millennials & busy professionals.",
      icon: <CheckCircle2 className="text-red-800 w-8 h-8" />,
    },
    {
      id: "03",
      title: "High Volume Efficiency",
      desc: "Faster service equals higher daily order volume and throughput.",
      icon: <CheckCircle2 className="text-red-800 w-8 h-8" />,
    },
    {
      id: "04",
      title: "Scalable Growth",
      desc: "Designed for rapid expansion and consistent quality control.",
      icon: <CheckCircle2 className="text-black w-8 h-8" />, 
    },
  ];

  return (
    <div className="bg-white font-sans text-slate-900 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-8">
          <div className="md:w-1/2">
            <h4 className="text-red-800 font-bold tracking-widest text-sm mb-2 uppercase">
              Why Choose Us
            </h4>
            <h2 className="text-4xl md:text-5xl  text-slate-900 leading-tight">
            THE <span className='text-red-800'>INDIAN</span> EXPRESS MODEL
            </h2>
          </div>
          <div className="md:w-1/2 flex flex-col md:flex-row gap-6">
            <p className="text-slate-500 text-md leading-relaxed max-w-sm">
              Combining national brand power with the surgical efficiency of 
              a modern QSR operation. We redefine what's possible for investors.
            </p>
            <div className="flex items-center gap-4">
              <div className="bg-red-800 p-4 rounded-sm">
                <Phone className="text-white w-6 h-6 fill-current" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Phone No:</p>
                <p className="text-md font-bold text-slate-900">+1 (689) 698-9212</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="lg:w-1/3 relative">
            <img
              src="/express/13.png" 
              alt="Construction Professional"
              className="w-full h-[500px] lg:h-full object-cover"
            />
            <div className="absolute top-0 left-0 w-8 h-full bg-red-800 -translate-x-full hidden lg:block"></div>
          </div>
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((item, index) => (
              <div 
                key={index} 
                className={`p-8 border-2 ${index === 3 ? 'border-slate-900' : 'border-orange-100'} flex flex-col justify-between min-h-[220px] transition-all hover:shadow-lg`}
              >
                <div className="flex justify-between items-start">
                  <h3 className="text-2xl font-bold text-slate-900 max-w-[180px]">
                    {item.title}
                  </h3>
                  {item.icon}
                </div>
                <p className="text-slate-500 text-sm mt-4">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TablaExpress;