"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Mail } from "lucide-react";
import Link from "next/link";
import Head from "next/head";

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
      <Head>
        {/* Meta Tags */}
        <meta
          name="description"
          content="Invest in a fast casual concept with Tabla Franchise. Low risk, high reward—perfect for modern food entrepreneurs!"
        />
        <meta
          name="keywords"
          content="fast casual restaurant franchise, fast casual franchises, best fast casual franchises, fast casual franchise opportunities, fast casual asian franchise"
        />
        <meta
          name="title"
          content="Fast Casual Restaurant Franchise | Tabla Franchise"
        />

        {/* Canonical Link */}
        <link
          rel="canonical"
          href="https://www.tablafranchise.com/franchiese-model/fast-casual-franchise"
        />

        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Fast Casual Restaurant Franchise | Tabla Franchise",
              "alternateName": "Tabla Franchise",
              "url": "https://www.tablafranchise.com/franchiese-model/fast-casual-franchise/",
              "logo": "https://www.tablafranchise.com/shared/logo-new.svg",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+1 (689) 698-9212",
                "contactType": "customer service",
                "areaServed": "US",
              },
              "sameAs": [
                "https://www.facebook.com/Tablacuisine",
                "https://x.com/tablacuisine",
                "https://www.instagram.com/tablacuisine/",
                "https://www.youtube.com/@Tablacuisine",
              ],
            }),
          }}
        />

        {/* Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Fast Casual Restaurant Franchise | Tabla Franchise",
              "image": "",
              "@id": "https://www.tablafranchise.com/franchiese-model/fast-casual-franchise/#localbusiness",
              "url": "https://www.tablafranchise.com/franchiese-model/fast-casual-franchise",
              "telephone": "+1 (689) 698-9212",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "5829 Grand National Drive",
                "addressLocality": "Orlando",
                "addressRegion": "FL",
                "postalCode": "32819",
                "addressCountry": "US",
              },
              "sameAs": [
                "https://www.facebook.com/Tablacuisine",
                "https://www.instagram.com/tablacuisine/#",
                "https://www.youtube.com/@Tablacuisine",
                "https://x.com/tablacuisine",
              ],
            }),
          }}
        />
      </Head>
  
    <main className="min-h-screen bg-gray-200 text-gray-900 font-sans">
      {/* Hero Section */}
      <div
        className="relative min-h-screen bg-cover bg-center flex flex-col items-center justify-center px-6 py-24"
        style={{ backgroundImage: "url('/FastCasual/banner-image.webp')" }}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
        <div className="absolute inset-0 bg-blue-900/30 mix-blend-overlay pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center text-white px-6 md:px-0">
          <h1
            className="text-5xl font-extrabold leading-tight bg-clip-text text-transparent"
            style={{
              fontFamily: "'Playfair Display', serif",
              background:
                "linear-gradient(90deg, #b88a00 0%, #f0c419 25%, #ffd54f 50%, #b88a00 75%, #f0c419 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "0 2px 6px rgba(184, 138, 0, 0.8)",
            }}
          >
            Modern Indian Fast Casual Franchise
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
        <h2 className="text-5xl md:text-6xl font-extrabold text-center text-black mb-12 tracking-tight drop-shadow-lg">
          Why Choose <span className="text-[#7D0C0C]">Tabla</span> Fast Casual?
        </h2>

        {/* First row */}
        <div className="flex flex-col md:flex-row items-center gap-8 mb-16 max-w-5xl mx-auto">
          <Image
            src="/FastCasual/fresh.webp"
            alt="fast casual 01"
            width={240}
            height={320}
            className="rounded-xl object-cover"
            priority
          />
          <article className="bg-white shadow-md rounded-lg p-6 max-w-md mx-auto">
            <div className="text-left">
              <h3 className="text-3xl font-extrabold mb-4 text-gray-900 tracking-tight">
                Fresh & Flavorful
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Chef-driven menu with a modern twist on traditional recipes.
              </p>
            </div>
          </article>
        </div>

        {/* Second row */}
        <div className="flex flex-col md:flex-row items-center gap-8 mb-16 max-w-5xl mx-auto md:flex-row-reverse">
          <Image
            src="/FastCasual/diverse.webp"
            alt="fast casual 02"
            width={240}
            height={320}
            className="rounded-xl object-cover"
            priority
          />
          <article className="bg-white shadow-md rounded-lg p-6 max-w-md mx-auto">
            <div className="text-left">
              <h3 className="text-3xl font-extrabold mb-4 text-gray-900 tracking-tight">
                Diverse Influences
              </h3>
              <p className="text-gray-700 leading-relaxed">
                A menu that celebrates flavors from across India and beyond.
              </p>
            </div>
          </article>
        </div>

        {/* Third row */}
        <div className="flex flex-col md:flex-row items-center gap-8 mb-16 max-w-5xl mx-auto">
          <Image
            src="/FastCasual/live.webp"
            alt="fast casual 03"
            width={240}
            height={320}
            className="rounded-xl object-cover"
            priority
          />
          <article className="bg-white shadow-md rounded-lg p-6 max-w-md mx-auto">
            <div className="text-left">
              <h3 className="text-3xl font-extrabold mb-4 text-gray-900 tracking-tight">
                Live Cooking Experience
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Guests enjoy watching their meals prepared in a vibrant, open kitchen.
              </p>
            </div>
          </article>
        </div>

        {/* Fourth row */}
        <div className="flex flex-col md:flex-row items-center gap-8 mb-16 max-w-5xl mx-auto md:flex-row-reverse">
          <Image
            src="/FastCasual/model.webp"
            alt="fast casual 04"
            width={240}
            height={320}
            className="rounded-xl object-cover"
            priority
          />
          <article className="bg-white shadow-md rounded-lg p-6 max-w-md mx-auto">
            <div className="text-left">
              <h3 className="text-3xl font-extrabold mb-4 text-gray-900 tracking-tight">
                Efficient Model
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Streamlined operations with lower startup costs and high profitability potential.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Fast Casual Section */}
      <section
        aria-labelledby="fast-casual-heading"
        className="px-6 sm:px-12 lg:px-24 py-20 bg-[#F9FAF9] bg-cover bg-center relative"
        style={{ backgroundImage: "url('/FineDine/leafe.webp')" }}
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-16">
          {/* Intro block */}
          <header className="text-center max-w-3xl mx-auto relative z-10">
            <div className="inline-flex items-center justify-center bg-[#2B7B77] text-white p-5 rounded-full shadow-lg text-4xl mb-6">
              🌿
            </div>
            <h2
              id="fast-casual-heading"
              className="text-4xl font-extrabold text-[#134E4A] mb-3"
            >
              Fast Casual Dining
            </h2>
            <p className="text-[#35736E] font-semibold uppercase tracking-wide mb-4">
              What to Expect
            </p>
            <p className="text-gray-700 text-lg leading-relaxed font-medium max-w-xl mx-auto">
              Savor handcrafted meals made fast — blending comfort, speed, and quality perfectly for your daily rhythm.
            </p>
            <button
              onClick={goToForm}
              type="button"
              aria-label="Discover fast casual dining"
              className="mt-8 inline-block px-10 py-3 bg-[#7D0C0C] text-white font-semibold rounded-3xl shadow-lg hover:bg-[#950F0F] transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-red-700 focus:ring-offset-2"
            >
              Discover Fast Casual
            </button>
          </header>

          {/* Features list with alternating layout */}
          <div className="flex flex-col gap-16 max-w-5xl mx-auto">
            {[
              {
                title: "Fast Casual Dining",
                description: "Quick service with a relaxed sit-down atmosphere.",
                img: "/shared/FastCasual.webp",
              },
              {
                title: "Focused Menu",
                description: "Simple, high-quality dishes centered on Indian cuisine.",
                img: "/FastCasual/menuu.webp",
              },
              {
                title: "Pre-Order Trays",
                description: "Perfect for offices, parties, and group events.",
                img: "/shared/lunch.webp",
              },
            ].map((item, index) => (
              <div
                key={index}
                className={`flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
                tabIndex={0}
                aria-label={item.title}
              >
                <div className="flex-shrink-0 w-full lg:w-1/2 rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src={item.img}
                    alt={item.title}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover"
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 600px"
                    placeholder="blur"
                    blurDataURL="/shared/blur-placeholder.webp"
                  />
                </div>
                <div className="lg:w-1/2">
                  <h3 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#7D0C0C] to-[#F0A500] mb-3 transform transition-transform duration-300 hover:scale-105 hover:tracking-wider">
                    {item.title}
                  </h3>

                  <p className="text-lg text-gray-700 leading-relaxed font-medium bg-gradient-to-r from-[#F1F5F8] to-[#E5E7EB] p-4 rounded-lg shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FAF5F0] py-16 px-6 md:px-20 flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-24 max-w-full mx-auto">
        <div className="max-w-full text-center md:text-left">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#7D0C0C] mb-8 leading-tight max-w-3xl mx-auto sm:mx-0">
            What’s on the Menu?
            <span className="block w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full mt-4"></span>
          </h2>

          <p className="text-gray-700 mb-12 leading-relaxed max-w-lg mx-auto sm:mx-0 text-lg tracking-wide">
            From sizzling Chicken Tikka Kebab to hearty Jeera Rice, Tabla serves Indian classics with a modern twist — fast, fresh, and packed with flavor.
          </p>

          <div className="flex flex-col sm:flex-row gap-12 justify-center md:justify-start text-gray-700">
            <div className="max-w-xs mx-auto sm:mx-0">
              <h4 className="font-extrabold text-gray-900 text-lg mb-2 tracking-tight">
                Build Your Own Bowl
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                Chicken Tikka and other fresh ingredients to customize your perfect meal.
              </p>
            </div>

            <div className="max-w-xs mx-auto sm:mx-0">
              <h4 className="font-extrabold text-gray-900 text-lg mb-2 tracking-tight">
                Vegan & Gluten-Free Options
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                Delight in wholesome dishes like Gajar Halwa, catering to all dietary needs.
              </p>
            </div>
          </div>
        </div>

        <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 flex-shrink-0 shadow-lg rounded-full bg-[#7A1717] flex items-center justify-center overflow-visible">
          <div className="absolute inset-0 rounded-full border border-[#F7B538] opacity-40"></div>
          <Image
            src="/FastCasual/okok.webp"
            alt="Delicious pizza"
            fill
            className="object-contain relative z-10"
            sizes="(max-width: 768px) 16rem, 24rem"
            priority
          />
          <div className="absolute top-6 left-[-25px] w-10 h-10 rotate-12">
            <Image src="/shared/pepper.webp" alt="Chili pepper" fill className="object-contain" />
          </div>
          <div className="absolute top-10 right-[-15px] w-8 h-8 rotate-6">
            <Image src="/shared/2pizza.webp" alt="Pepperoni" fill className="object-contain" />
          </div>
          <div className="absolute bottom-8 right-[-20px] w-10 h-10 rotate-12">
            <Image src="/shared/pepper.webp" alt="Spices" fill className="object-contain" />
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
