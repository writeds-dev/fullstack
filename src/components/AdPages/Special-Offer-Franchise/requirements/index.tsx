import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ArrowRight, Check, Wallet } from "lucide-react";

interface Feature {
  title: string;
  description: string | (() => string);
  bg: string; // Expecting tailwind color classes like "bg-red-100"
}

interface FinancialData {
  heading: string;
  description: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  features: Feature[];
  ctaText: string;
  ctaHref: string;
}

interface Props {
  content: FinancialData;
}

const Requirement = ({ content }: Props) => {
  return (
    <section
      className="bg-white py-24 lg:py-32 overflow-hidden"
      aria-labelledby="requirement-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Narrative & Image */}
          <article className="space-y-10">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                 <div className="h-px w-8 bg-red-800" />
                 <span className="text-red-800 font-bold uppercase tracking-widest text-sm">
                   Franchise Details
                 </span>
              </div>
              
              <h2
                id="requirement-heading"
                className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight"
              >
                {content.heading}
              </h2>

              <p
                className="text-lg text-gray-600 leading-relaxed font-light"
                id="requirement-description"
              >
                {content.description}
              </p>
            </div>

            {/* Image with styling */}
            <figure className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] group">
              <Image
                src={content.image.src}
                alt={content.image.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              {/* Subtle gradient overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </figure>
          </article>

          {/* Right Column: Requirements List */}
          <aside className="lg:mt-8 space-y-10">
            <ul className="space-y-6">
              {content.features.map((item, idx) => (
                <li
                  key={idx}
                  className="group flex gap-5 p-6 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:border-red-100 hover:shadow-lg transition-all duration-300"
                >
                  {/* Icon Box */}
                  <div
                    className={`flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full ${item.bg} text-gray-900 shadow-sm`}
                    aria-hidden="true"
                  >
                    <Check className="w-5 h-5 opacity-70" />
                  </div>

                  {/* Content */}
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-red-800 transition-colors">
                      {item.title}
                    </h3>
                    <div className="text-base text-gray-600 leading-relaxed">
                      {typeof item.description === "string"
                        ? item.description
                        : item.description()}
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <div className="pt-4">
              <Link
                href={content.ctaHref}
                className="group inline-flex items-center gap-2 bg-red-800 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:bg-red-900 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {content.ctaText}
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </aside>
          
        </div>
      </div>
    </section>
  );
};

export default Requirement;