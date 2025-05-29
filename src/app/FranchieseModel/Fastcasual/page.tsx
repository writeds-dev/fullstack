"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Mail } from "lucide-react";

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
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const goToForm = () => {
    router.push("/contactUs");
  };

  return (
    <main className="min-h-screen bg-gray-200 text-gray-900 font-sans">
      {/* Hero Section */}
      <div
        className="relative min-h-screen bg-cover bg-center flex flex-col items-center justify-center px-6 py-24"
        style={{
          backgroundImage: "url('/FastCasual/10.webp')",
        }}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
        <div className="absolute inset-0 bg-blue-900/30 mix-blend-overlay pointer-events-none"></div>

        {/* Content container */}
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
            <Mail className="w-5 h-5" />
            Contact Us
          </button>

          {/* Images */}
          <div className="mt-20 justify-center space-x-[-50px] hidden md:flex">
            {images.map((src, idx) => {
              const rotationDegrees = [-10, -5, 5, 0, 5, -5, 10];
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
                    alt={`property-${idx}`}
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
      <section className="bg-[#0d2727] w-full h-screen px-6 md:px-14 py-10 text-[#eaeaea] font-[Georgia] overflow-hidden">
        <h2
          id="why-choose-tabla"
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-white text-center tracking-wide mb-6"
        >
          Why Choose Tabla Fast Casual?
        </h2>
        <div className="w-32 h-1 bg-red-400 mx-auto mb-8 rounded"></div>

        <div className="flex flex-col md:flex-row justify-between gap-8 flex-1 px-4 md:px-16 w-full">
          <div className="flex flex-col items-center text-center flex-1 mx-auto md:max-w-none h-full justify-center">
            <div className="relative w-full max-w-[400px] h-auto rounded-[20px] mb-6 overflow-hidden">
              <Image
                src="/shared/tablafact.webp"
                alt="Chef preparing food"
                width={400}
                height={300}
                className="object-cover rounded-[20px]"
                priority
              />
            </div>
            <h2 className="text-2xl sm:text-3xl font-normal mb-5 relative inline-block px-4 py-2 rounded-lg bg-gradient-to-r from-[#7D0C0C] via-[#B63131] to-[#7D0C0C] text-white shadow-lg">
              Efficient Model
            </h2>
            <p className="max-w-[380px] leading-relaxed px-4 sm:px-0 mx-auto text-gray-400">
              Streamlined operations with lower startup costs and high profitability potential.
            </p>
          </div>

          <div className="relative flex-1 flex justify-center items-center rounded-[20px] overflow-hidden mx-auto md:mx-0 h-full max-w-[700px]">
            <div className="mt-30 relative w-full h-auto">
              <Image
                src="/FastCasual/leaf.webp"
                alt="Leaf decoration"
                width={700}
                height={400}
                priority
                className="object-contain"
              />
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white px-4">
              <span className="block font-[Brush_Script_MT,cursive] text-2xl font-semibold">Tabla</span>
              <h1 className="text-[32px] sm:text-[54px] font-extrabold text-yellow-400 leading-tight mt-1">
                Live <br /> Cooking
              </h1>
              <p className="font-[Brush_Script_MT,cursive] text-yellow-400 text-lg sm:text-xl mt-1">Experience</p>
            </div>
          </div>

          <div className="flex flex-col items-center text-center flex-1 mx-auto h-full justify-center">
            <div className="relative w-full max-w-[400px] h-auto rounded-[20px] mb-6 overflow-hidden">
              <Image
                src="/shared/tbc.webp"
                alt="Chef preparing food"
                width={400}
                height={300}
                className="object-cover rounded-[20px]"
                priority
              />
            </div>
            <h2 className="text-2xl sm:text-3xl font-normal mb-5 relative inline-block px-4 py-2 rounded-lg bg-gradient-to-r from-[#7D0C0C] via-[#B63131] to-[#7D0C0C] text-white shadow-lg">
              Fresh & Flavorful
            </h2>
            <p className="max-w-[380px] leading-relaxed px-4 sm:px-0 mx-auto text-gray-400">
              Chef-driven menu with a modern twist on traditional recipes.
            </p>
          </div>

          <div className="flex flex-col items-center text-center flex-1 mx-auto h-full justify-center">
            <h2 className="text-2xl sm:text-3xl font-normal mb-5 relative inline-block px-4 py-2 rounded-lg bg-gradient-to-r from-[#7D0C0C] via-[#B63131] to-[#7D0C0C] text-white shadow-lg">
              Diverse Influences
            </h2>
            <p className="max-w-[380px] leading-relaxed px-4 sm:px-0 mx-auto mb-8 text-gray-400 ">
              A menu that celebrates flavors from across India and beyond.
            </p>
            <div className="relative w-full max-w-[400px] h-auto rounded-[20px] overflow-hidden mx-auto">
              <Image
                src="/FastCasual/fresh.webp"
                alt="Friends eating"
                width={400}
                height={300}
                className="object-cover rounded-[20px]"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Fast Casual Features Section */}
      <section
        aria-labelledby="fast-casual-heading"
        className="px-4 sm:px-6 lg:px-20 py-16 sm:py-20 bg-center bg-no-repeat bg-contain"
        style={{ backgroundImage: "url('/shared/gold-border.png')" }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white/80 backdrop-blur-md rounded-3xl p-6 sm:p-10 shadow-2xl">
          <aside
            className="lg:sticky top-20 h-fit bg-gradient-to-br from-white to-[#F0FDF9] text-[#134E4A] rounded-3xl p-6 shadow-xl border border-[#D1F0E9] flex flex-col gap-6 w-full max-w-md"
            aria-label="Fast casual dining description"
          >
            <div className="flex items-start gap-4">
              <div
                className="bg-[#2B7B77] text-white p-3 rounded-full shadow-lg text-lg"
                aria-hidden="true"
              >
                🌿
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Fast Casual Dining
                </h2>
                <p className="text-sm text-[#35736E] font-medium mt-1">You Can Expect</p>
              </div>
            </div>

            <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-normal">
              Savor handcrafted meals made fast — a perfect blend of comfort, speed,
              and quality for your daily rhythm.
            </p>

            <button
              onClick={goToForm}
              className="mt-4 py-3 px-6 rounded-xl bg-[#7D0C0C] text-white font-semibold text-base shadow-md transition-transform transform hover:scale-105 active:scale-95 w-full"
              aria-label="Discover fast casual dining"
              type="button"
            >
              Discover Fast Casual
            </button>
          </aside>

          {/* Feature Cards */}
          <div className="flex flex-col gap-6" aria-label="Fast casual dining features">
            {[
              {
                title: "Fast Casual Dining",
                description: "Quick service with a sit-down atmosphere.",
                img: "/shared/FastCasual.webp",
              },
              {
                title: "Focused Menu",
                description: "Simple, high-quality dishes centered on Indian cuisine.",
                img: "/shared/menu2.webp",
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
                  className="w-full h-56 sm:h-60 object-cover p-4 "
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 600px"
                  placeholder="blur"
                  blurDataURL="/shared/blur-placeholder.png"
                />
                <div className="p-4 sm:p-6">
                  <h3 className="relative text-xl font-extrabold text-[#7D0C0C] mb-1 tracking-tight">
                    {item.title}
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-0 -translate-y-1/2 -translate-x-1/2 text-[6rem] font-extrabold text-[#7D0C0C] opacity-10 select-none pointer-events-none"
                    >
                      {item.title.charAt(0)}
                    </span>
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Special Foods Section */}
      <section
        className="flex flex-col md:flex-row items-center justify-center gap-10 px-6 md:px-20 py-20 relative overflow-hidden bg-no-repeat bg-center bg-cover"
        style={{ backgroundImage: "url('/shared/green2.webp')", opacity: 0.4 }}
      >
        <div className="relative w-72 h-72 md:w-[400px] md:h-[400px] flex items-center justify-center">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-36 md:w-[400px] md:h-[200px] bg-[#7D0C0C] rounded-t-full"></div>
          <div className="relative z-10 w-72 h-72 md:w-[400px] md:h-[400px] rounded-full border border-orange-300 overflow-hidden">
            <Image
              src="/shared/chickenburger.webp"
              alt="Chicken burger"
              className="object-cover w-full h-full p-10"
              priority
              width={300}
              height={200}
            />
          </div>
          <div className="absolute -left-10 top-1/3 w-28 h-28">
            <Image src="/shared/pepper.webp" alt="Orange slice" width={112} height={112} />
          </div>
          <div className="absolute bottom-14 -left-14 w-20 h-20">
            <Image src="/shared/pepper.webp" alt="Basil leaf" width={80} height={80} />
          </div>
          <div className="absolute top-10 right-10 w-12 h-12">
            <Image src="/shared/pepper.webp" alt="Green pepper" width={48} height={48} />
          </div>
        </div>

        <div className="max-w-xl flex flex-col gap-6">
          <h2 className="text-3xl md:text-4xl font-extrabold text-black max-w-[400px]">
            Fast Casual, Tabla Style
          </h2>

          <p className="text-gray-600 max-w-md">
            We combine the speed of fast food with the flavor of fine Indian cuisine. Perfect for your lunch break,
            family dinner, or a quick bite on the go.
          </p>

          <div className="flex gap-10">
            <div className="flex gap-3 items-start">
              <div className="text-orange-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7h18M3 12h18M3 17h18M9 21v-6M15 21v-6M9 3h6a1 1 0 010 2H9a1 1 0 010-2z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-sm ">Easy Pickup & Delivery</p>
                <p className="text-gray-800 text-xs"> Simple and convenient options for grabbing your meal on the go.</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="text-orange-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 3v18M6 3v18M14 12a6 6 0 0112 0c0 3.314-2.686 6-6 6s-6-2.686-6-6z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-sm">Modern Dine-In Spaces</p>
                <p className="text-gray-800 text-xs">
                  Thoughtfully designed to blend style, comfort, and function for a great dining experience.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-4 h-4 border-2 border-orange-300 rounded-full"></div>

        <button
          aria-label="Scroll to top"
          className="fixed bottom-4 right-4 w-10 h-10 bg-orange-500 text-white rounded-md flex items-center justify-center hover:bg-orange-600 transition"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      </section>

      {/* New Menu Section */}
      <section className="bg-[#faf5ee] flex flex-col md:flex-row items-center justify-center gap-10 px-6 md:px-20 py-20 relative overflow-hidden">
        <div className="max-w-xl flex flex-col gap-6">
          <h2 className="text-3xl md:text-4xl font-extrabold text-black max-w-[400px]">
            What’s on the Menu?
          </h2>

          <p className="text-gray-600 max-w-md">
            From sizzling Chicken / Lamb Seekh Kebab to hearty Jeera Rice , Tabla serves Indian classics with a modern twist — fast, fresh, and packed with flavor.
          </p>

          <div className="flex gap-10">
            <div className="flex gap-3 items-start">
              <div className="text-orange-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7h18M3 12h18M3 17h18M9 21v-6M15 21v-6M9 3h6a1 1 0 010 2H9a1 1 0 010-2z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-sm">Build Your Own Bowl</p>
                <p className="text-gray-400 text-xs">Chicken Tikka, Chai Tea</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="text-orange-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 3v18M6 3v18M14 12a6 6 0 0112 0c0 3.314-2.686 6-6 6s-6-2.686-6-6z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-sm">Vegan & Gluten-Free Options</p>
                <p className="text-gray-400 text-xs">Gajar Halwa</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative w-72 h-72 md:w-[400px] md:h-[400px] flex items-center justify-center">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-36 md:w-[400px] md:h-[200px] bg-[#7D0C0C] rounded-t-full"></div>
          <div className="relative z-10 w-72 h-72 md:w-[400px] md:h-[400px] rounded-full border border-orange-300 overflow-hidden">
            <Image
              src="/FastCasual/okok.webp"
              alt="Crab and seafood"
              className="object-cover w-full h-full p-1"
              priority
              width={300}
              height={200}
            />
          </div>
          <div className="absolute -left-10 top-1/3 w-28 h-28">
            <Image src="/shared/pepper.webp" alt="Orange slice" width={112} height={112} />
          </div>
          <div className="absolute bottom-14 -left-14 w-20 h-20">
            <Image src="/shared/2pizza.webp" alt="Basil leaf" width={80} height={80} />
          </div>
          <div className="absolute top-10 right-10 w-12 h-12">
            <Image src="/shared/2pizza.webp" alt="Green pepper" width={48} height={48} />
          </div>
        </div>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-4 h-4 border-2 border-orange-300 rounded-full"></div>

        <button
          aria-label="Scroll to top"
          className="fixed bottom-4 right-4 w-10 h-10 bg-[#7D0C0C] text-white rounded-md flex items-center justify-center hover:bg-orange-600 transition"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      </section>

      {/* CTA Section */}
      <section className="relative bg-white text-black py-16 px-6 md:px-20 rounded-3xl shadow-lg border border-gray-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <div
            className="space-y-6 relative p-12 rounded-xl"
            style={{
              backgroundImage: "url('/Mission/chose.webp')",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "left center",
              backgroundSize: "cover",
            }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-white/80 rounded-xl pointer-events-none" />

            {/* Content wrapper */}
            <div className="relative z-10 max-w-md">
              <h2 className="text-3xl md:text-4xl font-bold leading-tight text-[#7D0C0C]">
                Join the <span className="underline">Tabla</span> <span>Franchise</span>
              </h2>
              <p className="text-base text-gray-700 leading-relaxed mt-4">
                Be part of a growing brand that’s redefining Indian dining across the
                country. Partner with us and bring Tabla to your city.
              </p>
              <button
                onClick={goToForm}
                className="mt-6 bg-[#7D0C0C] text-white px-8 py-3 cursor-pointer rounded-full font-semibold hover:bg-[#5c0808] transition shadow-md"
              >
                Become a Partner
              </button>
            </div>
          </div>

          {/* Video Section */}
          <div className="rounded-xl overflow-hidden border border-gray-200 shadow-md">
            <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
              <iframe
                src="https://player.vimeo.com/video/951267091?h=a3aa651a1a&autoplay=1&muted=1&loop=1&title=0&byline=0&portrait=0"
                className="absolute top-0 left-0 w-full h-full"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title="Tabla Franchise Video"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto p-6 bg-gray-50 rounded-lg">
        <p className="text-orange-500 text-sm font-semibold flex items-center mb-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M8 21h8M4 11v2a8 8 0 0016 0v-2" />
          </svg>
          ENJOY OUR DISHES
        </p>
        <h2 className="text-3xl font-bold mb-8">We Serve And Deliver Delectable Food.</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-300 rounded-lg p-4 cursor-pointer"
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  setActiveIndex(activeIndex === index ? null : index);
                }
              }}
              aria-expanded={activeIndex === index}
              aria-controls={`faq-answer-${index}`}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-md font-medium">{faq.question}</h3>
                <button
                  className="text-orange-400 text-xl font-bold select-none"
                  aria-label={`Toggle answer for: ${faq.question}`}
                >
                  {activeIndex === index ? "−" : "+"}
                </button>
              </div>
              {activeIndex === index && (
                <p className="mt-3 text-gray-700" id={`faq-answer-${index}`}>
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
