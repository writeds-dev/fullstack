// WhyChooseUs.tsx

import Link from "next/link";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import './index.scss';

export interface BenefitItem {
  title: string;
  description: string;
}

export interface ImageItem {
  src: string;
}

export interface WhyChooseUsProps {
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

export default function WhyChooseUs(props: WhyChooseUsProps) {
  const extendedImages = [...props.images, props.images[0]];

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto text-center">
        <span className="text-sm sm:text-base font-semibold text-gray-600 uppercase tracking-wider">
          {props.sectionTagline}
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mt-4 leading-tight">
          <span className="text-red-700">{props.headingLine1}</span>
          <span className="block">{props.headingLine2}</span>
        </h2>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="relative w-full h-auto overflow-hidden rounded-xl shadow-lg">
            <div className="image-slider space-y-10">
              {extendedImages.map((item, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="relative w-full h-[500px] rounded-xl overflow-hidden shadow-md">
                    <Image
                      src={item.src}
                      alt={`Tabla Slide ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8 text-left">
            <div>
              <div className="mb-6">
                <h3 className="text-3xl font-extrabold text-gray-900 tracking-tight relative inline-block">
                  {props.introHeading}
                  <span className="block h-1 w-20 bg-red-900 rounded-full mt-2"></span>
                </h3>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                {props.introText}
              </p>
            </div>

            <div>
              <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                {props.benefitsHeading}
              </h4>
              <ul className="space-y-5">
                {props.benefitsList.map((item, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="pt-1 text-orange-600">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xl font-semibold text-gray-900">{item.title}</p>
                      <p className="text-lg text-gray-600 mt-1">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4">
              <Link
                href={props.ctaHref}
                className="inline-block bg-orange-600 hover:bg-orange-700 text-white text-base font-semibold px-6 py-3 rounded-full shadow-md transition-all duration-300"
              >
                {props.ctaText}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
