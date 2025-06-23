/**
 * Todo:
 * - Remove the use client from this file.
 * - Add meta tags for SEO
 * - Add schema for this page
 * 
 */

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { FaCheckCircle, FaTools,FaSitemap, FaUserGraduate, FaBullhorn, FaUtensils } from "react-icons/fa";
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
  {
    title: 'Clear & Confident',
    icon: <FaSitemap size={32} className="text-[#B04F4F]" aria-label="Trending up icon" />,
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

const Card = [
  {
    title: "Brand Identity",
    desc: "A well-established brand identity built on trust, taste, and tradition.",
    icon: <FaCheckCircle />,
  },
  {
    title: "Turnkey Setup",
    desc: "Complete restaurant setup assistance from day one.",
    icon: <FaTools />,
  },
  {
    title: "Training & Ops",
    desc: "Comprehensive training and operational support at every step.",
    icon: <FaUserGraduate />,
  },
  {
    title: "Marketing Support",
    desc: "Ongoing marketing, promotions, and national branding efforts.",
    icon: <FaBullhorn />,
  },
  {
    title: "Chef-Curated Menu",
    desc: "A menu designed by expert chefs using premium ingredients.",
    icon: <FaUtensils />,
  },
  {
    title: "Clear & Confident",
    desc: "Access to proven business systems and scalable growth models.",
    icon: <FaSitemap />,
  },
];
export default function FineDiningPage() {
  const router = useRouter();

  useEffect(() => {
    router.prefetch('/contactUs');
  }, [router]);

  return (
   <>
   

    <div className="font-sans text-gray-800 overflow-x-hidden">
      {/* Hero Section */}
      <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Fine Dining Franchise Opportunity in USA | Tabla Franchise",
      alternateName: "Tabla Franchise",
      url: "https://www.tablafranchise.com/franchiese-model/fine-dining-franchise",
      logo: "https://www.tablafranchise.com/shared/logo-new.svg",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+1 (689) 698-9212",
        contactType: "customer service",
        areaServed: "US",
      },
      sameAs: [
        "https://www.facebook.com/Tablacuisine",
        "https://x.com/tablacuisine",
        "https://www.instagram.com/tablacuisine/",
        "https://www.youtube.com/@Tablacuisine",
      ],
    }),
  }}
/>

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "Fine Dining Franchise Opportunity | Tabla Franchise",
      image: "",
      "@id":
        "https://www.tablafranchise.com/franchiese-model/fine-dining-franchise/#localbusiness",
      url: "https://www.tablafranchise.com/franchiese-model/fine-dining-franchise",
      telephone: "+1 (689) 698-9212",
      address: {
        "@type": "PostalAddress",
        streetAddress: "5829 Grand National Drive",
        addressLocality: "Orlando",
        addressRegion: "FL",
        postalCode: "32819",
        addressCountry: "US",
      },
      sameAs: [
        "https://www.facebook.com/Tablacuisine",
        "https://www.instagram.com/tablacuisine/#",
        "https://www.youtube.com/@Tablacuisine",
        "https://x.com/tablacuisine",
      ],
    }),
  }}
/>

     <section
  className="relative w-full min-h-screen bg-cover bg-center flex items-center justify-center text-white"
  style={{ backgroundImage: "url('/FineDine/finedine.webp')" }}
  aria-label="Hero section"
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

  {/* Content */}
  <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 lg:px-10 py-16 md:py-20 grid grid-cols-1 md:grid-cols-12 items-center gap-12">
    {/* Text Section */}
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


      {/* Button */}
      <div className="flex justify-center md:justify-start">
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
    </div>

    {/* Placeholder or Image Area (Optional) */}
    <div className="hidden md:block md:col-span-5"></div>
  </div>
</section>



{/* {new sections} */}

