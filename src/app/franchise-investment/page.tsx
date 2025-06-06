'use client';

import { useRouter } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Home, Sofa, Package, PartyPopper, DollarSign, Flag, Monitor, UserCheck, FileText, Star, Wine, Megaphone, MapPin, Cpu,
} from 'lucide-react';
import { Mail } from "lucide-react";

function InfoItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="text-2xl" aria-hidden="true">{icon}</div>
      <div>
        {label && <p className="text-lg font-semibold text-gray-800">{label}</p>}
        <p className="text-sm text-gray-600">{value}</p>
      </div>
    </div>
  );
}

const inclusions = [
  {
    icon: <Home />,
    title: 'Construction and Leasehold Improvements',
    subtitle: 'Building and Renovations',
    description:
      'Build your unit and leasehold improvements to meet the standards set by Tabla from a brand and operational perspective.',
    img: '/Investment/construct.webp',
  },
  {
    icon: <Sofa />,
    title: 'Furniture, Fixtures, and Equipment',
    subtitle: 'Office and Store Setup',
    description: 'Furniture and equipment needed to fully furnish the space.',
    img: '/Investment/Furniture.webp',
  },
  {
    icon: <Package />,
    title: 'Initial Inventory',
    subtitle: 'Stock and Supplies',
    description:
      'Article items necessary for unit operations including ingredients, packaging, etc.',
    img: '/Investment/inventory.webp',
  },
  {
    icon: <PartyPopper />,
    title: 'Marketing for Grand Opening',
    subtitle: 'Launch Campaign',
    description:
      'Targeted local and social media campaigns to create hype and drive traffic on opening day.',
    img: '/Investment/opening.webp',
  },
  {
    icon: <DollarSign />,
    title: 'Initial Working Capital',
    subtitle: 'Operational Funds',
    description:
      'Payment of initial costs for payroll, inventory, utilities, and operating costs before revenue starts generating.',
    img: '/Investment/intialcapital.webp',
  },
  {
    icon: <Flag />,
    title: 'Eye-catching Branded Signage',
    subtitle: 'Brand Visibility',
    description:
      'Branded indoor and outdoor signage to increase visibility while enhancing our brand.',
    img: '/Investment/signage.webp',
  },
  {
    icon: <Monitor />,
    title: 'Restaurant Software Systems',
    subtitle: 'Technology Setup',
    description:
      'Modern point-of-sale and inventory management and reservations software to function seamlessly on a daily basis.',
    img: '/Investment/software.webp',
  },
  {
    icon: <UserCheck />,
    title: 'Training and Onsite Support',
    subtitle: 'Onsite Support',
    description:
      'Onsite training and support for the opening and staff training prior to the launch.',
    img: '/Investment/support.webp',
  },
  {
    icon: <FileText />,
    title: 'Operations Manuals and SOP (Standard Operating Procedures)',
    subtitle: 'Operations Manuals',
    description:
      'In place to ensure that the food quality and customer experience is consistent.',
    img: '/Investment/operation.webp',
  },
];

const cards = [
  {
    icon: <DollarSign />,
    title: 'Royalty',
    subtitle: '6% of Gross Sales/Week',
    desc: 'We utilize the royalty funds to ensure your success by providing continued support and training.',
  },
  {
    icon: <Megaphone />,
    title: 'Brand Development Fund',
    subtitle: '2% of Gross Revenue/Week',
    desc: 'We run constant brand awareness campaigns and business development initiatives across all outlets.',
  },
  {
    icon: <MapPin />,
    title: 'Local Advertising',
    subtitle: '2% of Gross Revenue/Month',
    desc: 'Used for hyper-local marketing efforts to drive traffic and boost community presence.',
  },
  {
    icon: <Cpu />,
    title: 'Technology Fee',
    subtitle: '$500/month (Fast Casual) | $750/month (Fine Dining)',
    desc: 'Covers advanced systems to improve operations and elevate the customer experience.',
  },
];

const headings = [
  { title: 'Own Your Future', subtitle: 'Become a Tabla Franchisee Today' },
  { title: 'Serve Excellence', subtitle: 'Join the Tabla Legacy' },
  { title: 'A Taste of Success', subtitle: 'Launch Your Tabla Franchise' },
  { title: 'Craft Your Legacy', subtitle: 'Partner with Tabla Today' },
  { title: 'Elevate Dining', subtitle: 'Embark on Your Tabla Journey' },
  { title: 'Lead the Table', subtitle: 'Franchise with Tabla' },
];

