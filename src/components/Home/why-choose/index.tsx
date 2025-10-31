"use client";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link"; // Added Link for next/link
import { useState, useEffect } from "react";

// Define the ImageItem interface
interface ImageItem {
  src: string;
  alt: string;
}

// Define the BenefitItem interface
interface BenefitItem {
  title: string;
  description: string;
}

// Props for WhyChooseUs component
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

const WhyChooseUs = ({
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
  // State to track the current slide
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto slide functionality
  useEffect(() => {
    // Only run if there are images
    if (images.length === 0) return; 

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 3000); 

    return () => clearInterval(interval); 
  }, [images.length]);

  // Function to go to the next slide
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  // Function to go to the previous slide
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };
  
  if (images.length === 0) return null; // Avoid rendering if no images are provided

  return (
    <section className="bg-gray-50 py-10 px-4 sm:px-6 lg:px-12" aria-labelledby="why-choose-us">
      <div className="max-w-7xl mx-auto">
        {/* Main Header with Modern Tagline */}
        <div className="text-center mb-16">
          <p className="text-base font-bold text-orange-600 uppercase tracking-widest mb-3">
            {sectionTagline}
          </p>
          <h2 id="why-choose-us" className="text-4xl sm:text-5xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
            <span className="text-red-800">{headingLine1}</span>
            <span className="block mt-2">{headingLine2}</span>
          </h2>
        </div>

        <article className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* 🖼️ Image Slider (Left Column) */}
          <figure className="lg:col-span-6 w-full relative h-[500px] lg:h-[600px] shadow-2xl rounded-3xl group" >
            <div className="relative w-full h-full rounded-3xl overflow-hidden">
              <Image
                src={images[currentSlide].src}
                alt={images[currentSlide].alt}
                fill
                className="object-cover transition-transform duration-700 ease-in-out"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            
            {/* Navigation Controls (Visible on hover/touch) */}
            <div className="absolute inset-0 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={prevSlide}
                aria-label="Previous Slide"
                className="text-white bg-black/60 hover:bg-black/80 p-3 rounded-r-3xl transition-all duration-200 focus:outline-none z-10"
              >
                <span className="text-2xl font-bold">&#8249;</span>
              </button>
              <button
                onClick={nextSlide}
                aria-label="Next Slide"
                className="text-white bg-black/60 hover:bg-black/80 p-3 rounded-l-3xl transition-all duration-200 focus:outline-none z-10"
              >
                <span className="text-2xl font-bold">&#8250;</span>
              </button>
            </div>

            {/* Slide Indicators */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                {images.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            currentSlide === index ? 'bg-orange-600 w-8' : 'bg-white/50 hover:bg-white'
                        }`}
                    ></button>
                ))}
            </div>
          </figure>

          {/* 📝 Text Content & Benefits (Right Column) */}
          <div className="lg:col-span-6 space-y-10 lg:pl-10">
            
            {/* Intro Header */}
            <header className="border-l-4 border-orange-600 pl-4">
              <h3 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
                {introHeading}
              </h3>
              {/* Using dangerouslySetInnerHTML to allow HTML content in the intro text */}
              <p className="text-lg text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: introText }} />
            </header>

            {/* Benefits List */}
            <section aria-labelledby="benefits-heading" className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-100">
              <h4 id="benefits-heading" className="text-2xl font-bold text-red-800 mb-6 flex items-center gap-3">
                <span className="bg-red-100 p-2 rounded-full"><CheckCircle className="w-6 h-6 text-red-700" /></span>
                {benefitsHeading}
              </h4>
              <ul className="space-y-6">
                {benefitsList.map((item, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <CheckCircle className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-lg font-semibold text-gray-900">{item.title}</p>
                      <p className="text-base text-gray-600">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {/* CTA */}
            <footer className="pt-2">
              <Link
                href={ctaHref}
                className="inline-block bg-red-800 hover:bg-red-700 text-white text-lg font-bold px-10 py-4 rounded-full shadow-xl transition-all duration-300 transform hover:scale-[1.03] tracking-wider uppercase"
                aria-label={`Learn more about ${ctaText}`}
              >
                {ctaText}
              </Link>
            </footer>
          </div>
        </article>
      </div>
    </section>
  );
};

export default WhyChooseUs;