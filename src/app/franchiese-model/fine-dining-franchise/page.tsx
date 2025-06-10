'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Head from 'next/head';
import {
  Mail,
  Coffee,
  ForkKnife,
  CheckCircle,
  Handshake,
  Leaf,
  TrendingUp,
} from 'lucide-react';
import type { ReactElement } from 'react';

interface Feature {
  title: string;
  icon: ReactElement;
  desc: string;
  featured?: boolean;
}

const features: Feature[] = [
  {
    title: 'Real Indian Cuisine',
    icon: <ForkKnife size={32} className="text-[#B04F4F]" aria-label="Fork and Knife icon" />,
    desc: 'An impeccable mix of real Indian cuisine and modern fusion.',
  },
  {
    title: 'Both Fine Dining and Fast Casual',
    icon: <Coffee size={32} className="text-[#B04F4F]" aria-label="Coffee icon" />,
    desc: 'Both fine dining and fast casual options under one brand.',
    featured: true,
  },
  {
    title: 'Consistent Quality',
    icon: <CheckCircle size={32} className="text-[#B04F4F]" aria-label="Check circle icon" />,
    desc: 'Consistent quality across our sites as each location uses our chef-driven recipes and fresh ingredients.',
  },
  {
    title: 'Indian Hospitality',
    icon: <Handshake size={32} className="text-[#B04F4F]" aria-label="Handshake icon" />,
    desc: 'An experiential difference as each guest will be greeted with warmth that is rooted in Indian hospitality.',
  },
  {
    title: 'Menu for Everyone',
    icon: <Leaf size={32} className="text-[#B04F4F]" aria-label="Leaf icon" />,
    desc: 'Menu for everyone — diverse choices that appeal to vegans, vegetarians, gluten-free, and meat-lovers.',
  },
  {
    title: 'Marketable Brand',
    icon: <TrendingUp size={32} className="text-[#B04F4F]" aria-label="Trending up icon" />,
    desc: 'Marketable brand that has been successful at locations using consistent practices.',
  },
];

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
  const router = useRouter();

  useEffect(() => {
    router.prefetch('/contactUs');
  }, [router]);

  return (
   <>
    <Head>
        {/* Canonical Tag */}
        <link 
          rel="canonical" 
          href="https://www.tablafranchise.com/franchiese-model/fine-dining-franchise" 
        />
        
        {/* Meta Title */}
        <title>Fine Dining Franchise Opportunity | Tabla Franchise</title>
        
        {/* Meta Description */}
        <meta 
          name="description" 
          content="Partner with Tabla Franchise and bring a premium fine dining experience to your city. Join a trusted brand now!" 
        />
        
        {/* Meta Keywords */}
        <meta 
          name="keywords" 
          content="Fine Dining Franchise, fine dining restaurant franchise, Best fine dining franchise in USA, Luxury restaurant franchise, Invest in fine dining franchise, restaurant franchise business" 
        />
        
        {/* Open Graph / Facebook */}
        <meta 
          property="og:title" 
          content="Fine Dining Franchise Opportunity | Tabla Franchise" 
        />
        <meta 
          property="og:description" 
          content="Partner with Tabla Franchise and bring a premium fine dining experience to your city. Join a trusted brand now!" 
        />
        <meta 
          property="og:url" 
          content="https://www.tablafranchise.com/franchiese-model/fine-dining-franchise" 
        />
        <meta 
          property="og:type" 
          content="website" 
        />

        {/* Organization Schema */}
        <script 
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Fine Dining Franchise Opportunity | Tabla Franchise",
              "alternateName": "Tabla Franchise",
              "url": "https://www.tablafranchise.com/franchiese-model/fine-dining-franchise",
              "logo": "https://www.tablafranchise.com/shared/logo-new.svg",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+1 (689) 698-9212",
                "contactType": "customer service",
                "areaServed": "US"
              },
              "sameAs": [
                "https://www.facebook.com/Tablacuisine",
                "https://x.com/tablacuisine",
                "https://www.instagram.com/tablacuisine/",
                "https://www.youtube.com/@Tablacuisine"
              ]
            })
          }}
        />
        
        {/* Local Business Schema */}
        <script 
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Fine Dining Franchise Opportunity | Tabla Franchise",
              "image": "",
              "@id": "https://www.tablafranchise.com/franchiese-model/fine-dining-franchise/#localbusiness",
              "url": "https://www.tablafranchise.com/franchiese-model/fine-dining-franchise",
              "telephone": "+1 (689) 698-9212",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "5829 Grand National Drive",
                "addressLocality": "Orlando",
                "addressRegion": "FL",
                "postalCode": "32819",
                "addressCountry": "US"
              },
              "sameAs": [
                "https://www.facebook.com/Tablacuisine",
                "https://www.instagram.com/tablacuisine/#",
                "https://www.youtube.com/@Tablacuisine",
                "https://x.com/tablacuisine"
              ]
            })
          }}
        />
      </Head>

    <div className="font-sans text-gray-800 overflow-x-hidden">
      {/* Hero Section */}
      <section
        className="relative w-full min-h-screen bg-cover bg-center flex items-center justify-center text-white"
        style={{ backgroundImage: "url('/FineDine/finedine.webp')" }}
        aria-label="Hero section"
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl w-full px-6 sm:px-10 md:px-16 grid grid-cols-1 md:grid-cols-12 items-center gap-12">
          {/* Text Content */}
          <div className="md:col-span-7 space-y-6 text-center md:text-left">
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent leading-tight drop-shadow-lg"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Tabla Fine-Dining Premium Indian Restaurant Experience
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-200 max-w-2xl mx-auto md:mx-0">
              Searching for somewhere special that serves fantastic Indian cuisine? Tabla Fine Dining combines rich, authentic flavors with a stunning modern atmosphere.
            </p>
            <Link href="/contactUs" legacyBehavior>
              <a
                className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-[#7D0C0C] hover:bg-[#600808] text-white text-sm sm:text-base font-semibold rounded-full shadow-lg transition-transform duration-300 hover:scale-105"
                aria-label="Contact Us"
              >
                <Mail size={20} aria-hidden="true" />
                Contact Us
              </a>
            </Link>
          </div>
          <div className="hidden md:col-span-5 md:flex justify-center"></div>
        </div>
      </section>

      {/* Fine Dining Packages Section */}
      <section
        className="bg-white text-gray-900 py-24 px-4 sm:px-8 md:px-20"
        aria-label="Fine Dining Packages"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <h2 className="text-2xl sm:text-2xl md:text-4xl font-extrabold tracking-tight leading-tight">
              Must&nbsp;
              <em className="italic font-serif text-[#7D0C0C]">experience</em>
              &nbsp;FineDine
            </h2>
            <p className="text-gray-600 text-lg max-w-md leading-relaxed">
              Indulge in our carefully crafted packages that promise captivating and transformative food adventures.
            </p>
          </div>

          {/* Card Grid */}
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {packages.map((pkg) => (
              <div
                key={pkg.title}
                className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl bg-white transition-shadow duration-300 border border-gray-100"
                aria-labelledby={`${pkg.title}-title`}
                aria-describedby={`${pkg.title}-desc`}
              >
                {/* Image */}
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  width={400}
                  height={260}
                  className="w-full h-60 object-cover"
                />

                {/* Text Content */}
                <div className="p-5 space-y-3">
                  <h3
                    id={`${pkg.title}-title`}
                    className="text-xl font-bold text-[#7D0C0C] leading-snug"
                  >
                    {pkg.title}
                  </h3>
                  <p
                    id={`${pkg.title}-desc`}
                    className="text-gray-700 text-sm leading-relaxed"
                  >
                    {pkg.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our True Beliefs Section */}
      <section
        className="relative text-white py-24 px-6 md:px-20 bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: "url('/FineDine/leafe.webp')" }}
        aria-label="Our True Beliefs"
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-0" />

        <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 items-start gap-16 z-10">
          {/* Left Column */}
          <div className="space-y-8">
            <h2 className="text-4xl sm:text-5xl font-serif font-semibold leading-tight">
              What Tabla Franchise{' '}
              <span className="italic font-bold text-[#F3A847] bg-white/10 px-3 py-1 rounded">
                Believes in...
              </span>
            </h2>
            <p className="text-lg text-gray-200 max-w-lg">
              Our core principles are designed to guide every franchisee on a journey
              of support, quality, innovation, and lasting impact.
            </p>
          </div>

          {/* Right Grid */}
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              {
                title: 'Start Strong with Expert Support',
                icon: '🙎‍♂️',
                desc: 'We walk with you every step of the way, from hands-on training to personal onsite support.',
              },
              {
                title: 'A Premium Brand for Guests to Trust',
                icon: '👤',
                desc: "Tabla is more than a name—it's a trusted symbol of excellence in modern Indian dining.",
              },
              {
                title: 'A Culinary Journey Like No Other',
                icon: '🌿',
                desc: 'Our diverse menu brings guests back again and again for unforgettable flavor journeys.',
              },
              {
                title: 'Create Moments that Matter',
                icon: '✈️',
                desc: 'You\'re not just serving food—you’re crafting meaningful moments for every guest.',
              },
              {
                title: 'A Proven Path Plan for Growth',
                icon: '⭐',
                desc: 'Join a profitable model with a proven track record and thriving locations.',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-start gap-3 bg-white/10 border border-white/20 rounded-2xl p-5 hover:bg-[#7D0C0C]/80 hover:border-[#7D0C0C] transition-all duration-300"
              >
                <div className="text-3xl bg-white text-black rounded-full w-10 h-10 flex items-center justify-center shadow">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-gray-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Tabla Section */}
      <section className="bg-white py-24 px-6 md:px-16" aria-label="Why Choose Tabla">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side: Image + Text */}
          <div className="space-y-8">
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="/FineDine/finedine.webp"
                alt="Tabla Chef"
                width={800}
                height={600}
                className="object-cover w-full h-96"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                How Tabla <span className="text-[#7D0C0C]">Differs From Others</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-xl">
                Where authentic flavors meet modern elegance. Tabla redefines culinary excellence with handcrafted experiences and heartfelt hospitality.
              </p>
            </div>
          </div>

          {/* Right Side: Features Grid */}
          <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((item) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-tr from-white via-[#fff8f6] to-[#fffdfc] border border-[#f1e4de] shadow-lg p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                role="region"
                aria-labelledby={`${item.title.replace(/\s+/g, '-')}-label`}
              >
                <div
                  className="flex items-center justify-center w-14 h-14 rounded-full bg-[#7D0C0C]/10 text-[#7D0C0C] text-2xl mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                  aria-hidden="true"
                >
                  {item.icon}
                </div>

                <h4
                  id={`${item.title.replace(/\s+/g, '-')}-label`}
                  className="text-xl font-semibold text-gray-800 group-hover:text-[#7D0C0C] transition-colors duration-300"
                >
                  {item.title}
                </h4>

                <p className="text-sm text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                  {item.desc}
                </p>

                {/* Subtle Hover Layer */}
                <div className="absolute inset-0 rounded-2xl bg-[#7D0C0C]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section
        className="relative bg-cover bg-center bg-no-repeat py-24 px-6 sm:px-10 md:px-16 xl:px-24"
        style={{ backgroundImage: "url('/FineDine/cocktail.webp')" }}
        aria-label="Call to Action - Franchise Video"
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-[#5f0f0f]/80 backdrop-blur-sm" aria-hidden="true" />

        {/* Content */}
        <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-14 z-10">
          {/* Left Text */}
          <div className="space-y-6 text-white">
            <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight drop-shadow-md">
              Grab Your <span className="text-yellow-400">Opportunity</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-200 max-w-xl">
              Bring the joy of fine dining to your area and create a legacy of unforgettable experiences.
            </p>
            <Link href="/contactUs" legacyBehavior>
              <a
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-[#7D0C0C]
                hover:text-white text-black font-semibold rounded-full shadow-md transition-transform duration-300 hover:scale-105"
                role="button"
                tabIndex={0}
              >
                Contact Us
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </Link>
          </div>

          {/* Right Video Card */}
          <div className="relative flex justify-center">
            <div className="bg-white rounded-xl shadow-2xl ring-4 overflow-hidden w-full max-w-md">
              <div className="aspect-video">
                <video
                  src="https://res.cloudinary.com/dv1bullaf/video/upload/v1748289909/cq42ujlx9rlhcx9c5lza.mp4"
                  title="Tabla Franchise Video"
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  controls
                  playsInline
                  aria-describedby="video-caption"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">Tabla Franchise</h3>
                <Link href="/contactUs" legacyBehavior>
                  <a
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#7D0C0C] hover:bg-[#5c0a0a] text-white font-medium rounded-full transition-transform duration-300 hover:scale-105"
                    role="button"
                    tabIndex={0}
                  >
                    Contact Us
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </Link>
              </div>

              {/* Confirmation Tick (Optional) */}
              <div className="absolute bottom-4 right-4 bg-green-500 rounded-full p-2 shadow-md">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <div id="video-caption" className="sr-only">
                Video showing an overview of the Tabla Franchise opportunity.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
   </>
  );
}
