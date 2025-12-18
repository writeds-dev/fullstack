import Link from 'next/link';
import { Mail } from 'lucide-react';
import { Metadata } from 'next';
import TablaFranchise from '@/components/express/CTA/page';
import ChooseUs from '@/components/express/WhyChooseUs/ChooseUs';
import Beliefs from '@/components/express/TrueBeliefs/Beliefs';
import FAQHandbook from '@/components/express/faq';
import Contact from '@/components/finedining-franchise/CTA/page';
import ImageSlider from '@/components/finedining-franchise/ImageSlider/pages';
import FinePackages from '@/components/express/finedineExp/page';
import Testimonial from '@/components/finedining-franchise/Testimonial/page';
import DesignSection from '@/components/express/Designed/page';

const imageUrls = [
  '/FineDine/Crousel/01.webp',
  '/FineDine/Crousel/l-1.jpeg',
  '/FineDine/Crousel/orlando.jpeg',
  '/FineDine/Crousel/ovedio-1.jpeg'
];

export default function FineDiningPage() {
  return (
    <>
      <div className="font-sans text-gray-800 overflow-x-hidden">
        {/* Hero Section with Background Image Slider */}
        <div className="py-24 px-4 sm:px-6 lg:px-8 bg-black">
          <div className="max-w-7xl min-h-[500px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Section: Text Content */}
            <div className="space-y-6 z-10">
              <h1 className="text-4xl sm:text-5xl lg:text-4xl font-extrabold text-white leading-tight tracking-tight">
               Meet Tabla Express — A Smart, Fast-Casual Indian Express Restaurant Built for Rapid Growth 
              </h1>
              <p className="text-lg sm:text-xl text-white">
               Indian food is booming in the U.S., but the real opportunity is in Indian Food Express. 
Tabla Express™ is our Quick Serve Express Restaurant (QSR) model designed for today’s fast-moving consumer and tomorrow’s high-growth locations. 
              </p>

              {/* Contact Us Link */}
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 bg-white text-red-800 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-red-200 hover:text-red-700 transition-all duration-300 ease-in-out"
              >
                <Mail className="text-red-800 transition-all duration-300 ease-in-out hover:text-red-700" />
                Contact Us
              </Link>
            </div>

            {/* Image Slider */}
            <ImageSlider imageUrls={imageUrls} />
          </div>
        </div>

        {/* Other Sections */}
        <TablaFranchise />
        <FinePackages/>
        <DesignSection/>
        <Testimonial/>
        <Beliefs />
      <FAQHandbook />
        <ChooseUs />
        <Contact />
      </div>

      {/* FAQ Section */}
    </>
  );
}
export const metadata:Metadata = {
  title: 'Fine Dining Franchise Opportunity in USA |',
  description:
    'Partner with Tabla Franchise and bring a premium fine dining experience to your city. Join a trusted brand now!',
  keywords: [
    'Fine Dining Franchise',
    'fine dining restaurant franchise',
    'Best fine dining franchise in USA',
    'Luxury restaurant franchise',
    'Invest in fine dining franchise',
    'restaurant franchise business',
  ],
  alternates: {
    canonical: 'https://www.tablafranchise.com/franchiese-model/fine-dining-franchise',
  },
  openGraph: {
    title: 'Fine Dining Franchise Opportunity | Tabla Franchise',
    description:
      'Partner with Tabla Franchise and bring a premium fine dining experience to your city. Join a trusted brand now!',
    url: 'https://www.tablafranchise.com/franchiese-model/fine-dining-franchise',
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
    title: 'Fine Dining Franchise Opportunity | Tabla Franchise',
    description:
      'Join Tabla’s trusted fine dining concept and bring premium Indian cuisine to your market.',
    images: ['https://www.tablafranchise.com/shared/logo-new.svg'],
  },
};
