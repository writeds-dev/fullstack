import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Landmark, BadgeCheck, PhoneCall } from 'lucide-react';

export default function TablaFranchise() {
  return (
    <section className="relative py-24 px-6 bg-[#fdfdfd] overflow-hidden">
      {/* Soft Decorative Background Text */}
      <div className="absolute -top-10 -left-10 text-[12rem] font-black text-gray-50 select-none pointer-events-none tracking-tighter opacity-40">
        VISA
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* IMAGE SIDE - Left (Desktop) / Top (Mobile) */}
          <div className="w-full lg:w-5/12 order-2 lg:order-1 relative">
            {/* Main Image Frame */}
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-2xl">
              <Image
                src="/shared/flight.webp"
                alt="E2 Visa Pathway"
                fill
                className="object-cover transition-transform duration-[3000ms] hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              
              {/* Bottom Content on Image */}
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-[2px] w-8 bg-red-500"></div>
                  <span className="text-xs font-bold uppercase tracking-widest">Global Expansion</span>
                </div>
                <p className="text-lg font-medium">Your gateway to the American Dream through hospitality.</p>
              </div>
            </div>

            {/* Decorative "Floating" Square Behind */}
            <div className="absolute -top-6 -right-6 w-full h-full border-2 border-red-800/10 rounded-[2.5rem] -z-10 translate-x-4 translate-y-4"></div>
          </div>

          {/* CONTENT SIDE - Right (Desktop) / Bottom (Mobile) */}
          <div className="w-full lg:w-7/12 order-1 lg:order-2 space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl font-thin text-gray-900 leading-tight">
                Unlock Your
                <span className="text-red-800"> E2 Visa Path</span> <br />
                With Tabla.
              </h2>
              <div className="h-1.5 w-24 bg-red-800 rounded-full"></div>
            </div>

            <p className="text-xl text-gray-600 leading-relaxed font-light">
              Invest in more than a restaurant — <span className="text-gray-900 font-semibold">invest in your family's legacy.</span> We provide the operational blueprint required for E2 Visa qualification, helping you build a life in the U.S.
            </p>

            {/* Benefit Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <Landmark className="text-red-800 shrink-0" size={28} />
                <div>
                  <h4 className="font-bold text-gray-900">Proven Model</h4>
                  <p className="text-sm text-gray-500">Standardized systems that immigration authorities trust.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <BadgeCheck className="text-red-800 shrink-0" size={28} />
                <div>
                  <h4 className="font-bold text-gray-900">Full Support</h4>
                  <p className="text-sm text-gray-500">From site selection to staff training and operations.</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 pt-6">
              <Link href="/contact">
                <button className="flex items-center justify-center gap-3 bg-red-800 hover:bg-black text-white px-8 py-5 rounded-xl font-bold transition-all duration-300 group">
                  Start Your Application
                  <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                </button>
              </Link>
              
              <Link href="tel:+16896989212" className="flex items-center justify-center gap-4 group">
                <div className="p-4 bg-white border border-gray-100 shadow-sm rounded-full group-hover:bg-red-50 transition-colors">
                  <PhoneCall size={20} className="text-red-800" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Call Expert</span>
                  <span className="font-bold text-gray-900">+1 (689) 698-9212</span>
                </div>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}