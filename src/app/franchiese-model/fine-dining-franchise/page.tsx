
import Image from 'next/image';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import CallToAction from '../../../components/finedining-franchise/CallToAction/Cat';
import TablaFranchise from '../../../components/finedining-franchise/TablaFranchise/TablaFranchise';
import ChooseUs from '../../../components/finedining-franchise/WhyChooseUs/ChooseUs';
import Beliefs from '../../../components/finedining-franchise/TrueBeliefs/Beliefs';
import FineDiningData from '../../../components/finedining-franchise/FineDine-Schema/Schema';
import { Metadata } from 'next';
import FAQHandbook from '../../../components/finedining-franchise/faq';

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
        {/* Hero Section */}
        <section
  className="relative w-full min-h-screen bg-cover bg-center flex items-center justify-center text-white"
  style={{ backgroundImage: "url('/FineDine/finedine.webp')" }}
  aria-label="Hero section"
>
  <div className="absolute inset-0 bg-black/70"></div>

  <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 lg:px-10 py-16 md:py-20 grid grid-cols-1 md:grid-cols-12 items-center gap-12">
    {/* Left Text Content */}
    <div className="md:col-span-7 space-y-6 text-center md:text-left">
      <h1
        className="text-2xl sm:text-5xl md:text-3xl lg:text-5xl mt-5 font-extrabold bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent leading-tight drop-shadow-lg"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        Modern Indian Fine Dining Franchise Opportunity with Tabla
      </h1>

      <p className="text-center md:text-left text-base sm:text-lg lg:text-xl text-gray-200 leading-relaxed max-w-3xl mx-auto md:mx-0 px-4 py-4 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm shadow-lg transition duration-300 hover:shadow-2xl">
        Are you ready to be part of a premium dining revolution?{" "}
        <strong className="text-white">Tabla Franchise</strong> offers a unique opportunity to own a modern Indian fine dining restaurant franchise — a brand that brings authentic Indian flavors with a contemporary twist to diners across the USA.
        <br className="hidden sm:block" />
        <br />
        Tabla is more than just an Indian restaurant. With years of proven success and multiple thriving locations, we’ve built a reputation for rich culinary experiences in an upscale, inviting atmosphere — blending traditional Indian cuisine with global influence.
      </p>

      <div className="flex justify-center md:justify-start">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-[#7D0C0C] hover:bg-[#600808] text-white text-sm sm:text-base font-semibold rounded-full shadow-lg transition-transform duration-300 hover:scale-105"
          aria-label="Contact Us"
        >
          <Mail size={20} aria-hidden="true" />
          Contact Us
        </Link>
      </div>
    </div>

    {/* Right Image Section */}
    <div className="md:col-span-5 flex justify-center md:justify-end">
      <div className="w-full max-w-[400px] md:max-w-full flex-shrink-0 relative shadow-xl rounded-3xl overflow-hidden transform transition-transform duration-300 hover:scale-105">
        <Image
          src="/FineDine/Crousel/01.webp"
          alt="Fine Dining"
          className="w-full h-auto object-cover rounded-3xl"
        />
      </div>
    </div>
  </div>
</section>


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
      </div>
      {/* FAQ Section */}
      <FAQHandbook/>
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