export default function FranchiseDetails() {
  const [index, setIndex] = useState(0);
  const router = useRouter();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    document.title = "Franchise Investment Opportunity | Launch a Profitable Franchise";

    function setMeta(name: string, content: string) {
      let element = document.querySelector(`meta[name="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('name', name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    }

    setMeta("description", "Explore franchise investment opportunities with high ROI. Start your own profitable franchise business with full support and proven success.");
    setMeta("keywords", "Franchise Investment, Franchise Investment Opportunity, Investment for Food Franchise");
    setMeta("robots", "index, follow");

   
    let canonical = document.querySelector("link[rel='canonical']");
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      canonical.setAttribute('href', 'https://www.tablafranchise.com/franchise-investment');
      document.head.appendChild(canonical);
    }

    const localBusinessJSON = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Franchise Investment Opportunity | Launch a Profitable Franchise",
      "image": "",
      "@id": "https://www.tablafranchise.com/franchise-investment/#localbusiness",
      "url": "https://www.tablafranchise.com/franchise-investment",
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
    };

    const organizationJSON = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Franchise Investment Opportunity | Launch a Profitable Franchise",
      "alternateName": "Tabla Franchise",
      "url": "https://www.tablafranchise.com/franchise-investment",
      "logo": "https://www.tablafranchise.com/shared/logo-new.svg",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "",
        "contactType": ""
      },
      "sameAs": [
        "https://www.facebook.com/Tablacuisine",
        "https://x.com/tablacuisine",
        "https://www.instagram.com/tablacuisine/",
        "https://www.youtube.com/@Tablacuisine"
      ]
    };

    function addJsonLd(id: string, json: object) {
      if (!document.getElementById(id)) {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.id = id;
        script.text = JSON.stringify(json);
        document.head.appendChild(script);
      }
    }

    addJsonLd('local-business-jsonld', localBusinessJSON);
    addJsonLd('organization-jsonld', organizationJSON);

  }, []);

  useEffect(() => {
    const iv = setInterval(() => {
      setIndex(i => (i + 1) % headings.length);
    }, 5000);
    return () => clearInterval(iv);
  }, []);

  const goToForm = () => {
    router.push("/contactUs");
  };

  return (
    <div className="font-sans text-gray-800 overflow-x-hidden">
      <section
        className="relative bg-black min-h-screen text-white py-16 sm:py-20 md:py-24 px-6 sm:px-12 md:px-20 lg:px-28 xl:px-36 overflow-hidden w-full"
        aria-label="Tabla Franchise section"
        role="region"
      >
        {/* Background Image & Overlays */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/Investment/investment-banner.webp"
            alt="Tabla Franchise"
            fill
            className="object-cover object-center opacity-40"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black opacity-60" />
          <div className="absolute inset-0 bg-pattern opacity-10" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center px-4 sm:px-6 md:px-0">
          {/* Text Content */}
          <div className="space-y-8 py-12 mt-5 sm:mt-3 md:mt-5 lg:mt-20 px-4 sm:px-6 md:px-0 max-w-3xl mx-auto md:mx-0 text-center md:text-left">
            <h1
              className="
                text-4xl sm:text-5xl lg:text-4xl xl:text-5xl 
                font-extrabold font-serif leading-tight drop-shadow-xl
                max-w-full
              "
            >
              <span className="inline-block bg-transparent text-white font-bold tracking-tight font-sans select-none px-8 py-4 rounded-xl shadow-lg backdrop-blur-md backdrop-brightness-90 transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl text-3xl md:text-5xl max-w-lg">
                Tabla Franchise Investment
              </span>

              <br />
              <span className="block mt-2 sm:mt-4 md:mt-5 lg:mt-8 xl:mt-10 text-yellow-400 font-thin dark:text-yellow-300 text-3xl sm:text-4xl font-semibold tracking-wide leading-tight max-w-lg mx-auto md:mx-0 text-center md:text-left drop-shadow-md">
                A Chance to Be Part of Tabla&apos;s Legacy!
              </span>
            </h1>

            <p className="mt-6 text-gray-300 text-lg sm:text-xl font-light leading-relaxed max-w-xl mx-auto md:mx-0 drop-shadow-sm">
              Join a brand that blends tradition, innovation, and community. Choose your option – a cozy Fast Casual place or an elegant Fine Dining experience.
            </p>

            <button
              onClick={goToForm}
              className="relative inline-flex items-center cursor-pointer justify-center px-12 py-4 mt-10 text-lg font-semibold text-[#892430] bg-white rounded-full shadow-lg overflow-hidden group transition duration-300 hover:text-white hover:bg-gradient-to-r hover:from-[#b54e3c] hover:to-[#892430]"
              aria-label="Contact Now"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#b54e3c] to-[#892430] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
              <span className="relative z-10">Contact Now</span>
              <span
                className="absolute rounded-full bg-white opacity-20 w-0 h-0 group-hover:w-44 group-hover:h-44 transition-all duration-500 ease-out"
                style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Right Column - Card */}
          <div className="relative hidden sm:flex justify-center w-full">
            <div
              className="bg-white text-[#892430] rounded-2xl shadow-2xl border border-orange-200 backdrop-blur-md text-center p-6 sm:p-8 w-full max-w-xs md:absolute md:-bottom-10 md:left-1/2 md:-translate-x-1/2"
              role="complementary"
            >
              <h4 className="font-bold text-lg sm:text-xl mb-2">{headings[index].title}</h4>
              <p className="text-sm sm:text-base text-gray-700">{headings[index].subtitle}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Breakdown */}
      <section className="py-20 px-6 sm:px-12 md:px-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="inline-block bg-[#7D0C0C] text-white text-3xl sm:text-2xl font-bold tracking-wide px-6 py-3 shadow-md text-center mb-6">
            Investment Breakdown
          </h2>

          <div className="relative pl-6 max-w-2xl mx-auto mb-6">
            <span className="absolute left-0 top-2 w-1 h-5 bg-[#7D0C0C] rounded"></span>
            <p className="text-gray-700 text-base sm:text-lg leading-snug">
              Choose a model that fits your goals — from quick-service concepts to premium dining spaces.
            </p>
          </div>
        </div>

        <div className="mt-20 space-y-28">
          {/* Fast Casual */}
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div
              className="relative w-full lg:w-1/2 rounded-3xl overflow-hidden shadow-2xl group transform hover:scale-[1.03] transition-transform duration-500 border border-yellow-300"
              style={{ aspectRatio: '7 / 4.5', minHeight: '250px' }}
            >
              <Image
                src="/Investment/fc01.webp"
                alt="Fast Casual Concept"
                layout="fill"
                objectFit="cover"
                className="rounded-3xl"
                priority
              />
            </div>

            <div className="relative w-full lg:w-1/2 bg-[#fffefc] rounded-3xl border shadow-xl px-8 py-10 space-y-6 overflow-hidden border-yellow-300 before:absolute before:inset-y-0 before:left-0 before:w-2 before:bg-gradient-to-b before:from-yellow-400 before:to-orange-400 before:rounded-l-3xl">
              {/* Header with Icon */}
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-tr from-yellow-400 to-orange-400 text-white p-4 rounded-full shadow-md">
                  <Home size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Fast Casual Restaurant</h3>
              </div>

              {/* List Items */}
              <ul className="text-gray-700 space-y-4 text-base leading-relaxed">
                <InfoItem icon={<DollarSign />} label="Startup Investment" value="$185,000 to $400,000" />
                <InfoItem icon={<FileText />} label="Franchise Fee" value="$36,000" />
                <InfoItem icon={<Star />} label="Description" value="Ideal for entrepreneurs looking for a streamlined and profitable model with lower startup costs." />
              </ul>
            </div>
          </div>

          {/* Fine Dining */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
            <div
              className="relative w-full lg:w-1/2 overflow-hidden rounded-3xl shadow-xl border border-red-300 hover:scale-105 transition-transform duration-300"
              style={{ aspectRatio: '8 / 4.5', minHeight: '250px' }}
            >
              <Image
                src="/Investment/finedine.webp"
                alt="Fine Dining Restaurant"
                layout="fill"
                objectFit="cover"
                className="rounded-3xl"
                priority
              />
            </div>

            <div className="relative w-full lg:w-1/2 bg-white rounded-3xl shadow-xl border border-red-300 p-10 overflow-hidden transition-transform hover:scale-[1.02] duration-300 group">
              {/* Decorative Left Bar */}
              <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-red-400 to-yellow-300 rounded-l-3xl" />

              {/* Header Section */}
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-gradient-to-tr from-red-400 to-yellow-400 text-white p-4 rounded-full shadow-lg">
                  <Wine size={26} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Fine Dining Restaurant</h3>
                  <p className="text-sm text-gray-500">Elegant & elevated experiences</p>
                </div>
              </div>

              {/* Information Items */}
              <div className="space-y-5 text-gray-700">
                <InfoItem
                  icon={<DollarSign />}
                  label="Startup Investment"
                  value="$324,000 to $629,000"
                />
                <InfoItem
                  icon={<FileText />}
                  label="Franchise Fee"
                  value="$45,000"
                />
                <InfoItem
                  icon={<Star />}
                  label="Description"
                  value="Perfect for owners seeking to provide a premium dining experience with higher revenue potential."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ongoing Investment Structure */}
      <section className="relative bg-white py-24 px-4 sm:px-8 md:px-16 lg:px-20 overflow-hidden">
        {/* Decorative side image */}
        <div className="hidden md:block absolute top-0 left-0 w-1/4 h-full">
          <Image
            src="/Investment/3d.webp"
            alt="Investment graphic"
            width={320}
            height={600}
            className="h-full object-contain opacity-80"
            priority
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-14 md:gap-20 items-start">
          {/* Left Content Block */}
          <div className="relative bg-white rounded-3xl p-8 sm:p-10 lg:p-12 shadow-xl border border-gray-100 max-w-xl mx-auto text-left transition-all duration-300 hover:shadow-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight bg-gradient-to-r from-[#a83232] via-[#7D0C0C] to-[#a83232] bg-clip-text text-transparent mb-6">
              Ongoing Investment
            </h2>
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
              Our ongoing investment model is designed to support your success from day one.
              Enjoy access to industry-leading tools, powerful marketing strategies, and dedicated support from our expert team.
            </p>
            <div className="flex items-center gap-4">
              <span className="inline-block w-2 h-2 rounded-full bg-[#7D0C0C] animate-ping"></span>
              <button
                onClick={goToForm}
                className="bg-[#7D0C0C] text-white cursor-pointer font-semibold py-3 px-6 rounded-xl shadow-md hover:bg-[#a51111] transition duration-300 hover:scale-105"
              >
                Join Tabla Franchise
              </button>
            </div>
          </div>
          {/* Right Cards Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {cards.map((card, i) => (
              <div
                key={i}
                className="group p-6 bg-[#fff8f6] border border-[#f4e3dd] rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
              >
                <div className="text-[#7D0C0C] text-3xl mb-3">{card.icon}</div>
                <h4 className="text-lg font-bold text-gray-800 mb-1">{card.title}</h4>
                <p className="text-sm text-[#a75b4e] mb-1 font-medium">{card.subtitle}</p>
                <p className="text-sm text-gray-600">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Inclusions */}
      <section className="bg-[#0f121a] py-20 px-4 mb-5 sm:px-8 md:px-16 space-y-14">
        <div className="max-w-5xl mx-auto text-center">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#f3704b] via-[#ff9068] to-[#f3704b] leading-tight mb-4">
              What&apos;s Included in Your Initial Startup Investment?
            </h2>

            <div className="w-16 h-1 mx-auto bg-gradient-to-r from-[#f3704b] to-[#ff9068] rounded-full" />
          </div>

          <p className="text-gray-400 text-base sm:text-lg mt-4 max-w-2xl mx-auto">
            Here&apos;s a detailed breakdown of the essential components you&apos;ll receive when you invest in a Tabla Franchise.
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto space-y-14">
          {inclusions.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col lg:flex-row items-center gap-8 bg-[#1c2330] p-6 md:p-8 rounded-2xl border border-gray-700 shadow-xl relative z-10"
            >
              {/* Number Badge */}
              <div className="absolute -top-6 left-6 bg-[#f3704b] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-md border-4 border-[#0f121a] text-sm z-20">
                {idx + 1}
              </div>

              {/* Image or Icon */}
              <div className="w-full lg:w-1/3 rounded-xl overflow-hidden border border-gray-600 shadow-lg">
                {item.img ? (
                  <Image
                    src={item.img}
                    alt={item.title}
                    width={600}
                    height={340}
                    className="w-full h-48 md:h-60 object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                ) : (
                  <div className="flex items-center justify-center h-48 md:h-60 bg-gradient-to-br from-[#b54e3c] to-[#892430] text-white text-5xl">
                    {item.icon}
                  </div>
                )}
              </div>

              {/* Textual Content */}
              <div className="flex-1 text-left space-y-3 w-full lg:w-2/3">
                <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                {item.subtitle && <h4 className="text-[#f3704b] font-semibold">{item.subtitle}</h4>}
                {item.description && (
                  <p className="text-gray-300 text-base leading-relaxed">{item.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call To Action */}
      <section className="relative bg-black text-white md:min-h-[400px] md:pt-20 py-12 overflow-hidden px-4 sm:px-8 md:px-16 max-w-3xl mx-auto text-center max-w-full px-2">
        <div className="absolute inset-0">
          <Image
            src="/Investment/finedine.webp"
            alt="Tabla Ambience"
            fill
            className="object-cover opacity-30"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-[#892430]/80 mix-blend-multiply" />
        </div>

        <div className="relative z-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 leading-snug">
            Join a brand that values authenticity and unforgettable guest experiences.
          </h2>
          <p className="text-lg opacity-90 mb-6">
            Ready to take the first step? Contact us today to schedule a consultation and start your Tabla journey!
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
      </section>
    </div>
  );
}
