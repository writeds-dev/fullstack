import React from "react";
import Image from "next/image";
import { Quote } from "lucide-react";

export default function Founders() {
  const founders = [
    {
      name: "Anshu Jain",
      title: "CEO & Founder",
      image: "/shared/Anshujain.png",
      quote:
        "What started as a single restaurant in 2008 has grown into a movement. We are bringing authentic Indian flavors to communities nationwide.",
      description:
        "Anshu Jain, a graduate of Ohio State University’s Fisher College of Business, brings over 25 years of hospitality experience. He co-founded Stealth Management Group and Tabla, blending business excellence with authentic Indian cuisine to create a scalable legacy.",
    },
    {
      name: "Nora Jain",
      title: "Co-Founder & President",
      image: "/shared/Norajain.png",
      quote:
        "Culinary passion meets engineering precision. We have shaped operations from the ground up to ensure consistent quality and partner growth.",
      description:
        "Nora Jain is Co‑Founder and COO of Gourmet Chefs, LLC and Tabla Franchise LLC. With a Master's in Structural Engineering from Arizona State University, she combines technical acumen with culinary passion to drive operational perfection.",
    },
  ];

  return (
    <section id="founders" className="bg-white py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-24 space-y-4">
          <h2 className="text-sm font-bold tracking-widest text-red-800 uppercase">
            Leadership
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
            Meet the Visionaries
          </h3>
          <div className="w-16 h-1 bg-red-800 mx-auto mt-6" />
        </div>

        {/* Founders Loop */}
        <div className="space-y-32">
          {founders.map((founder, idx) => (
            <div
              key={founder.name}
              className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${
                idx % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              
              {/* Image Section with Offset Effect */}
              <div className="w-full lg:w-1/2 relative group">
                {/* Decorative Offset Box */}
                <div 
                  className={`absolute top-4 ${idx % 2 === 0 ? '-left-4' : '-right-4'} w-full h-full border-2 border-red-100 rounded-sm z-0 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2`} 
                />
                
                {/* Main Image Container */}
                <div className="relative z-10 overflow-hidden rounded-sm shadow-xl aspect-[4/5] bg-gray-100">
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>

              {/* Text Content */}
              <div className="w-full lg:w-1/2 space-y-8 text-center lg:text-left">
                
                {/* Name & Title */}
                <div>
                  <p className="text-red-800 font-bold tracking-wider uppercase text-sm mb-2">
                    {founder.title}
                  </p>
                  <h4 className="text-4xl lg:text-5xl font-bold text-gray-900">
                    {founder.name}
                  </h4>
                </div>

                {/* Description */}
                <p className="text-lg text-gray-600 leading-relaxed font-light">
                  {founder.description}
                </p>

                {/* Modern Quote Section */}
                <div className="relative pt-6">
                  {/* Decorative Quote Icon opacity background */}
                  <Quote className="absolute -top-2 left-0 w-12 h-12 text-gray-100 -z-10 transform -scale-x-100" />
                  
                  <figure className="border-l-2 border-red-800 pl-6">
                    <blockquote className="text-xl font-serif italic text-gray-900 leading-normal">
                      &ldquo;{founder.quote}&rdquo;
                    </blockquote>
                  </figure>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}