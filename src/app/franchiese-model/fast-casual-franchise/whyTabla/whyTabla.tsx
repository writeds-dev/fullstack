

import Image from "next/image";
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
      <div className="mt-24 max-w-6xl mx-auto text-center space-y-10 px-6">
        <h3 className="text-4xl font-extrabold text-[#7D0C0C]">
          Why Tabla Leads the Fast Casual Revolution
        </h3>
        <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto">
          With a rich legacy since 2008, Tabla delivers{" "}
          <span className="text-[#7D0C0C] font-medium">authentic Indian fusion cuisine</span> through
          two successful models — fast casual & fine dining. From vendor support to customer
          experience, every detail is built to help franchisees succeed.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8 text-left">
          {features.map(({ icon, title, desc }, i) => (
            <div
              key={i}
              className="group flex gap-5 items-start bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition duration-300"
            >
              <div className="w-14 h-14 flex items-center justify-center bg-yellow-100 rounded-full shadow-md">
                {icon}
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-[#7D0C0C] transition">
                  {title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FastCasualSection;
