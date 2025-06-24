

import Image from "next/image";
import { ReactNode } from "react";
import { Utensils, ClipboardList, Box } from "lucide-react";
import Link from "next/link";

interface FeatureCard {
  title: string;
  description: string;
  icon: ReactNode;
  img: string;
}

const features: FeatureCard[] = [
  {
    title: "Fast Casual Dining",
    description: "Quick service with a relaxed sit-down atmosphere.",
    icon: <Utensils className="w-6 h-6 text-[#7D0C0C]" />,
    img: "/shared/FastCasual.webp",
  },
  {
    title: "Focused Menu",
    description: "Simple, high-quality dishes centered on Indian cuisine.",
    icon: <ClipboardList className="w-6 h-6 text-[#7D0C0C]" />,
    img: "/FastCasual/menuu.webp",
  },
  {
    title: "Pre-Order Trays",
    description: "Perfect for offices, parties, and group events.",
    icon: <Box className="w-6 h-6 text-[#7D0C0C]" />,
    img: "/shared/lunch.webp",
  },
];

const FastCasualFeatureSection = () => {
  return (
    <section
      className="relative py-24 px-6 sm:px-10 lg:px-24 bg-[#F9FAF9] bg-no-repeat bg-center bg-cover"
      style={{ backgroundImage: "url('/FineDine/leafe.webp')" }}
    >
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="max-w-xl mx-auto text-center px-6 py-12 bg-white/70 backdrop-blur-lg rounded-3xl shadow-xl border border-gray-200 space-y-6">
            <div className="w-16 h-16 mx-auto bg-[#2B7B77] text-white flex items-center justify-center text-3xl rounded-full shadow-lg ring-4 ring-white/50">
              🌿
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#134E4A] leading-tight tracking-tight">
              Fast Casual Dining
            </h2>
            <p className="text-[#35736E] text-sm sm:text-base font-semibold uppercase tracking-widest">
              What to Expect
            </p>
            <p className="text-gray-800 text-base sm:text-lg leading-relaxed font-medium">
              Enjoy handcrafted meals delivered fast — with all the richness of culture and comfort you crave.
            </p>
           <Link
  href="/contactUs" 
  className="mt-4 inline-flex cursor-pointer items-center justify-center gap-2 px-8 py-3 bg-[#7D0C0C] text-white text-sm sm:text-base font-semibold rounded-full shadow-md hover:bg-[#950F0F] hover:scale-105 transition-all duration-300"
  aria-label="Explore More"
>
  <span>Explore More</span>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className="w-5 h-5"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
</Link>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-14 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ title, description, icon, img }, i) => (
            <div
              key={i}
              className="rounded-3xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="relative h-56 w-full">
                <Image
                  src={img}
                  alt={title}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-t-3xl"
                />
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-4 p-3 bg-white rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-all duration-300">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#FFF3F3] border border-[#7D0C0C]/20 shadow-inner">
                    <span className="text-[#7D0C0C] text-2xl">{icon}</span>
                  </div>
                  <h4 className="text-lg sm:text-xl font-semibold text-gray-800 tracking-tight">
                    {title}
                  </h4>
                </div>
                <p className="text-base sm:text-lg leading-relaxed text-gray-800 bg-white/60 backdrop-blur-md border-l-4 border-[#7D0C0C] pl-5 pr-4 py-3 rounded-md shadow-sm">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FastCasualFeatureSection;
