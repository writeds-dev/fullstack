/**
 *
 * Todo:
 * - Remove the use client from here!
 * - Schema need to be added in a head tag instead of body.
 * - Add the meta tags for SEO
 * - use const file for all static data.
 */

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
        <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Franchise Investment Opportunity | Launch a Profitable Franchise",
            image: "https://www.tablafranchise.com/Investment/franchise-image.jpg",
            "@id": "https://www.tablafranchise.com/franchise-investment/#localbusiness",
            url: "https://www.tablafranchise.com/franchise-investment",
            telephone: "+1 (689) 698-9212",
            address: {
              "@type": "PostalAddress",
              streetAddress: "5829 Grand National Drive",
              addressLocality: "Orlando",
              addressRegion: "FL",
              postalCode: "32819",
              addressCountry: "US"
            },
            sameAs: [
              "https://www.facebook.com/Tablacuisine",
              "https://www.instagram.com/tablacuisine/#",
              "https://www.youtube.com/@Tablacuisine",
              "https://x.com/tablacuisine"
            ]
          })
        }}
      />
        {/* Background Image & Overlays */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/Investment/investment-banner.webp"
            alt="Food franchise cost"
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
          <div className="space-y-8 py-12 sm:mt-3 md:mt-5 lg:mt-20 px-4 sm:px-6 md:px-0 max-w-3xl mx-auto md:mx-0 text-center md:text-left">
            <h1
              className="
                text-4xl sm:text-5xl lg:text-4xl xl:text-5xl 
                font-extrabold font-serif leading-tight drop-shadow-xl
                max-w-full
              "
            >
              <span className="inline-block text-white text-3xl md:text-5xl font-extrabold tracking-tight px-2 md:px-0 transition-all duration-300 ease-in-out hover:tracking-widest hover:text-yellow-400">
  Tabla Franchise Investment
</span>


              <br />
              <span className="block mt-6 sm:mt-8 md:mt-10 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-snug text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 max-w-2xl mx-auto md:mx-0 text-center md:text-left drop-shadow-lg">
  Be a Part of Tabla’s Growing Legacy
</span>

            </h1>

            <p className="mt-6 text-lg sm:text-xl font-medium text-white/90 leading-relaxed max-w-xl mx-auto md:mx-0 bg-white/5 backdrop-blur-sm px-6 py-4 rounded-xl shadow-md border border-white/10">
  Join a brand that blends <span className="text-yellow-300 font-semibold">tradition</span>, 
  <span className="text-yellow-300 font-semibold"> innovation</span>, and 
  <span className="text-yellow-300 font-semibold"> community</span>. Choose your option – a cozy 
  <span className="italic text-yellow-200"> Fast Casual</span> place or an elegant 
  <span className="italic text-yellow-200"> Fine Dining</span> experience.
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
    className="bg-white border border-gray-200 rounded-xl shadow-md p-6 sm:p-8 w-full max-w-sm md:absolute md:-bottom-12 md:left-1/2 md:-translate-x-1/2 transition duration-300 ease-in-out hover:shadow-lg"
    role="complementary"
  >
    <h4 className="text-lg sm:text-xl font-semibold text-gray-800 text-center mb-2">
      {headings[index].title}
    </h4>
    <hr className="w-12 border-t-2 border-yellow-400 mx-auto mb-4" />
    <p className="text-gray-600 text-sm sm:text-base text-center leading-relaxed">
      {headings[index].subtitle}
    </p>
  </div>
</div>

        </div>
      </section>



      {/* Investment Breakdown */}
      <section className="py-20 px-6 sm:px-12 md:px-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto text-center px-4 sm:px-6 lg:px-8">
  <h2 className="text-4xl sm:text-5xl font-extrabold text-[#7D0C0C] tracking-tight mb-6 relative">
    Investment Breakdown
    <span className="block mx-auto mt-3 w-20 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full" />
  </h2>

  <div className="relative max-w-2xl mx-auto mt-6 text-gray-700">
    <p className="text-base sm:text-lg leading-relaxed font-medium bg-[#FFF7ED] px-5 py-4 rounded-lg shadow-sm border-l-4 border-yellow-400">
      <span className="absolute -left-3 top-4 w-2 h-2 bg-[#7D0C0C] rounded-full" />
      Choose a model that fits your goals — from quick-service concepts to premium dining spaces.
    </p>
  </div>
</div>

        <div className="mt-20 space-y-28">
          {/* Fast Casual */}
         <div className="flex flex-col lg:flex-row items-center gap-14">
  {/* Image Section */}
  <div
    className="relative w-full lg:w-1/2 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-transform duration-500 transform hover:scale-105 border border-yellow-300"
    style={{ aspectRatio: '7 / 4.5', minHeight: '260px' }}
  >
    <Image
      src="/Investment/fc01.webp"
      alt="Franchise Furniture"
      layout="fill"
      objectFit="cover"
      className="rounded-3xl"
      priority
    />
  </div>

  {/* Info Card */}
  <div className="relative w-full lg:w-1/2 bg-white rounded-3xl border border-yellow-300 shadow-lg px-8 py-10 space-y-6 transition-transform duration-300 hover:shadow-2xl">
    {/* Accent Bar */}
    <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-yellow-400 to-orange-400 rounded-l-3xl" />

    {/* Title and Icon */}
    <div className="flex items-center gap-4 mb-4">
      <div className="bg-gradient-to-tr from-yellow-400 to-orange-400 text-white p-3 rounded-full shadow-md">
        <Home size={22} />
      </div>
      <h3 className="text-2xl font-bold text-gray-900">Fast Casual Restaurant</h3>
    </div>

    {/* Investment Details */}
    <ul className="space-y-5 text-gray-700 text-base leading-relaxed">
      <InfoItem
        icon={<DollarSign className="text-yellow-500" />}
        label="Startup Investment"
        value="$185,000 – $400,000"
      />
      <InfoItem
        icon={<FileText className="text-yellow-500" />}
        label="Franchise Fee"
        value="$36,000"
      />
      <InfoItem
        icon={<Star className="text-yellow-500" />}
        label="Why This Model"
        value="Perfect for entrepreneurs seeking high-efficiency and lower-cost entry into the Indian cuisine market."
      />
    </ul>
  </div>
</div>

          {/* Fine Dining */}
         <div className="flex flex-col lg:flex-row-reverse items-center gap-14">
  {/* Image Section */}
  <div
    className="relative w-full lg:w-1/2 overflow-hidden rounded-3xl shadow-xl border border-red-300 transition-transform duration-500 hover:scale-105"
    style={{ aspectRatio: '8 / 4.5', minHeight: '260px' }}
  >
    <Image
      src="/Investment/finedine.webp"
      alt="Startup Investment Franchise"
      layout="fill"
      objectFit="cover"
      className="rounded-3xl"
      priority
    />
  </div>

  {/* Info Card */}
  <div className="relative w-full lg:w-1/2 bg-white rounded-3xl shadow-lg border border-red-300 px-8 py-10 overflow-hidden transition-transform duration-300 hover:shadow-2xl">
    {/* Accent Gradient Bar */}
    <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-red-500 to-yellow-300 rounded-l-3xl" />

    {/* Title + Icon */}
    <div className="flex items-center gap-4 mb-4">
      <div className="bg-gradient-to-tr from-red-400 to-yellow-400 text-white p-3 rounded-full shadow-md">
        <Wine size={22} />
      </div>
      <div>
        <h3 className="text-2xl font-bold text-gray-900">Fine Dining Restaurant</h3>
        <p className="text-sm text-gray-500">Elegant & Elevated Experiences</p>
      </div>
    </div>

    {/* Investment Details */}
    <ul className="space-y-5 text-gray-700 text-base leading-relaxed">
      <InfoItem
        icon={<DollarSign className="text-red-400" />}
        label="Startup Investment"
        value="$324,000 – $629,000"
      />
      <InfoItem
        icon={<FileText className="text-red-400" />}
        label="Franchise Fee"
        value="$45,000"
      />
      <InfoItem
        icon={<Star className="text-red-400" />}
        label="Why This Model"
        value="Perfect for owners looking to create a high-end Indian dining experience with elevated ambiance and revenue."
      />
    </ul>
  </div>
</div>
</div>

      </section>

      <section className="relative bg-white py-24 px-4 sm:px-8 md:px-16 lg:px-24 overflow-hidden">
  {/* Decorative side image */}
  <div className="hidden md:block absolute top-0 left-0 w-1/4 h-full pointer-events-none">
    <Image
      src="/Investment/3d.webp"
      alt="Fast Casual Restaurant Investment"
      width={320}
      height={600}
      className="h-full object-contain opacity-80"
      priority
    />
  </div>

  <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
    {/* Left Content */}
    <div className="bg-white rounded-3xl p-10 shadow-xl border border-gray-100 max-w-xl mx-auto md:mx-0 transition-all duration-300 hover:shadow-2xl">
      <h2 className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-[#a83232] via-[#7D0C0C] to-[#a83232] text-transparent bg-clip-text mb-6 leading-tight">
        Ongoing Investment
      </h2>
      <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
        Our ongoing investment model is designed to support your success from day one.
        Enjoy access to industry-leading tools, powerful marketing strategies, and dedicated support from our expert team.
      </p>

      <div className="flex items-center gap-4">
        <span className="inline-block w-2 h-2 bg-[#7D0C0C] rounded-full animate-ping"></span>
        <button
          onClick={goToForm}
          className="bg-[#7D0C0C]  cursor-pointer text-white px-6 py-3 rounded-full shadow-md font-semibold transition-transform duration-300 hover:bg-[#a51111] hover:scale-105"
        >
          Join Tabla Franchise
        </button>
      </div>
    </div>

    {/* Right Cards */}
    <div className="grid sm:grid-cols-2 gap-6">
      {cards.map((card, i) => (
        <div
          key={i}
          className="p-6 rounded-2xl bg-gradient-to-br from-[#fff9f8] to-[#fff3f1] border border-[#f4e3dd] shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-[1.02]"
        >
          <div className="text-[#7D0C0C] text-3xl mb-3">{card.icon}</div>
          <h4 className="text-lg font-bold text-gray-900 mb-1">{card.title}</h4>
          <p className="text-sm text-[#a75b4e] mb-1 font-semibold">{card.subtitle}</p>
          <p className="text-sm text-gray-600">{card.desc}</p>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Investment Inclusions */}
      <section className="bg-[#0f121a] py-20 px-4  sm:px-8 md:px-16 space-y-14">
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
      <section className="relative bg-black text-white md:min-h-[450px] md:pt-30 py-12 overflow-hidden px-4 sm:px-8 md:px-16 max-w-3xl mx-auto text-center max-w-full px-2 ">
        <div className="absolute inset-0">
          <Image
            src="/Investment/finedine.webp"
            alt="Franchise investment opportunity "
            fill
            className="object-cover opacity-30"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-[#892430]/80 mix-blend-multiply" />
        </div>

        <div className="relative z-10 ">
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
