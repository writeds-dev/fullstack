import Image from "next/image";
import Story from "../../components/about/Story/page";
import Vision from "../../components/about/Vision/page";
import Timeline from "../../components/about/Timeline/page";
import Link from "next/link";
import { ArrowRight, Plus, Award } from "lucide-react";
import Marquee from "@/components/chooseus/Marquee/page";
const founders = [
  {
    name: "Anshu Jain",
    role: "Founder & CEO",
    title: "grow the Tabla franchise with bold vision",
    image: "shared/Anshujain.png",
    bio: `Anshu Jain has been learning, innovating, and leading for over 25 years. As a co-founder of Stealth Management Group, Anshu owns and manages multiple hotels and businesses all over the country. Envisioning a nationwide presence for Tabla, Nora began working with franchise development companies in 2023.`,
  },
  {
    name: "Nora Jain",
    role: "Co-Founder & President",
    title: "shape the future of Tabla’s identity",
    image: "shared/Norajain.png",
    bio: `Nora Jain is the visionary behind the Tabla Restaurant Brand. With a master's degree in Structural Engineering from Arizona State University, Nora combines her technical expertise with a deep passion for the culinary arts.`,
  },
];

export default function Aboutus() {
  return (
    <div className="text-gray-900 overflow-x-hidden font-sans bg-white">
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-32 px-6">
        {/* Background Soft Glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-50/60 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2"></div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

            {/* Left Content */}
            <div className="lg:col-span-6 space-y-8">
              <div className="inline-flex items-center space-x-3 bg-white border border-gray-100 shadow-sm px-4 py-2 rounded-full">
                <span className="flex h-2 w-2 rounded-full bg-red-600 animate-pulse"></span>
                <span className="text-[10px]  uppercase tracking-widest text-gray-800">Established 2008</span>
              </div>

              <h1 className="text-5xl lg:text-8xl font-black text-gray-900 leading-[0.95] tracking-tighter">
                Let’s Know <br />
                <span className="font-thin text-red-800">Tabla.</span>
              </h1>

              <div className="space-y-6 border-l-2 border-gray-100 pl-8">
                <p className="text-xl text-gray-600 leading-relaxed font-light">
                  "Tabla isn’t just about food — it’s about bringing people together over the rich, vibrant flavors of India."
                </p>
                <p className="text-base text-gray-500 leading-relaxed max-w-lg">
                  What started as a family dream in Orlando has evolved into a nationwide standard for Indian, Indo-Chinese, and Thai culinary excellence.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <Link href="/contact">
                  <button className="group relative bg-[#1a1a1a] text-white px-10 py-5 rounded-2xl font-bold transition-all duration-500 hover:bg-red-800 shadow-xl shadow-gray-200">
                    <span className="flex items-center gap-3">
                      Start Your Journey <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                    </span>
                  </button>
                </Link>
                <div className="flex items-center gap-4 px-6 py-4 bg-gray-50 rounded-2xl">
                  <Award className="text-red-800" size={24} />
                  <span className="text-xs font-bold uppercase tracking-tight">Top-Tier<br />Franchise</span>
                </div>
              </div>
            </div>

            {/* Right Side: Modern Overlapping Frames */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md aspect-[4/5] rounded-[1rem] overflow-hidden shadow-2xl z-10 border-[12px] border-white">
                <Image
                  src="/FineDine/Crousel/03.webp"
                  fill
                  alt="Tabla Excellence"
                  className="object-cover transition-transform duration-[3s] hover:scale-110"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 w-2/3 aspect-square rounded-[1.5rem] overflow-hidden border-[10px] border-white shadow-2xl z-20 hidden md:block">
                <Image
                  src="/FineDine/Crousel/01.webp"
                  fill
                  alt="Fine Dining"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
<Marquee/>
      <Story />
      <section className="py-32 px-6 lg:px-12 bg-[#121212] text-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-baseline mb-24 gap-6">
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter">
              Our <span className="text-red-700 font-thin">Founders</span>
            </h2>
            <p className="max-w-xs text-gray-400 font-light text-sm tracking-widest leading-loose uppercase">
              Tabla was founded by passionate entrepreneurs committed to blending authentic cuisine with modern operational excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/10">
            {founders.map((founder, idx) => (
              <div key={idx} className="bg-[#121212] py-20 lg:p-20 group">
                <div className="relative">
                  {/* Portrait */}
                  <div className="relative w-full aspect-square mb-12 transition-all duration-1000">
                    <Image
                      src={`/${founder.image}`}
                      alt={founder.name}
                      fill
                      className="object-cover rounded-sm"
                    />
                    <div className="absolute inset-0  transition-colors"></div>
                  </div>

                  {/* Info */}
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-white/20 pb-4">
                      <h3 className="text-4xl font-bold uppercase tracking-tighter">{founder.name}</h3>
                      <Plus className="text-red-700 group-hover:rotate-90 transition-transform duration-500" />
                    </div>
                    <p className="text-red-700 font-bold tracking-[0.3em] text-xs uppercase">{founder.role}</p>
                    <p className="text-gray-400 font-light leading-relaxed text-lg">
                      {founder.bio}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Timeline />
      <div className="bg-gray-50">
        <Vision />
      </div>

    </div>
  );
}