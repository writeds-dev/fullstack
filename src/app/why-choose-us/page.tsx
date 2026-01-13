import Image from "next/image";
import {  ArrowRight } from "lucide-react";
import Feature from "../../components/chooseus/Static/StaticFeatures";
import CallToAction from "../../components/chooseus/CallToAction/CallAction";
import Marquee from "@/components/chooseus/Marquee/page";
import Link from "next/link";
import E2VisaSection from "../../components/chooseus/VisaSection/chooseus";

export default function Chooseus() {
  return (
    <main className="min-h-screen bg-white text-[#1a1a1a]">
      {/* SECTION: Hero Split - Mobile optimized */}
      <section className="relative min-h-screen lg:min-h-[90vh] flex flex-col lg:flex-row items-stretch">
        
        {/* LEFT SIDE: Content */}
        {/* Mobile: Order 2 (Niche aayega) | Desktop: Order 1 */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-24 bg-white order-2 lg:order-1">
          <div className="max-w-xl space-y-8 lg:space-y-10">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-red-800 font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs">
                <span className="w-6 lg:w-8 h-[2px] bg-red-800"></span>
                <span>Established Excellence</span>
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tighter leading-[1] lg:leading-[0.95]">
                Why 
                <span className="font-serif text-red-800"> Choose</span> <br className="hidden sm:block" />
                <span className="font-bold uppercase">Tabla?</span>
              </h1>
            </div>

            <p className="text-lg lg:text-xl text-gray-500 leading-relaxed font-light border-l-2 border-gray-100 pl-5 lg:pl-6">
              Owning a Tabla franchise isn&apos;t just a business—it&apos;s a legacy. We provide the blueprint, you provide the passion.
            </p>

            <div className="flex flex-wrap gap-6 pt-2">
              <Link href="/contact" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto group relative overflow-hidden bg-[#1a1a1a] text-white px-8 lg:px-10 py-4 lg:py-5 rounded-full font-medium transition-all duration-500">
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    Partner With Us <ArrowRight className="group-hover:translate-x-2 transition-transform" size={18} />
                  </span>
                  <div className="absolute inset-0 bg-red-800 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Visual Storytelling */}
        {/* Mobile: Order 1 (Upar aayega) | Desktop: Order 2 */}
        <div className="w-full lg:w-1/2 min-h-[450px] sm:min-h-[600px] lg:h-auto relative bg-gray-50 order-1 lg:order-2">
          <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-2 sm:gap-4 p-3 sm:p-4">
            {/* Big vertical image */}
            <div className="row-span-2 relative rounded-xl sm:rounded-2xl overflow-hidden shadow-xl sm:shadow-2xl">
              <Image 
                src="/FineDine/Crousel/0.2.webp"
                fill
                priority
                alt="fine dining"
                className="object-cover hover:scale-110 transition-transform duration-1000"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-black/10"></div>
            </div>
            
            {/* Top right image */}
            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-lg sm:shadow-xl">
              <Image 
                src="/FineDine/Crousel/l-1.jpeg" 
                fill
                alt="restaurant ambience" 
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>

            {/* Bottom right: Stat Box */}
            <div className="bg-red-900 rounded-xl sm:rounded-2xl p-4 sm:p-8 flex flex-col justify-center text-white">
              <h3 className="text-xl sm:text-2xl lg:text-4xl font-bold mb-2">Top Rated</h3>
              <p className="opacity-90 text-[10px] sm:text-xs lg:text-sm leading-tight sm:leading-relaxed line-clamp-4 lg:line-clamp-none">
                Tabla Franchise is a smart investment for entrepreneurs seeking a proven, scalable, and support-driven business.
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="bg-white">
        <div className="h-12 lg:h-24 bg-gradient-to-b from-gray-50 to-white"></div>
        <div className="px-4 sm:px-8">
          <Feature />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 py-10 lg:py-20">
           <hr className="border-gray-100" />
        </div>
<Marquee/>
        <div className="px-4 sm:px-8">
          <E2VisaSection />
        </div>
        
        <div className="mt-10 lg:mt-20">
          <CallToAction />
        </div>
      </div>
    </main>
  );
}