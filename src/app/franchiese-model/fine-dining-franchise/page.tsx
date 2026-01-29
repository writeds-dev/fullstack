import Link from 'next/link';
import { Mail } from 'lucide-react';
import { Metadata } from 'next';
import CallToAction from '../../../components/finedining-franchise/CallToAction/Cat';
import TablaFranchise from '../../../components/finedining-franchise/TablaFranchise/TablaFranchise';
import ChooseUs from '../../../components/finedining-franchise/WhyChooseUs/ChooseUs';
import Beliefs from '../../../components/finedining-franchise/TrueBeliefs/Beliefs';
import FineDiningData from '../../../components/finedining-franchise/FineDine-Schema/Schema';
import FAQHandbook from '../../../components/finedining-franchise/faq';
import Contact from '@/components/finedining-franchise/CTA/page';
import ImageSlider from '@/components/finedining-franchise/ImageSlider/pages';
import FinePackages from '@/components/finedining-franchise/finedineExp/page';
import Testimonial from '@/components/finedining-franchise/Testimonial/page';
import TrainingComponent from '@/components/finedining-franchise/Training/page';
import Marquee from '@/components/chooseus/Marquee/page';

const imageUrls = [
  '/FineDine/Crousel/01.webp',
  '/FineDine/Crousel/l-1.jpeg',
  '/FineDine/Crousel/orlando.jpeg',
  '/FineDine/Crousel/ovedio-1.jpeg'
];

export default function FineDiningPage() {
  return (
    <>
      <FineDiningData />
      <div className="font-sans text-gray-800 overflow-x-hidden">
        {/* Hero Section with Background Image Slider */}
        <div className="py-24 px-4 sm:px-6 lg:px-8 bg-black">
          <div className="max-w-7xl min-h-[500px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Section: Text Content */}
            <div className="space-y-6 z-10">
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
                Modern Indian Fine Dining Franchise Opportunity with Tabla
              </h1>
              <p className="text-lg sm:text-xl text-white">
                Are you ready to be part of a premium dining revolution? Tabla Franchise offers a unique
                opportunity to own a modern Indian fine dining restaurant franchise — a brand that brings
                authentic Indian flavors with a contemporary twist to diners across the USA.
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
        <TrainingComponent/>
        <FinePackages />
        <Testimonial />
        <Beliefs />
        <Marquee/>
        <ChooseUs />
        <CallToAction />
      </div>

      {/* FAQ Section */}
      <FAQHandbook />
    </>
  );
}
export const metadata: Metadata = {
  title: 'Fine Dining Franchise Opportunity in USA | Tabla Franchise',
  description:
    'Partner with Tabla Franchise for a fine dining franchise opportunity in the USA and bring a premium dining experience to your city. Join a trusted brand and grow with confidence.',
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
