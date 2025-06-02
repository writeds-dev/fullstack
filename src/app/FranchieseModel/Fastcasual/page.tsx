'use client';

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Mail } from "lucide-react";
import Link from "next/link";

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
    question: " Is Tabla dine-in, takeout, or delivery?",
    answer:
      "All three! You can dine in at our modern, casual space, order takeout, or get Tabla delivered to your home or office through our delivery partners.",
  },
  {
    question: " Can I order online?",
    answer:
      "Yes! You can order directly from our website for pickup or delivery. We also partner with popular food delivery apps for added convenience.",
  },
  {
    question: " Do you offer catering or group orders?",
    answer:
      "Yes, Tabla offers catering trays and customizable group meal packages for offices, events, and parties. Contact us directly to discuss your needs.",
  },
];

interface Feature {
  title: string;
  description: string;
  icon: string;
}

const features: Feature[] = [
  {
    title: "Fresh & Flavorful",
    description: "Chef-driven menu with a modern twist on traditional recipes.",
    icon: "/shared/fresh.webp",
  },
  {
    title: "Diverse Influences",
    description: "A menu that celebrates flavors from across India and beyond.",
    icon: "/shared/diverse.webp",
  },
  {
    title: "Live Cooking Experience",
    description: "Guests enjoy watching their meals prepared in a vibrant, open kitchen.",
    icon: "/FastCasual/live.webp",
  },
  {
    title: "Efficient Model",
    description:
      "Streamlined operations with lower startup costs and high profitability potential.",
    icon: "/shared/model.webp",
  },
];

const images = [
  "/FastCasual/01.webp",
  "/FastCasual/02.webp",
  "/FastCasual/03.webp",
  "/FastCasual/04.webp",
  "/FastCasual/05.webp",
  "/FastCasual/06.webp",
  "/FastCasual/07.webp",
  "/FastCasual/08.webp",
];

