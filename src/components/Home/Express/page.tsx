"use client"
import React, { useState } from 'react';
import { ArrowRight, Plus, X } from 'lucide-react';
import Form from '@/shared/form';

const SimpleTablaExpress = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const features = [
    { text: "Benefit from a compact express format with an optimized, high-efficiency kitchen setup", icon: <Plus className="w-5 h-5" /> },
    { text: "Ideal for high-traffic locations with a practical space requirement of 1,500–2,100 sq. ft", icon: <Plus className="w-5 h-5 text-red-800" /> },
    { text: "Receive two weeks of hands-on one on one comprehensive training before launch", icon: <Plus className="w-5 h-5 text-red-800" /> },
    { text: "Get dedicated on-site support during your Tabla Express opening", icon: <Plus className="w-5 h-5 text-red-800" /> },
    { text: "Operate under a clear, proven model with a $36,000 franchise fee, 6% royalty, and 2% marketing contribution", icon: <Plus className="w-5 h-5 text-red-800" /> },
    { text: "Serve the top 20 best-selling Tabla menu items, freshly prepared in small batches for consistent quality and fast service", icon: <Plus className="w-5 h-5" /> }
  ];

  return (
    <div className="bg-white text-slate-900 font-sans selection:bg-red-50 relative">
      
      {isModalOpen && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-md" 
            onClick={() => setIsModalOpen(false)}
          />
          <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full cursor-pointer transition-colors "
            >
              <X className="w-6 h-6 text-slate-400" />
            </button>
            <div className="p-8 md:p-12">
              <Form />
            </div>
          </div>
        </div>
      )}

      <section className="pt-24 pb-20 px-6 max-w-7xl mx-auto border-b border-slate-100">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="max-w-4xl justify-center items-center ">
            <div className="flex items-center gap-2 mb-6 text-red-800 font-bold uppercase tracking-[0.2em] text-[10px]">
              <span className="w-2 h-2 rounded-full bg-red-800"></span>
              Brand Since 2008
            </div>
            <h1 className="text-2xl md:text-5xl font-bold tracking-tighter leading-none mb-8">
              Tabla 
              <span className="text-red-800"> Express</span>
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed font-light">
              Leading Indian Restaurant & Catering Franchise Brand Since 2008 
            </p>
          </div>
          <div className="hidden lg:block pb-4">
             <div className="w-32 h-32 border border-slate-200 rounded-full flex items-center justify-center p-4 text-center">
                <span className="text-[10px] font-bold uppercase tracking-widest leading-tight">Quick Service Franchise</span>
             </div>
          </div>
        </div>
      </section>

      <section className="py-5 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 text-slate-900">
          <div className="lg:col-span-5">
            <h2 className="text-3xl mb-8 leading-tight tracking-tight">Ideal for Malls, Food Courts, and Airports.</h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-12">
              Built for today’s fast-moving consumer, Tabla Express is a quick-service version of Tabla—ideal for malls, food courts, airports, and high-traffic locations. The model is thoughtfully designed for a compact kitchen setup, smooth workflow, faster service, and operational efficiency.
            </p>
            
            <div className="space-y-8 border-t border-slate-100 pt-10">
               <div className="flex justify-between items-center">
                  <span className="text-sm font-bold uppercase tracking-widest text-slate-400">Franchise Fee</span>
                  <span className="text-3xl font-bold text-red-800">$36,000</span>
               </div>
               <div className="flex justify-between items-center">
                  <span className="text-sm font-bold uppercase tracking-widest text-slate-400">Requirement</span>
                  <span className="text-3xl font-bold">1.5k+ Sq. Ft.</span>
               </div>
               <div className="flex justify-between items-center">
                  <span className="text-sm font-bold uppercase tracking-widest text-slate-400">Model</span>
                  <span className="text-3xl font-bold">QSR Setup</span>
               </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[2.5rem] overflow-hidden bg-slate-50 aspect-square md:aspect-auto md:h-full group relative border border-slate-100">
              <img 
                src="/express/e-2.jpg" 
                alt="Tabla Express Outlet" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="text-2xl md:text:4xl lg:text-4xl  mb-6 tracking-tight text-slate-900">
                Why Choose <span className="text-red-800">Tabla Express?</span>
              </h3>
              <p className="text-slate-500 text-lg leading-relaxed">
                Tabla Express combines bold Indo-Chinese and Indian flavors with a compact, efficient setup built for high-traffic locations. 
                With a simplified menu centered around the top 20 best-selling items, it is designed to match modern dining habits while keeping operations streamlined.
              </p>
            </div>

            <div className="relative rounded-3xl overflow-hidden bg-slate-100 aspect-[4/3] shadow-xl">
              <img 
                src="/express/e-1.jpg" 
                className="w-full h-full object-cover duration-700" 
                alt="Service" 
              />
            </div>

            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center ml-[40rem] justify-center w-full md:w-80 px-8 py-5 border-2 cursor-pointer  text-white bg-red-800 rounded-full hover:bg-slate-900 hover:text-white transition-all group"
            >
              <span className="font-bold cursor-pointer uppercase tracking-widest text-sm">Apply For Franchise</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform ml-2" />
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="grid md:grid-cols-2 border-l border-t border-slate-400">
              {features.map((item, index) => {
                const isRed = index === 0 || index === 5;
                const isGray = index === 1 || index === 4;
                
                return (
                  <div 
                    key={index} 
                    className={`p-8 border-r border-b border-slate-400 transition-colors group ${
                      isRed ? 'bg-red-800 text-white' : 
                      isGray ? 'bg-slate-200 text-white' : 
                      'bg-white text-slate-800 hover:bg-red-50/30'
                    }`}
                  >
                    <div className={`mb-6 p-2 rounded-lg w-fit transition-colors ${
                      isRed ? 'bg-white/10' : 'bg-white shadow-sm group-hover:bg-white'
                    }`}>
                      {React.cloneElement(item.icon, { 
                        className: `w-5 h-5 ${isRed ? 'text-white' : 'text-red-800'}` 
                      })}
                    </div>
                    <p className={`font-medium text-md leading-relaxed ${isRed ? 'text-white' : 'text-slate-800'}`}>
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default SimpleTablaExpress;