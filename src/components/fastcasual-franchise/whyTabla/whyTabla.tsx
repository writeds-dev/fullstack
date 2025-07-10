

import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle,
  ChefHat,
  TrendingUp,
  Award,
  UtensilsCrossed,
} from "lucide-react";
import { FC, ReactNode } from "react";

interface Feature {
  icon: ReactNode; 
  title: string;
  desc: string;
}

const bulletPoints: string[] = [
  "Available in most locations across the USA",
  "Comprehensive training & marketing support",
  "No need for a professional chef",
  "Highly scalable, turnkey model",
];

const features: Feature[] = [
  {
    icon: <ChefHat className="w-6 h-6 text-[#7D0C0C]" />,
    title: "Chef-Independent Model",
    desc: "Operations designed for ease and scalability without needing expert chefs.",
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-[#7D0C0C]" />,
    title: "Growth-Focused Support",
    desc: "Ongoing training, marketing, and vendor relationships to maximize ROI.",
  },
  {
    icon: <Award className="w-6 h-6 text-[#7D0C0C]" />,
    title: "Established Since 2008",
    desc: "Strong brand identity built on quality, consistency, and trust.",
  },
  {
    icon: <UtensilsCrossed className="w-6 h-6 text-[#7D0C0C]" />,
    title: "Two Franchise Models",
    desc: "Choose between fast casual and fine dining — both backed by proven systems.",
  },
];

const FastCasualSection: FC = () => {
  return (
    <section className="bg-gradient-to-br from-[#FFF8F3] via-[#FAF5F0] to-[#FFFFFF] py-24 px-6 sm:px-10 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
        {/* Left Content */}
        <div className="md:col-span-7 space-y-8 text-center md:text-left">
          <div className="inline-flex items-center gap-3 bg-[#7D0C0C]/10 text-[#7D0C0C] px-4 py-2 rounded-full font-semibold text-sm w-fit mx-auto md:mx-0">
            Fast Casual Franchise Opportunity
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight text-[#7D0C0C]">
            Franchise Opportunities You <span className="text-yellow-500">Can’t Miss</span>
          </h2>

          <p className="text-gray-700 text-lg leading-relaxed">
            Tabla&apos;s fast casual franchise model is second to none — proven to generate{" "}
            <span className="font-semibold text-[#7D0C0C]">1.8x more sales</span> on average than
            non-franchise competitors. With nationwide availability, chef-independent operations,
            and turnkey support, it&apos;s the perfect entry into the booming Indian food market.
          </p>

          <div className="bg-white border border-gray-200 shadow-lg rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto">
            <ul className="space-y-5 text-left text-base text-gray-800">
              {bulletPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-4">
                  <CheckCircle className="text-yellow-500 w-5 h-5 mt-1 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Content */}
        <div className="md:col-span-5 relative">
          <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-[#fce0a2]">
            <Image
              src="/FineDine/Crousel/01.webp"
              alt="Indian fast casual franchise USA"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 450px"
              priority
            />
          </div>
        </div>
      </div>

      {/* Why Tabla Section */}
    
         <div className="bg-gray-50 py-20">
           <div className="max-w-screen-xl mx-auto px-4">
             {/* Heading */}
             <h2 className="text-4xl font-bold text-gray-900 leading-tight text-center mb-8">
               Why Tabla Leads the Fast Casual Revolution
             </h2>
             {/* Description */}
             <p className="text-xl text-gray-600 text-center mb-12">
               With a rich legacy <span className="font-bold text-black">since 2008,</span> Tabla delivers authentic Indian fusion cuisine through two successful models — fast casual & fine dining. From vendor support to customer experience, every detail is built to help franchisees succeed.
             </p>
     
             {/* Stat cards */}
             <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
               {/* Stat 1 */}
               <div className="bg-white p-8 shadow-xl rounded-xl text-center">
                 <h3 className="text-5xl font-semibold text-gray-900">01</h3>
                 <p className="text-xl text-gray-600 mt-4">Chef-Independent Model</p>
                 <p className="text-md text-gray-500 mt-2">
                  Operations designed for ease and scalability without needing expert chefs.
                 </p>
               </div>
     
               {/* Stat 2 */}
               <div className="bg-white p-8 shadow-xl rounded-xl text-center">
                 <h3 className="text-5xl font-semibold text-gray-900">02</h3>
                 <p className="text-xl text-gray-600 mt-4">Growth-Focused Support</p>
                 <p className="text-md text-gray-500 mt-2">
                  Ongoing training, marketing, and vendor relationships to maximize ROI.
                 </p>
               </div>
     
               {/* Stat 3 */}
               <div className="bg-white p-8 shadow-xl rounded-xl text-center">
                 <h3 className="text-5xl font-semibold text-gray-900">03</h3>
                 <p className="text-xl text-gray-600 mt-4">Established Since 2008</p>
                 <p className="text-md text-gray-500 mt-2">
                  Strong brand identity built on quality, consistency, and trust.
                 </p>
               </div>
               <div className="bg-white p-8 shadow-xl rounded-xl text-center">
                 <h3 className="text-5xl font-semibold text-gray-900">04</h3>
                 <p className="text-xl text-gray-600 mt-4">Two Franchise Models</p>
                 <p className="text-md text-gray-500 mt-2">
                 Choose between fast casual and fine dining — both backed by proven systems.
                 </p>
               </div>
             </div>
     
             {/* Explore More Button */}
             <div className="mt-12 text-center">
               <Link
                 href="/contact"
                 className="inline-block bg-red-800 text-white text-lg font-medium py-4 px-8 rounded-full hover:bg-red-600 transition duration-300"
               >
                 Explore More
               </Link>
             </div>
           </div>
         </div>
    </section>
  );
};

export default FastCasualSection;
