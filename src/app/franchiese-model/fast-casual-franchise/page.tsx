import { Mail } from "lucide-react";
import Link from "next/link";
import Chooseus from "../../../components/fastcasual-franchise/Choose-us/Chooseus";
import FastCasualFeatureSection from "../../../components/fastcasual-franchise/FastSection/FastSection";
import FastCasualSection from "../../../components/fastcasual-franchise/whyTabla/whyTabla";
import MenuHighlightSection from "../../../components/fastcasual-franchise/Menu/Menu";
import FAQHandbook from "../../../components/fastcasual-franchise/faq";
import CallToAction from "../../../components/fastcasual-franchise/CallToAction/Cat";
import Gallery from "@/components/fastcasual-franchise/Gallary/page";
import { Metadata } from "next";
import ImageSlider from "@/components/fastcasual-franchise/ImageSlider/page";
import Testimonial from "@/components/fastcasual-franchise/Testimonial/page";
import TrainingCard from "@/components/fastcasual-franchise/Training/page";
import Marquee from "@/components/chooseus/Marquee/page";

export default function TablaFranchisePage() {
  const imageUrls = [
    "/FastCasual/Schaumberg.jpeg",
    "/FastCasual/fortworth.jpeg",
  ];

  return (
    <>
      <div className="min-h-screen bg-gray-200 text-gray-900 font-sans">
        {/* Hero Section */}
        <div className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A]">
          {/* Main content area */}
          <div className="max-w-7xl min-h-[500px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Section: Text Content */}
            <div className="space-y-6 z-10">
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
                Indian Fast Casual Franchise - Own a Trending Food Business in the USA
              </h1>
              <p className="text-lg sm:text-xl text-gray-200">
                Provide an informal setting for lovers of Indian and Asian cuisine in your community. For entrepreneurs, Tabla is providing a fast-casual franchise opportunity to serve them authentic, flavorful, and fresh Indian food.
              </p>

              {/* Contact Us Link */}
            <Link
  href="/contact"
  className="inline-flex items-center gap-3 bg-white text-red-800 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-red-200 hover:text-red-700 transition-all duration-300 focus:outline focus:ring-4 focus:ring-[#7D0C0C] focus:ring-offset-2"
  aria-label="Contact Us"
>
  <Mail className="text-red-800 transition-all duration-300 ease-in-out hover:text-red-700" />
  Contact Us
</Link>



            </div>
            <ImageSlider imageUrls={imageUrls} />
          </div>
        </div>
        <Chooseus />
        <FastCasualFeatureSection />
        <TrainingCard/>
        <Gallery />
        <Testimonial/>
        <FastCasualSection />
        <MenuHighlightSection />
        <Marquee/>
        <CallToAction />
        <FAQHandbook />
      </div>
    </>
  );
}

// Metadata
export const metadata: Metadata = {
  title: 'Fast Casual Restaurant Franchise Opportunity in USA | Tabla Franchise',
  description:
    'Invest in a Fast Casual Restaurant Franchise in USA with Tabla. Low risk, high reward—perfect for modern food entrepreneurs',
  keywords: [
    'fast casual restaurant franchise',
    'fast casual franchises',
    'best fast casual franchises',
    'fast casual franchise opportunities',
    'fast casual asian franchise',
  ],
  alternates: {
    canonical: 'https://www.tablafranchise.com/franchiese-model/fast-casual-franchise',
  },
  openGraph: {
    title: 'Fast Casual Restaurant Franchise | Tabla Franchise',
    description:
      'Invest in a fast casual concept with Tabla Franchise. Low risk, high reward—perfect for modern food entrepreneurs!',
    url: 'https://www.tablafranchise.com/franchiese-model/fast-casual-franchise',
    type: 'website',
    images: [
      {
        url: 'https://www.tablafranchise.com/shared/logo-new.svg',
        width: 800,
        height: 600,
        alt: 'Tabla Franchise Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fast Casual Restaurant Franchise | Tabla Franchise',
    description:
      'Explore a scalable and modern food business model with Tabla’s fast casual franchise opportunity.',
    images: ['https://www.tablafranchise.com/shared/logo-new.svg'],
  },
};