export default function TablaFranchisePage() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const goToForm = () => {
    router.push("/contactUs");
  };

  return (
    <main className="min-h-screen bg-gray-200 text-gray-900 font-sans">
      {/* Hero Section */}
      <div
        className="relative min-h-screen bg-cover bg-center flex flex-col items-center justify-center px-6 py-24"
        style={{ backgroundImage: "url('/FastCasual/10.webp')" }}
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
            Modern Indian Fine Dining Franchise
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
      <section
        className="bg-black px-6 md:px-20 py-24"
        aria-labelledby="why-choose-tabla"
      >
        <h2
          id="why-choose-tabla"
          className="relative text-4xl sm:text-5xl md:text-6xl font-extrabold text-white text-center mb-16 tracking-wide max-w-4xl mx-auto drop-shadow-lg"
        >
          Why Choose Tabla Fast Casual?
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-white rounded-full"
          />
        </h2>

        <div className="grid gap-12 max-w-7xl mx-auto sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {features.map((item, idx) => (
            <article
              key={idx}
              tabIndex={0}
              aria-label={item.title}
              className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-3xl shadow-lg cursor-pointer focus:outline-none focus:ring-4 focus:ring-red-600 focus:ring-offset-2 transition-transform duration-300 hover:scale-[1.05] hover:shadow-2xl flex flex-col p-10"
            >
              <div className="flex justify-center mb-8 text-white text-7xl">
                {typeof item.icon === "string" ? (
                  <img
                    src={item.icon}
                    alt={`${item.title} icon`}
                    className="w-52 h-52 object-contain"
                    aria-hidden="true"
                  />
                ) : (
                  <div>{item.icon}</div>
                )}
              </div>
              <h3 className="text-white text-2xl font-extrabold uppercase tracking-wider mb-5 text-center">
                {item.title}
              </h3>
              <p className="text-gray-300 text-center text-base leading-relaxed flex-grow">
                {item.description}
              </p>
              <button
                onClick={goToForm}
                className="mt-8 mx-auto bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900 text-white px-8 py-3 rounded-full font-semibold shadow-lg transition-colors"
                aria-label={`Learn more about ${item.title}`}
              >
                Learn More
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Fast Casual Section */}
      <section
        aria-labelledby="fast-casual-heading"
        className="px-4 sm:px-6 lg:px-20 py-16 sm:py-20 bg-center bg-no-repeat bg-contain"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white/80 backdrop-blur-md rounded-3xl p-6 sm:p-10 shadow-2xl">
          <aside
            className="lg:sticky top-20 h-fit bg-gradient-to-br from-white to-[#F0FDF9] text-[#134E4A] rounded-3xl p-6 shadow-xl border border-[#D1F0E9] flex flex-col gap-6 w-full max-w-md"
            aria-label="Fast casual dining description"
          >
            <div className="flex items-center gap-6">
              <div
                className="flex items-center justify-center bg-[#2B7B77] text-white p-4 rounded-full shadow-lg text-2xl sm:text-3xl"
                aria-hidden="true"
              >
                🌿
              </div>
              <div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#134E4A]">
                  Fast Casual Dining
                </h2>
                <p className="text-sm sm:text-base text-[#35736E] font-semibold mt-1 uppercase tracking-wider">
                  You Can Expect
                </p>
              </div>
            </div>

            <p className="max-w-xl mx-auto sm:mx-0 text-gray-700 text-base sm:text-lg leading-relaxed font-medium tracking-wide">
              Savor handcrafted meals made fast — a perfect blend of comfort, speed, and quality for your daily rhythm.
            </p>

            <button
              onClick={goToForm}
              type="button"
              aria-label="Discover fast casual dining"
              className="mt-5 w-full max-w-xs mx-auto sm:mx-0 py-3 px-8 rounded-2xl bg-[#7D0C0C] text-white font-semibold text-lg shadow-lg transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-xl active:scale-95 focus:outline-none focus:ring-4 focus:ring-red-700 focus:ring-offset-2"
            >
              Discover Fast Casual
            </button>
          </aside>

          <div
            className="flex flex-col gap-6"
            aria-label="Fast casual dining features"
          >
            {[
              {
                title: "Fast Casual Dining",
                description: "Quick service with a sit-down atmosphere.",
                img: "/shared/FastCasual.webp",
              },
              {
                title: "Focused Menu",
                description: "Simple, high-quality dishes centered on Indian cuisine.",
                img: "/FastCasual/menuu.webp",
              },
              {
                title: "Pre-Order Trays",
                description: "Ideal for offices, parties, and group events.",
                img: "/shared/lunch.webp",
              },
            ].map((item, index) => (
              <article
                key={index}
                className="rounded-3xl overflow-hidden shadow-lg bg-white transition-all hover:shadow-xl"
                tabIndex={0}
                aria-label={item.title}
              >
                <Image
                  src={item.img}
                  alt={item.title}
                  width={600}
                  height={400}
                  className="w-full h-56 sm:h-60 object-cover"
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 600px"
                  placeholder="blur"
                  blurDataURL="/shared/blur-placeholder.webp"
                />
                <div className="p-4 sm:p-6">
                  <h3 className="text-xl font-extrabold text-[#7D0C0C] mb-1 tracking-tight">{item.title}</h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Special Food Section */}
      <section className="bg-[#FAF5F0] py-16 px-6 md:px-20 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 max-w-7xl mx-auto">
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 flex-shrink-0 shadow-lg rounded-full bg-[#8B1919] flex items-center justify-center overflow-visible">
          <div className="absolute inset-0 rounded-full border border-[#F7B538] opacity-40"></div>
          <Image
            src="/Shared/chickenburger.webp"
            alt="Delicious burger"
            fill
            className="object-contain relative z-10"
            sizes="(max-width: 768px) 16rem, 24rem"
            priority
          />
          <div className="absolute top-10 left-[-30px] w-10 h-10 rotate-12">
            <Image src="/shared/pepper.webp" alt="Chili pepper" fill className="object-contain" />
          </div>
          <div className="absolute bottom-12 right-[-30px] w-10 h-10 -rotate-6">
            <Image src="/shared/pepper.webp" alt="Chili pepper" fill className="object-contain" />
          </div>
        </div>

        <div className="max-w-xl text-center md:text-left">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-black mb-8 leading-snug relative max-w-3xl mx-auto text-center sm:text-left">
            Fast Casual, Tabla Style
            <span className="block w-20 h-1 bg-[#7D0C0C] rounded-full mt-3"></span>
          </h2>

          <p className="text-gray-700 mb-12 leading-relaxed max-w-lg mx-auto md:mx-0 text-center md:text-left text-lg tracking-wide">
            We combine the speed of fast food with the flavor of fine Indian cuisine — perfect for your lunch break, family dinner, or a quick bite on the go.
          </p>

          <div className="flex flex-col sm:flex-row gap-12 justify-center md:justify-start mb-10 text-gray-700">
            <div className="flex items-start gap-4 max-w-xs mx-auto md:mx-0">
              <div className="max-w-xs">
                <h4 className="font-extrabold text-gray-900 text-xl tracking-tight mb-2">
                  Easy Pickup & Delivery
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Enjoy our delicious food served promptly by our friendly, attentive staff.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 max-w-xs mx-auto md:mx-0">
              <div>
                <h4 className="font-semibold text-black text-lg">Modern Dine-In Spaces</h4>
                <p className="text-sm mt-1">Served our food in the dine-in spaces</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="bg-[#FAF5F0] py-16 px-6 md:px-20 flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-24 max-w-7xl mx-auto">
        <div className="max-w-xl text-center md:text-left">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-black mb-8 leading-snug relative max-w-3xl mx-auto text-center sm:text-left">
            What’s on the Menu?
            <span className="block w-24 h-1 bg-[#7D0C0C] rounded-full mt-3"></span>
          </h2>

          <p className="text-gray-700 mb-12 leading-relaxed max-w-lg mx-auto md:mx-0 text-center md:text-left text-lg tracking-wide">
            From sizzling Chicken Tikka Kebab to hearty Jeera Rice, Tabla serves Indian classics with a modern twist — fast, fresh, and packed with flavor.
          </p>

          <div className="flex flex-col sm:flex-row gap-12 justify-center md:justify-start mb-10 text-gray-700">
            <div className="flex items-start gap-4 max-w-xs mx-auto md:mx-0">
              <div>
                <h4 className="font-extrabold text-gray-900 text-lg mb-1 tracking-tight">
                  Build Your Own Bowl
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Chicken Tikka
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 max-w-xs mx-auto md:mx-0">
              <div>
                <h4 className="font-extrabold text-gray-900 text-lg mb-1 tracking-tight">
                  Vegan & Gluten-Free Options
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Gajar Halwa
                </p>
              </div>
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
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-full shadow-md transition-transform duration-300 hover:scale-105"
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
        className="max-w-4xl mx-auto p-6 bg-gray-50 rounded-lg mt-16"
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
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M8 21h8M4 11v2a8 8 0 0016 0v-2" />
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
  );
}
