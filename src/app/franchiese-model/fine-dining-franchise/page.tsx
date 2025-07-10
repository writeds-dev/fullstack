import Link from 'next/link';
import './index.scss';
import Image from 'next/image';
import { Mail } from 'lucide-react';
import CallToAction from '../../../components/finedining-franchise/CallToAction/Cat';
import TablaFranchise from '../../../components/finedining-franchise/TablaFranchise/TablaFranchise';
import ChooseUs from '../../../components/finedining-franchise/WhyChooseUs/ChooseUs';
import Beliefs from '../../../components/finedining-franchise/TrueBeliefs/Beliefs';
import FineDiningData from '../../../components/finedining-franchise/FineDine-Schema/Schema';
import FAQHandbook from '../../../components/finedining-franchise/faq';
import Contact from '@/components/finedining-franchise/CTA/page';

const packages = [
  {
    title: 'Full-Service Dining',
    image: '/FineDine/Full-Dine.webp',
    description: 'Comfortable seating arrangement for in-house fine dining with seating for 90 to 150 guests.',
  },
  {
    title: 'Expansive Menu',
    image: '/FineDine/menu.webp',
    description: 'Indian, Chinese, and Thai cuisine with authentic flavors and fusion dishes.',
  },
  {
    title: 'Full Bar',
    image: '/FineDine/bar.webp',
    description: 'Enhance the dining experience with alcoholic (optional) and non-alcoholic beverages.',
  },
  {
    title: 'Events',
    image: '/FineDine/event.webp',
    description: 'Host special occasions and celebrations at your location.',
  },
];

export default function FineDiningPage() {
  return (
    <>
      <FineDiningData />

<div className="font-sans text-gray-800 overflow-x-hidden">
{/* Hero Section with Background Image Slider */}
<div className="py-24 px-4 sm:px-6 lg:px-8 bg-slider">
  {/* Main content area */}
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
    
    <div className="relative w-full h-[500px]">
      <Image 
        src="/FineDine/Crousel/04.webp" 
        alt="Modern Indian Fine Dining" 
        layout="fill" 
        objectFit="cover" 
        className="rounded-lg"
      />
    </div>
  </div>
</div>


        {/* Tabla Franchise Section */}
        <TablaFranchise />

        {/* Fine Dining Packages Section */}
        <section className="bg-white text-gray-900 py-24 px-4 sm:px-8 md:px-20" aria-label="Fine Dining Packages">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
              <div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-[#7D0C0C]">
                  Must <em className="italic font-serif text-black">experience</em> <span className="text-[#7D0C0C]">FineDine</span>
                </h2>
                <div className="w-20 h-1 bg-yellow-500 mt-3 rounded"></div>
              </div>
              <p className="text-gray-600 text-lg max-w-md leading-relaxed">
                Indulge in our carefully crafted packages that promise captivating and transformative food adventures.
              </p>
            </div>

            <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {packages.map((pkg) => (
                <div
                  key={pkg.title}
                  className="group rounded-3xl overflow-hidden bg-white shadow-md hover:shadow-2xl border border-gray-100 transform hover:-translate-y-1 transition duration-300"
                >
                  <div className="relative w-full h-60 overflow-hidden">
                    <Image
                      src={pkg.image}
                      alt={pkg.title}
                      fill
                      className="object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="text-xl font-bold text-[#7D0C0C] group-hover:text-yellow-600 transition-colors duration-300">
                      {pkg.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 group-hover:text-gray-800 leading-relaxed transition-colors duration-300">
                      {pkg.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Other Sections */}
        <Beliefs />
        <ChooseUs />
        <CallToAction />
        <Contact />
      </div>

      {/* FAQ Section */}
      <FAQHandbook />
    </>
  );
}

export const metadata = {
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
