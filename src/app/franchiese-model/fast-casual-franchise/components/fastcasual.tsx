/**
 * Todo:
 * - Remove the use client from this file.
 * - Add meta tags for SEO
 * - Add schema for this page
 */


"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Mail } from "lucide-react";
import Link from "next/link";
import { FaPepperHot, FaGlobeAsia, FaFireAlt, FaCogs } from "react-icons/fa";
import { Utensils, ClipboardList, Box } from "lucide-react";
import {
  ChefHat,
  TrendingUp,
  Award,
  UtensilsCrossed,
} from "lucide-react";
import { CheckCircle } from "lucide-react";
const features = [
  {
    icon: <ChefHat className="w-6 h-6 text-[#7D0C0C]" />,
    title: "Chef-Independent Model",
    desc: "Operations designed for ease and scalability without needing expert chefs.",
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-[#7D0C0C]" />,
    title: "Growth-Focused Support",
    desc: "Ongoing training, marketing, and vendor relationships to maximize ROI.",
  },
  {
    icon: <Award className="w-6 h-6 text-[#7D0C0C]" />,
    title: "Established Since 2008",
    desc: "Strong brand identity built on quality, consistency, and trust.",
  },
  {
    icon: <UtensilsCrossed className="w-6 h-6 text-[#7D0C0C]" />,
    title: "Two Franchise Models",
    desc: "Choose between fast casual and fine dining — both backed by proven systems.",
  },
];
const faqs = [
  {
    question: "What kind of food does Tabla serve? ",
    answer:
      "Tabla offers fast-casual Indian dining with bold, authentic flavors. Our menu includes customizable rice bowls, wraps, tandoori grilled plates, fresh naan, and a variety of vegetarian, vegan, and gluten-free options.",
  },
  {
    question: "Can I customize my order?",
    answer:
      "Absolutely! Our build-your-own menu lets you choose your base (rice, naan, salad), proteins (like paneer, chicken tikka, lamb), toppings, and chutneys to make your perfect Indian meal.",
  },
  {
    question: "Do you offer vegan and gluten-free options?",
    answer:
      "Yes! Many of our items are vegan, vegetarian, and gluten-free. You can easily customize your meal to fit your dietary needs.",
  },
  {
    question: "Is Tabla dine-in, takeout, or delivery?",
    answer:
      "All three! You can dine in at our modern, casual space, order takeout, or get Tabla delivered to your home or office through our delivery partners.",
  },
  {
    question: "Can I order online?",
    answer:
      "Yes! You can order directly from our website for pickup or delivery. We also partner with popular food delivery apps for added convenience.",
  },
  {
    question: "Do you offer catering or group orders?",
    answer:
      "Yes, Tabla offers catering trays and customizable group meal packages for offices, events, and parties. Contact us directly to discuss your needs.",
  },
];
const cards = [
  {
    img: "/FastCasual/fresh.webp",
    title: "Fresh & Flavorful",
    desc: "Chef-driven menu with a modern twist on traditional recipes.",
    icon: <FaPepperHot className="text-[#7D0C0C] w-6 h-6" />,
  },
  {
    img: "/FastCasual/diverse.webp",
    title: "Diverse Influences",
    desc: "A menu that celebrates flavors from across India and beyond.",
    icon: <FaGlobeAsia className="text-[#7D0C0C] w-6 h-6" />,
  },
  {
    img: "/FastCasual/live.webp",
    title: "Live Cooking Experience",
    desc: "Guests enjoy watching their meals prepared in a vibrant, open kitchen.",
    icon: <FaFireAlt className="text-[#7D0C0C] w-6 h-6" />,
  },
  {
    img: "/FastCasual/model.webp",
    title: "Efficient Model",
    desc: "Streamlined operations with lower startup costs and high profitability potential.",
    icon: <FaCogs className="text-[#7D0C0C] w-6 h-6" />,
  },
];


const images = [
  "/FastCasual/fc-1.webp",
  "/FastCasual/fc-2.webp",
  "/FastCasual/fc-3.webp",
  "/FastCasual/fc-4.webp",
  "/FastCasual/fc-5.webp",
  "/FastCasual/fc-6.webp",
  "/FastCasual/fc-7.webp",
  "/FastCasual/fc-8.webp",
];

export default function TablaFranchisePage() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const goToForm = () => {
    router.push("/contactUs");
  };

  return (
    <>
    <main className="min-h-screen bg-gray-200 text-gray-900 font-sans">
      {/* Hero Section */}
      <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Fast Casual Restaurant Franchise | Tabla Franchise",
      alternateName: "Tabla Franchise",
      url: "https://www.tablafranchise.com/franchiese-model/fast-casual-franchise/",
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
      name: "Fast Casual Restaurant Franchise | Tabla Franchise",
      image: "",
      "@id": "https://www.tablafranchise.com/franchiese-model/fast-casual-franchise/#localbusiness",
      url: "https://www.tablafranchise.com/franchiese-model/fast-casual-franchise",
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

      <div
        className="relative min-h-screen bg-cover bg-center flex flex-col items-center justify-center px-6 py-24"
        style={{ backgroundImage: "url('/FastCasual/banner-image.webp')" }}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
        <div className="absolute inset-0 bg-blue-900/30 mix-blend-overlay pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center text-white px-6 md:px-0">
         <h1
  className="text-3xl sm:text-2xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight bg-clip-text text-transparent"
  style={{
    fontFamily: "'Playfair Display', serif",
    background:
      "linear-gradient(90deg, #b88a00 0%, #f0c419 25%, #ffd54f 50%, #b88a00 75%, #f0c419 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    textShadow: "0 2px 6px rgba(184, 138, 0, 0.8)",
  }}
>
  Indian Fast Casual Franchise{" "}
  <span>Own a Trending Food Business in the USA</span>
</h1>


          <p className="mt-6 text-lg leading-relaxed max-w-lg mx-auto text-gray-200">
            Provide an informal setting for lovers of Indian and Asian cuisine in your
            community. For entrepreneurs, Tabla is providing a fast-casual franchise
            opportunity to serve them authentic, flavorful, and fresh Indian food.
          </p>

          <button
            onClick={goToForm}
            className="mt-8 bg-[#7D0C0C] px-8 py-3 rounded-full flex items-center justify-center gap-2 cursor-pointer font-semibold hover:bg-[#5a0808] transition mx-auto"
            type="button"
            aria-label="Contact Us"
          >
            <Mail className="w-5 h-5" aria-hidden="true" />
            Contact Us
          </button>

          <div className="mt-20 justify-center space-x-[-50px] hidden md:flex">
            {images.map((src, idx) => {
              const rotationDegrees = [-10, -5, 5, 0, 5, -5, 10, -7];
              return (
                <div
                  key={idx}
                  className="w-44 h-56 overflow-hidden rounded-lg shadow-lg border-4 border-white bg-white transition-transform duration-300 ease-in-out relative hover:rotate-0 hover:-translate-y-5 hover:scale-110 hover:z-50"
                  style={{
                    transform: `rotate(${rotationDegrees[idx]}deg)`,
                    zIndex: images.length - idx,
                  }}
                >
                  <Image
                    src={src}
                    alt={`property image ${idx + 1}`}
                    fill
                    className="object-cover transition-transform duration-300 ease-in-out"
                    sizes="176px"
                    priority={idx < 2}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Why Choose Tabla Section */}
     <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-center">
  {/* Section Heading */}
  <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-black mb-16 tracking-tight drop-shadow-lg">
    Why Choose <span className="text-[#7D0C0C]">Tabla</span> Fast Casual?
  </h2>

  {/* Info Rows */}
     <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {cards.map(({ img, title, desc, icon }, i) => (
        <div
          key={i}
          className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden flex flex-col md:flex-row items-stretch group"
        >
          {/* Image Section */}
         <div className="relative w-full md:w-1/2 h-64 md:h-auto">
  <Image
    src={img}
    alt={title}
    className="object-cover w-full h-full"
    width={500} 
    height={500} 
  />
</div>


          {/* Text Section */}
          <div className="flex flex-col justify-center px-6 py-8 md:py-10 md:px-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-100 p-3 rounded-full shadow-md">
                {icon}
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#7D0C0C] tracking-tight leading-snug group-hover:text-[#600808] transition-colors duration-300">
                {title}
              </h3>
            </div>
            <div className="w-14 h-[3px] bg-yellow-500 rounded-full mb-1"></div>
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
              {desc}
            </p>
          </div>
        </div>
      ))}
    </div>

  {/* Closing Value Proposition */}
  <div className="mt-20 relative bg-white border border-gray-200 shadow-2xl rounded-3xl px-8 py-14 sm:px-12 sm:py-16 max-w-5xl mx-auto text-center overflow-hidden">
  {/* Decorative Badge */}
  <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-[#7D0C0C] text-white w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-lg ring-4 ring-white z-10">
    🍛
  </div>

  {/* Title */}
  <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#7D0C0C] mb-6 tracking-tight">
    Why Fast Casual Indian Cuisine is the Future
  </h3>

  {/* Gradient Divider */}
  <div className="h-1 w-24 mx-auto bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 rounded-full mb-6"></div>

  {/* Paragraphs */}
  <div className="relative max-w-3xl mx-auto bg-yellow-50 border-l-4 border-yellow-400 shadow-lg p-6 sm:p-8 rounded-2xl space-y-5">
  {/* Optional Icon or Label */}
  <div className="flex items-center gap-3 mb-4">
    <div className="w-10 h-10 flex items-center justify-center bg-yellow-400/80 text-white font-bold rounded-full shadow-md">
      📌
    </div>
    <h4 className="text-lg font-semibold text-yellow-800">Franchise Insight</h4>
  </div>

  {/* Content Paragraphs */}
  <div className="text-gray-800 text-base sm:text-lg leading-relaxed space-y-5">
    <p>
      Indian cuisine is rapidly growing in popularity across the USA, offering a vibrant and flavorful dining experience that appeals to diverse customers. A fast casual franchise provides the perfect balance of quality, convenience, and affordability — making it an ideal business model for entrepreneurs seeking to tap into this expanding market.
    </p>
   <p>
  Tabla&apos;s franchise model delivers authentic Indian fusion cuisine through streamlined operations — perfect for passionate owners even without prior culinary expertise. Whether you&apos;re new to foodservice or a seasoned operator, Tabla offers the support and brand strength to help you succeed.
</p>

  </div>
</div>
</div>
</section>


      {/* Fast Casual Section */}

      <section
  className="relative py-24 px-6 sm:px-10 lg:px-24 bg-[#F9FAF9] bg-no-repeat bg-center bg-cover"
  style={{ backgroundImage: "url('/FineDine/leafe.webp')" }}
>
  <div className="max-w-7xl mx-auto space-y-20">

    {/* Section Header */}
    <div className="text-center max-w-2xl mx-auto">
   <div className="max-w-xl mx-auto text-center px-6 py-12 bg-white/70 backdrop-blur-lg rounded-3xl shadow-xl border border-gray-200 space-y-6">
  {/* Icon Badge */}
  <div className="w-16 h-16 mx-auto bg-[#2B7B77] text-white flex items-center justify-center text-3xl rounded-full shadow-lg ring-4 ring-white/50">
    🌿
  </div>

  {/* Heading */}
  <h2 className="text-4xl sm:text-5xl font-extrabold text-[#134E4A] leading-tight tracking-tight">
    Fast Casual Dining
  </h2>

  {/* Subheading */}
  <p className="text-[#35736E] text-sm sm:text-base font-semibold uppercase tracking-widest">
    What to Expect
  </p>

  {/* Description */}
  <p className="text-gray-800 text-base sm:text-lg leading-relaxed font-medium">
    Enjoy handcrafted meals delivered fast — with all the richness of culture and comfort you crave.
  </p>

  {/* CTA Button */}
  <button
    onClick={goToForm}
    type="button"
    className="mt-4 inline-flex cursor-pointer items-center justify-center gap-2 px-8 py-3 bg-[#7D0C0C] text-white text-sm sm:text-base font-semibold rounded-full shadow-md hover:bg-[#950F0F] hover:scale-105 transition-all duration-300"
  >
    <span>Explore More</span>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className="w-5 h-5"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  </button>
</div>
</div>

    {/* Feature Cards */}
    <div className="grid gap-14 sm:grid-cols-2 lg:grid-cols-3">
      {[
        {
          title: "Fast Casual Dining",
          description: "Quick service with a relaxed sit-down atmosphere.",
          icon: <Utensils className="w-6 h-6 text-[#7D0C0C]" />,
          img: "/shared/FastCasual.webp",
        },
        {
          title: "Focused Menu",
          description: "Simple, high-quality dishes centered on Indian cuisine.",
          icon: <ClipboardList className="w-6 h-6 text-[#7D0C0C]" />,
          img: "/FastCasual/menuu.webp",
        },
        {
          title: "Pre-Order Trays",
          description: "Perfect for offices, parties, and group events.",
         icon: <Box className="w-6 h-6 text-[#7D0C0C]" />,
          img: "/shared/lunch.webp",
        },
      ].map(({ title, description, icon, img }, i) => (
        <div
          key={i}
          className="rounded-3xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transition-shadow duration-300"
        >
          <div className="relative h-56 w-full">
            <Image
              src={img}
              alt={title}
              layout="fill"
              objectFit="cover"
              className="rounded-t-3xl"
            />
          </div>
          <div className="p-6 space-y-4">
           <div className="flex items-center gap-4 p-3 bg-white rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-all duration-300">
  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#FFF3F3] border border-[#7D0C0C]/20 shadow-inner">
    <span className="text-[#7D0C0C] text-2xl">{icon}</span>
  </div>
  <h4 className="text-lg sm:text-xl font-semibold text-gray-800 tracking-tight">
    {title}
  </h4>
</div>

           <p className="text-base sm:text-lg leading-relaxed text-gray-800 bg-white/60 backdrop-blur-md border-l-4 border-[#7D0C0C] pl-5 pr-4 py-3 rounded-md shadow-sm">
  {description}
</p>

          </div>
        </div>
      ))}
    </div>
  </div>
</section>

{/* {new section} */}

<section className="bg-gradient-to-br from-[#FFF8F3] via-[#FAF5F0] to-[#FFFFFF] py-24 px-6 sm:px-10 md:px-20">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
    
    {/* Left Content */}
    <div className="md:col-span-7 space-y-8 text-center md:text-left">
      <div className="inline-flex items-center gap-3 bg-[#7D0C0C]/10 text-[#7D0C0C] px-4 py-2 rounded-full font-semibold text-sm w-fit mx-auto md:mx-0">
        🔥 Fast Casual Franchise Opportunity
      </div>

      <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight text-[#7D0C0C]">
        Franchise Opportunities You <span className="text-yellow-500">Can’t Miss</span>
      </h2>

     <p className="text-gray-700 text-lg leading-relaxed">
  Tabla&apos;s fast casual franchise model is second to none — proven to generate{" "}
  <span className="font-semibold text-[#7D0C0C]">1.8x more sales</span> on average than non-franchise competitors. With nationwide availability, chef-independent operations, and turnkey support, it&apos;s the perfect entry into the booming Indian food market.
</p>


      {/* Bullet Highlights */}
    <div className="bg-white border border-gray-200 shadow-lg rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto">
      <ul className="space-y-5 text-left text-base text-gray-800">
        {[
          "Available in most locations across the USA",
          "Comprehensive training & marketing support",
          "No need for a professional chef",
          "Highly scalable, turnkey model",
        ].map((point, i) => (
          <li key={i} className="flex items-start gap-4">
            <CheckCircle className="text-yellow-500 w-5 h-5 mt-1 shrink-0" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
    </div>

    {/* Right Content */}
    <div className="md:col-span-5 relative">
      <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-[#fce0a2]">
        <Image
          src="/FineDine/Crousel/01.webp"
          alt="Indian fast casual franchise USA"
          fill
          className="object-cover"
        />
      </div>
    </div>
  </div>

  {/* Why Tabla Section */}
   <div className="mt-24 max-w-6xl mx-auto text-center space-y-10 px-6">
      <h3 className="text-4xl font-extrabold text-[#7D0C0C]">
        Why Tabla Leads the Fast Casual Revolution
      </h3>
      <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto">
        With a rich legacy since 2008, Tabla delivers{" "}
        <span className="text-[#7D0C0C] font-medium">authentic Indian fusion cuisine</span>{" "}
        through two successful models — fast casual & fine dining. From vendor support
        to customer experience, every detail is built to help franchisees succeed.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8 text-left">
        {features.map(({ icon, title, desc }, i) => (
          <div
            key={i}
            className="group flex gap-5 items-start bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition duration-300"
          >
            <div className="w-14 h-14 flex items-center justify-center bg-yellow-100 rounded-full shadow-md">
              {icon}
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-[#7D0C0C] transition">
                {title}
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
</section>



{/* {menu section} */}

      <section className="bg-gradient-to-br from-[#FFF8F3] via-[#FAF5F0] to-[#FFF] py-20 px-6 md:px-20">
  <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-16 md:gap-24">
    
    {/* Left Text Block */}
    <div className="text-center md:text-left max-w-2xl">
      <h2 className="text-4xl sm:text-5xl font-extrabold text-[#7D0C0C] leading-tight mb-6">
        What’s on the Menu?
      </h2>
      <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full mx-auto md:mx-0 mb-8"></div>

      <p className="text-gray-700 text-lg sm:text-xl leading-relaxed mb-10">
        From sizzling Chicken Tikka Kebab to hearty Jeera Rice, Tabla serves Indian classics with a modern twist — fast, fresh, and packed with flavor.
      </p>

      {/* Feature Cards */}
      <div className="grid sm:grid-cols-2 gap-8 text-left">
        {[
          {
            title: "Build Your Own Bowl",
            desc: "Chicken Tikka and other fresh ingredients to customize your perfect meal.",
            icon: "🍲",
          },
          {
            title: "Vegan & Gluten-Free Options",
            desc: "Delight in wholesome dishes like Gajar Halwa, catering to all dietary needs.",
            icon: "🌱",
          },
        ].map(({ title, desc, icon }, i) => (
          <div key={i} className="flex items-start gap-4">
            <div className="text-2xl bg-yellow-100 text-[#7D0C0C] w-12 h-12 flex items-center justify-center rounded-full shadow-md">
              {icon}
            </div>
            <div>
              <h4 className="text-lg font-bold text-gray-900 mb-1">{title}</h4>
              <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Right Image Visual */}
    <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex-shrink-0 rounded-full bg-[#7A1717] shadow-2xl flex items-center justify-center overflow-visible">
      <div className="absolute inset-0 border-4 border-yellow-300 opacity-40 rounded-full"></div>

      <Image
        src="/FastCasual/okok.webp"
        alt="Modern Indian restaurant franchise"
        fill
        className="object-contain z-10"
        priority
        sizes="(max-width: 768px) 18rem, 24rem"
      />

      {/* Floating Decoratives */}
      <div className="absolute top-4 left-[-20px] w-10 h-10 rotate-12">
        <Image src="/shared/pepper.webp" alt="Quick service Indian food franchise" fill className="object-contain" />
      </div>
      <div className="absolute top-12 right-[-15px] w-8 h-8 rotate-6">
        <Image src="/shared/2pizza.webp" alt="Quick service Indian food franchise" fill className="object-contain" />
      </div>
      <div className="absolute bottom-6 right-[-20px] w-10 h-10 rotate-12">
        <Image src="/shared/pepper.webp" alt="Quick service Indian food franchise" fill className="object-contain" />
      </div>
    </div>
  </div>
</section>


{/* new section for the fast casual  */}
<section className="bg-gradient-to-br from-[#FFF8F0] to-[#FDFDFD] py-24 px-6 sm:px-12 lg:px-24">
  <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
    {/* LEFT CONTENT */}
    <div>
      <div className="mb-8">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-[#7D0C0C] leading-tight">
          Premium Franchise. Accessible Investment.
        </h2>
        <p className="text-lg text-gray-700 mt-4 leading-relaxed">
          Tabla&apos;s fast casual franchise model is built for success — with competitive startup costs, operational simplicity, and powerful brand recognition.
        </p>
      </div>

      {/* VALUE BOXES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
        <div className="bg-white rounded-2xl border border-yellow-200 p-5 shadow-md">
          <h4 className="text-xl font-bold text-[#7D0C0C] mb-2">Investment Range</h4>
          <p className="text-gray-800 text-base leading-snug">
            <strong>$185K - $400K</strong><br /> Turnkey setup with premium value.
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-yellow-200 p-5 shadow-md">
          <h4 className="text-xl font-bold text-[#7D0C0C] mb-2">Franchise Fee</h4>
          <p className="text-gray-800 text-base leading-snug">
            <strong>$36K</strong> +<br /> 2% Brand Fund & 6% Royalty
          </p>
        </div>
      </div>

      {/* ADDITIONAL INFO */}
      <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
        You’ll receive full operational training, marketing tools, vendor support, and a chef-independent system — designed for entrepreneurs, not just chefs.
      </p>
    </div>

    {/* RIGHT: CALL TO ACTION */}
    <div className="bg-white border border-gray-100 shadow-xl rounded-3xl p-10 space-y-6">
      <h3 className="text-2xl font-bold text-[#7D0C0C]">
        Join the Fastest Growing Indian Franchise in the USA
      </h3>
      <p className="text-gray-700 leading-relaxed">
        With multiple thriving locations, two franchise models, and a legacy of quality since 2008 — Tabla is the partner you’ve been looking for.
      </p>
      <ul className="space-y-4 text-gray-800 text-base list-inside list-disc">
        <li>No chef required</li>
        <li>Available across the USA</li>
        <li>Full training & marketing support</li>
        <li>Proven, scalable concept</li>
      </ul>
      <button
        onClick={goToForm}
        className="w-full bg-[#7D0C0C] cursor-pointer hover:bg-[#950F0F] text-white font-semibold py-3 px-6 rounded-full shadow-md transition duration-300"
      >
        Start Your Franchise Journey
      </button>
    </div>
  </div>
</section>

      {/* Franchise Video Call to Action Section */}
      <section
        className="relative bg-cover mb-2 bg-center bg-no-repeat py-24 px-6 sm:px-10 md:px-16 xl:px-24"
        style={{ backgroundImage: "url('/FineDine/bar.webp')" }}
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
              Bring the joy of Fast Casual to your area and create a legacy of unforgettable experiences.
            </p>
            <Link href="/contactUs" legacyBehavior>
              <a
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-full shadow-md transition-transform duration-300 hover:scale-105"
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
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/V3cKLFpBamI?si=ff-XDlYfZuHOGbzF"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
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

      {/* FAQ Section */}
      <section
        className="max-w-4xl mx-auto p-5 bg-gray-50 rounded-lg mt-16"
        aria-label="Frequently Asked Questions"
      >
        <p className="text-orange-500 text-sm font-semibold flex items-center mb-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M8 21h8M4 11v2a8 8 0 0016 0v-2"
            />
          </svg>
          ENJOY OUR DISHES
        </p>
        <h2 className="text-3xl font-bold mb-8">We Serve And Deliver Delectable Food.</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-300 rounded-lg">
              <button
                type="button"
                className="w-full p-4 text-left flex justify-between items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#7D0C0C]"
                aria-expanded={activeIndex === index}
                aria-controls={`faq-answer-${index}`}
                id={`faq-question-${index}`}
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              >
                <span className="text-md font-medium">{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="text-orange-400 text-xl font-bold select-none"
                >
                  {activeIndex === index ? "−" : "+"}
                </span>
              </button>
              {activeIndex === index && (
                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  className="px-4 pb-4 text-gray-700"
                >
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
    </>
  );
}