<section className="relative py-20 px-6 sm:px-10 lg:px-16 bg-gradient-to-br from-[#1e1e1e] via-[#2a2a2a] to-[#111] text-white overflow-hidden">
  <div className="max-w-6xl mx-auto space-y-12">

    {/* Heading */}
    <div className="text-center space-y-4">
      <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-[#EDAD00] drop-shadow-md">
        Why Partner with <span className='text-[#7D0C0C] underline '>Tabla  </span>Franchise?
      </h2>
      <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
        As a Tabla Franchise partner, you&apos;ll benefit from a proven system, chef-driven menu, and full operational support tailored for success.
      </p>
    </div>

    {/* Benefits Grid */}
<div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
  {Card.map(({ title, desc, icon }, index) => (
    <div
      key={index}
      className="group relative bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-yellow-400/30 hover:ring-2 hover:ring-yellow-300/40 transition-all duration-300 ease-in-out transform hover:-translate-y-2"
    >
      {/* Icon */}
      <div className="w-14 h-14 sm:w-16 sm:h-16 bg-yellow-100 group-hover:bg-yellow-200 rounded-full flex items-center justify-center mb-5 shadow-inner transition-all duration-300">
        <span className="text-2xl sm:text-3xl text-yellow-600 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 tracking-wide group-hover:text-yellow-600 transition-colors duration-300">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
        {desc}
      </p>

      {/* Optional Glow */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-3xl"></div>
    </div>
  ))}
</div>



    {/* Expansion Text */}
 <div className="relative bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-10 sm:p-12 shadow-2xl text-white space-y-10">
  {/* Header with Icon */}
  <div className="flex items-center gap-4">
    <div className="w-12 h-12 bg-yellow-500/90 text-black text-2xl rounded-full flex items-center justify-center shadow-lg ring-2 ring-yellow-300/50">
      💡
    </div>
    <h3 className="text-2xl sm:text-3xl font-bold tracking-wide text-white">
      Why Choose <span className="text-yellow-400">Tabla?</span>
    </h3>
  </div>

  {/* Body Content */}
  <div className="space-y-6 text-white/90 text-base sm:text-lg leading-relaxed">
    <p>
      Whether you&apos;re an entrepreneur looking to invest in food & hospitality or an experienced restaurateur ready to expand,{" "}
      <strong className="text-yellow-300 font-semibold">Tabla offers a franchise model</strong> that blends creativity, profitability, and operational consistency.
    </p>

    <p>
      Each Tabla location reflects our signature essence — elegant interiors, attentive service, and an inspired Indian menu with{" "}
      <em>vegetarian, vegan, and non-vegetarian options</em>. From luxury dine-in to elevated takeout, every experience is a celebration of flavor and culture.
    </p>

    {/* Callout Block */}
    <div className="bg-yellow-500/10 border-l-4 border-yellow-400 p-5 rounded-2xl shadow-inner">
      <p className="text-lg sm:text-xl font-semibold text-yellow-200">
        Don’t miss your chance to lead a premium dining revolution. Join the Tabla Franchise family and grow with one of America’s top Indian restaurant brands.
      </p>
    </div>
  </div>
</div>


    {/* CTA Button */}
    <div className="text-center mt-10">
  <Link
    href="/contactUs"
    className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-gradient-to-r from-[#7D0C0C] to-[#9e1c1c] hover:from-red-700 hover:to-red-800 text-white font-semibold rounded-full text-lg shadow-xl hover:shadow-2xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-red-400/50"
    aria-label="Inquire about Tabla Franchise"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5 text-white"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 8V7a2 2 0 00-2-2H5a2 2 0 00-2 2v1m18 0v10a2 2 0 01-2 2H5a2 2 0 01-2-2V8m18 0l-9 6-9-6"
      />
    </svg>
    Inquire Now
  </Link>
</div>

  </div>
</section>

      {/* Fine Dining Packages Section */}
     <section
  className="bg-white text-gray-900 py-24 px-4 sm:px-8 md:px-20"
  aria-label="Fine Dining Packages"
>
  <div className="max-w-7xl mx-auto">
    {/* Header */}
    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
      <div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-[#7D0C0C]">
          Must&nbsp;
          <em className="italic font-serif text-black">experience</em>
          &nbsp;<span className="text-[#7D0C0C]">FineDine</span>
        </h2>
        <div className="w-20 h-1 bg-yellow-500 mt-3 rounded"></div>
      </div>
      <p className="text-gray-600 text-lg max-w-md leading-relaxed">
        Indulge in our carefully crafted packages that promise captivating and transformative food adventures.
      </p>
    </div>

    {/* Card Grid */}
    <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {packages.map((pkg) => (
        <div
          key={pkg.title}
          className="group rounded-3xl overflow-hidden bg-white shadow-md hover:shadow-2xl border border-gray-100 transform hover:-translate-y-1 transition duration-300"
        >
          {/* Image */}
          <div className="relative w-full h-60 overflow-hidden">
            <Image
              src={pkg.image}
              alt={pkg.title}
              fill
              className="object-cover group-hover:scale-105 transition duration-500"
            />
          </div>

          {/* Text Content */}
          <div className="p-6 space-y-3">
            <h3
              className="text-xl font-bold text-[#7D0C0C] group-hover:text-yellow-600 transition-colors duration-300"
            >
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
                alt="Premium Indian food franchise opportunity"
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
                  title="Fine-dining Indian restaurant franchise"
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
