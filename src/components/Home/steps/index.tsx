import React from "react";
import Image from "next/image";

export interface StepItem {
  title: string;
  desc: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export interface StepsContent {
  sectionTagline: string;
  heading: string;
  description: string;
  steps: StepItem[];
  cta?: {
    text: string;
    href: string;
  };
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

const StepsSplit: React.FC<StepsContent> = ({
  sectionTagline,
  heading,
  description,
  steps,
  cta,
  image,
}) => {
  return (
    <section className="bg-slate-50 py-20 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* LEFT COLUMN: Sticky Header & Image */}
          <div className="lg:sticky lg:top-10 h-fit space-y-10 order-1 lg:order-1">
            <div>
              <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-orange-700 font-bold text-xs uppercase tracking-widest mb-4">
                {sectionTagline}
              </span>
              <h2 className="text-2xl md:text-5xl font-extrabold text-slate-900 leading-[1.1] mb-6">
                {heading}
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                {description}
              </p>
              
              {cta && (
                <a
                  href={cta.href}
                  className="inline-flex items-center justify-center h-12 px-8 rounded-lg bg-slate-900 text-white font-medium hover:bg-orange-600 transition-colors duration-300"
                >
                  {cta.text}
                </a>
              )}
            </div>

            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Vertical Steps */}
          <div className="relative order-2 lg:order-2 lg:pl-10 lg:py-10">
            {/* Vertical Line */}
            <div className="absolute left-4 lg:left-14 top-12 bottom-12 w-0.5 bg-slate-200" />

            <div className="space-y-16">
              {steps.map((step, index) => (
                <div key={index} className="relative flex gap-6 md:gap-10 group">
                  {/* Icon Marker */}
                  <div className="relative z-10 shrink-0">
                    <div className="flex items-center justify-center w-8 h-8 md:w-16 md:h-16 rounded-full bg-white border-2 border-slate-100 shadow-sm group-hover:border-orange-500 group-hover:bg-orange-50 transition-all duration-300">
                      <div className="text-slate-400 group-hover:text-orange-600 transition-colors">
                        <step.icon className="w-4 h-4 md:w-7 md:h-7" />
                      </div>
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="pt-1 md:pt-3">
                    <span className="block text-sm font-mono text-orange-600 mb-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                      Step 0{index + 1}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default StepsSplit;
