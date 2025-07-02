
import Image from "next/image";
import { Mail } from "lucide-react";
import Feature from "../../components/chooseus/Static/StaticFeatures";
import WhyChooseSchema from "../../components/chooseus/Schema/Schema";
import Head from "next/head";
import CallToAction from "../../components/chooseus/CallToAction/CallAction";
import Link from "next/link";
import { Metadata } from "next";
import E2VisaSection from "../../components/chooseus/VisaSection/chooseus";
export default function Chooseus() {
  return (
    <>
    <Head>
      <WhyChooseSchema/>
    </Head>
      <main className="min-h-screen bg-white text-gray-800 font-sans">
        <section
        className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
        aria-label="Hero section with contact invitation"
        role="region"
      >
      
        <div className="absolute inset-0">
          <Image
            src="/FineDine/Crousel/03.webp"
            alt="Dining area with elegant setup"
            fill
            className="object-cover object-center brightness-75"
            priority
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80"
            aria-hidden="true"
          />
        </div>
        {/* Main Content */}
        <div className="relative z-10 max-w-7xl w-full px-1 md:px-12 grid grid-cols-1 md:grid-cols-2 items-center gap-16 py-24">
          <div className="max-w-3xl mx-auto text-center px-4 sm:px-0">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight relative inline-block">
              We&apos;re Here to Help
              <span className="block w-24 h-1 bg-white rounded-full mt-3 mx-auto shadow-md" />
            </h1>
           <p className="mt-8 text-base sm:text-lg md:text-xl text-gray-100 font-medium leading-relaxed tracking-wide max-w-2xl mx-auto text-center md:text-left bg-[#7D0C0C]/10 p-6 rounded-xl border-l-4 border-yellow-400 shadow-sm">
  Have a question about our menu, reservations, franchise, or events? 
  <span className="text-yellow-300 font-semibold"> Our team at Tabla is happy to assist.</span> 
  Call us, message us, or stop by — we&apos;re always here to help you enjoy the best dining experience.
</p>
            <div className="mt-10">
              <Link
  href="/contact"
  className="inline-flex items-center justify-center gap-3 bg-[#7D0C0C] hover:bg-[#5a0909] text-white px-14 py-4 rounded-full text-lg font-semibold shadow-xl transition-transform duration-300 ease-in-out hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
  aria-label="Contact Tabla team"
>
  <Mail className="w-6 h-6" aria-hidden="true" />
  Contact Us
</Link>
            </div>
          </div>

          <div
            className="relative flex justify-center items-center sm:flex"
            aria-hidden="true"
          >
            {/* Main Image - always visible */}
            <div className="relative w-72 h-72 md:w-96 md:h-96 overflow-hidden shadow-2xl border-[6px] border-white/10 rounded-3xl">
              <Image
                src="/FineDine/Crousel/01.webp"
                alt="Restaurant interior"
                fill
                className="object-cover object-center rounded-3xl"
                priority
              />
            </div>

            {/* Top Right Smaller Image - hidden on mobile */}
            <div className="hidden sm:absolute -top-8 -right-8 w-28 h-28 overflow-hidden border-4 border-white shadow-xl rounded-2xl">
              <Image
                src="/shared/winter01.webp"
                alt="Dish with spices and garnish"
                fill
                className="object-cover object-center rounded-2xl"
              />
            </div>

            {/* Bottom Left Smaller Image - hidden on mobile */}
            <div className="hidden sm:absolute -bottom-8 -left-8 w-24 h-24 overflow-hidden border-4 border-white shadow-xl rounded-2xl">
              <Image
                src="/shared/winter02.webp"
                alt="Plated Indian dish"
                fill
                className="object-cover object-center rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>
        {/* Why Choose Tabla Section */}
       <Feature/>
        {/* E2 Visa Franchise Opportunity */}
        <E2VisaSection/>
        {/* Final CTA */}
        <CallToAction/>
      </main>
    </>
  );
}

export const metadata:Metadata = {
  title: 'Why Choose Tabla Franchise | Proven Restaurant Model',
  description:
    'Discover why investors trust Tabla Franchise—support, training, and a successful food business model. Partner with us today!',
  keywords: [
    'Profitable food franchise opportunities',
    'Why invest in a food franchise',
    'Benefits of owning a food franchise',
  ],
  alternates: {
    canonical: 'https://www.tablafranchise.com/why-choose-us/',
  },
  openGraph: {
    title: 'Why Choose Tabla Franchise | Proven Restaurant Model',
    description:
      'Discover why investors trust Tabla Franchise—support, training, and a successful food business model.',
    url: 'https://www.tablafranchise.com/why-choose-us/',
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
    title: 'Why Choose Tabla Franchise | Proven Restaurant Model',
    description:
      'Join a franchise backed by training, proven systems, and growth potential.',
    images: ['https://www.tablafranchise.com/shared/logo-new.svg'],
  },
};