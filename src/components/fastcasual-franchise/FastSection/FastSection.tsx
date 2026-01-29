import Image from "next/image";
import { Clock, Utensils, Package, HeartPulse, ArrowRight } from "lucide-react";

const features = [
  {
    title: "Fast Casual Dining",
    subtitle: "The Experience",
    desc: "Quick service with a relaxed sit-down atmosphere. We’ve redefined the pace of dining.",
    image: "/shared/FastCasual.webp",
    icon: <Clock className="w-5 h-5" />,
    tag: "Atmosphere",
    bgText: "SPEED"
  },
  {
    title: "Focused Menu",
    subtitle: "The Flavors",
    desc: "High-quality Indian dishes with bold flavors. Curated traditional recipes for today.",
    image: "/FastCasual/menuu.webp",
    icon: <Utensils className="w-5 h-5" />,
    tag: "Quality",
    bgText: "TASTE"
  },
  {
    title: "Pre-Order Trays",
    subtitle: "The Convenience",
    desc: "Ideal for offices and events. Fast, high-quality meals in bulk for your team.",
    image: "/shared/lunch.webp",
    icon: <Package className="w-5 h-5" />,
    tag: "Catering",
    bgText: "BULK"
  },
  {
    title: "Healthy Sides",
    subtitle: "The Wellness",
    desc: "Fresh salads and grain bowls. Nutrient-dense ingredients that never sacrifice flavor.",
    image: "/FastCasual/fc-10.png",
    icon: <HeartPulse className="w-5 h-5" />,
    tag: "Wellness",
    bgText: "VITAL"
  },
];

export default function CompactZigZag() {
  return (
    <section className="bg-white py-20 px-6 md:px-12 lg:px-32 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Minimalist Header */}
        <div className="mb-24">
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#7D0C0C] block mb-2">Service Model</span>
          <h2 className="text-3xl md:text-4xl text-gray-900 tracking-tighter uppercase">
            Fast Casual <span className="text-gray-300">Dining</span>
          </h2>
        </div>

        {/* Zig-Zag Features */}
        <div className="space-y-24 md:space-y-32">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`flex flex-col gap-10 items-center ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Image Side - Now Smaller (Compact) */}
              <div className="w-full md:w-[45%] relative">
                <span className="absolute -top-8 -left-4 text-[8vw] font-black text-gray-50 select-none -z-10 tracking-tighter">
                  {feature.bgText}
                </span>
                
                <div className="relative group">
                  {/* Reduced height from 500px to 320px */}
                  <div className="relative h-[250px] md:h-[320px] w-full rounded-xl overflow-hidden shadow-lg border border-gray-100">
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  
                  {/* Smaller Floating Icon */}
                  <div className={`absolute -bottom-4 ${index % 2 === 0 ? "-right-4" : "-left-4"} bg-[#7D0C0C] p-4 rounded-xl shadow-lg text-white hidden md:block`}>
                    {feature.icon}
                  </div>
                </div>
              </div>

              {/* Text Side - More refined typography */}
              <div className="w-full md:w-[55%] space-y-4 px-2 md:px-10">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono text-gray-400">0{index + 1}</span>
                  <span className="h-[1px] w-8 bg-yellow-500"></span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    {feature.tag}
                  </span>
                </div>
                
                <div>
                  <h4 className="text-[#7D0C0C] font-serif  text-lg">{feature.subtitle}</h4>
                  <h3 className="text-2xl md:text-3xl font-black text-gray-900 leading-tight uppercase tracking-tight">
                    {feature.title}
                  </h3>
                </div>

                <p className="text-gray-500 text-md leading-relaxed max-w-sm">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}