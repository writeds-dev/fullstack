'use client';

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
            <Mail className="w-5 h-5" aria-hidden="true" />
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
