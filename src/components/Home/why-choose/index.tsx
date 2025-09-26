"use client";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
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
  images: ImageItem[]; // Ensure this is of type ImageItem[]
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
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, [images.length]);

  // Function to go to the next slide
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  // Function to go to the previous slide
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-12" aria-labelledby="why-choose-us">
      <div className="max-w-7xl mx-auto">
        {/* Tagline */}
        <p className="text-sm sm:text-base font-semibold text-gray-600 uppercase tracking-wider text-center">
          {sectionTagline}
        </p>

        {/* Main Heading */}
        <h2 id="why-choose-us" className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mt-4 text-center leading-tight">
          <span className="text-red-700">{headingLine1}</span>
          <span className="block">{headingLine2}</span>
        </h2>

        <article className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Image Slider */}
          <figure className="w-full relative">
            <div className="relative w-full h-[450px] rounded-xl overflow-hidden">
              <Image
                src={images[currentSlide].src}
                alt={images[currentSlide].alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>

            {/* Navigation Buttons */}
            <div className="absolute top-1/2 left-0 right-0 flex justify-between transform -translate-y-1/2 px-4">
              <button
                onClick={prevSlide}
                className="text-white bg-black bg-opacity-50 p-2 rounded-full hover:bg-opacity-75"
              >
                &#8249; {/* Left arrow */}
              </button>
              <button
                onClick={nextSlide}
                className="text-white bg-black bg-opacity-50 p-2 rounded-full hover:bg-opacity-75"
              >
                &#8250; {/* Right arrow */}
              </button>
            </div>
          </figure>

          {/* Text Content */}
          <div className="space-y-8">
            <header>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight mb-4">{introHeading}</h3>
              <p className="text-lg text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: introText }} />
            </header>

            {/* Benefits List */}
            <section aria-labelledby="benefits-heading">
              <h4 id="benefits-heading" className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                {benefitsHeading}
              </h4>
              <ul className="space-y-5" aria-describedby="benefits-description">
                {benefitsList.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-orange-600 mt-1" />
                    <div>
                      <p className="text-lg font-semibold text-gray-900">{item.title}</p>
                      <p className="text-base text-gray-600">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {/* CTA */}
            <footer className="pt-4">
              <a
                href={ctaHref}
                className="inline-block bg-orange-600 hover:bg-orange-700 text-white text-base font-semibold px-6 py-3 rounded-full shadow-md transition-all duration-300"
                aria-label={`Learn more about ${ctaText}`}
              >
                {ctaText}
              </a>
            </footer>
          </div>
        </article>
      </div>
    </section>
  );
};

export default WhyChooseUs;
