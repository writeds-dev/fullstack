"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

// --- Interfaces ---
interface ImageItem {
  src: string;
  alt: string;
}

interface BenefitItem {
  title: string;
  description: string;
}

interface WhyChooseUsProps {
  sectionTagline: string;
  headingLine1: string;
  headingLine2: string;
  introHeading: string;
  introText: string;
  benefitsHeading: string;
  benefitsList: BenefitItem[];
  ctaText: string;
  ctaHref: string;
  images: ImageItem[];
}

// --- Component ---
const WhyChooseUsMinimal = ({
  sectionTagline,
  headingLine1,
  headingLine2,
  introHeading,
  introText,
  benefitsHeading,
  benefitsList,
  ctaText,
  ctaHref,
  images,
}: WhyChooseUsProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-scroll logic for images
  useEffect(() => {
    if (images.length === 0) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  // --- FIX: Smooth Scroll Handler ---
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    const targetId = ctaHref || "#home-form";
    
    // Only intercept if it's an anchor link (starts with #)
    if (targetId.startsWith("#")) {
      e.preventDefault();
      const element = document.querySelector(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      } else {
        console.warn(`Target element with ID "${targetId}" not found on page.`);
      }
    }
  };

  if (images.length === 0) return null;

  return (
    <section className="bg-stone-50 py-24 border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* LEFT SIDE: Sticky Image Area */}
          <div className="lg:w-1/2 relative">
            <div className="sticky top-24">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gray-100">
                {images.map((img, index) => (
                  <Image
                    key={index}
                    src={img.src}
                    alt={img.alt}
                    fill
                    className={`object-cover transition-all duration-1000 ease-in-out transform ${
                      index === currentSlide
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-105"
                    }`}
                  />
                ))}

                {/* Floating Badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-xl border border-white/20 shadow-lg z-20">
                  <p className="font-semibold text-gray-900">{introHeading}</p>
                  <div
                    className="text-sm text-gray-600 mt-1 line-clamp-3"
                    dangerouslySetInnerHTML={{ __html: introText }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Content & Button */}
          <div className="lg:w-1/2 flex flex-col justify-center py-8 relative z-10">
            <span className="text-blue-600 font-bold tracking-widest uppercase text-xs mb-4">
              {sectionTagline}
            </span>

            <h2 className="text-5xl font-extrabold text-gray-900 tracking-tight mb-2">
              {headingLine1}
            </h2>
            <h3 className="text-5xl font-extrabold text-gray-800 tracking-tight mb-12">
              {headingLine2}
            </h3>

            <div className="mb-10">
              <h4 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                {benefitsHeading}
                <span className="h-px flex-1 bg-gray-200 ml-4"></span>
              </h4>

              <div className="space-y-8">
                {benefitsList.map((item, index) => (
                  <div key={index} className="flex gap-4 group">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                        <span className="font-bold text-sm">{index + 1}</span>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900 text-xl group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </h5>
                      <p className="text-gray-500 mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6">
              {/* FIX: Using standard <a> with onClick handler for reliable scrolling */}
              <a
                href={ctaHref || "#home-form"}
                onClick={handleScroll}
                className="inline-block bg-gray-900 text-white px-8 py-4 rounded-full font-bold transition-transform hover:-translate-y-1 hover:shadow-lg cursor-pointer select-none"
              >
                {ctaText}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsMinimal;