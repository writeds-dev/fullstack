import React from "react";

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: "Is this franchise suitable for a fine dining setup in a metropolitan area?",
    answer:
      "Yes, Tabla is a great fit for a fine dining restaurant franchise, especially in big cities. Our brand and menu are designed to attract customers looking for high‑quality Indian and Asian food franchises in metropolitan areas.",
  },
  {
    question: "Can I convert my existing restaurant into a Tabla franchise?",
    answer:
      "Absolutely! You can turn your current restaurant into a Tabla food franchise. We’ll guide you through the process and help you adopt our franchise business model smoothly.",
  },
  {
    question: "What kind of return on investment (ROI) can I expect from a fine dining franchise?",
    answer:
      "While results vary, many of our fine dining restaurant franchise owners see strong returns thanks to our proven restaurant franchise system, popular cuisine, and efficient operations. For more details you can contact our team.",
  },
  {
    question: "Are there exclusive territories available for new franchisees?",
    answer:
      "Yes, we offer exclusive territories to new franchise business owners. This helps you grow your Indian franchise in USA without direct competition from other Tabla locations nearby.",
  },
  {
    question: "Is financing assistance available for new franchisees?",
    answer:
      "Yes, we can help connect you with financing options that support new food franchise opportunities. This makes it easier to start your journey with Tabla.",
  },
  {
    question: "How does the franchise ensure consistency across multiple locations?",
    answer:
      "We maintain quality and consistency in every restaurant franchise through detailed training, regular audits, and standardized recipes. This helps all locations deliver the same great experience.",
  },
  {
    question: "What makes Tabla different from other Indian food franchises in the U.S.?",
    answer:
      "Tabla stands out among Indian franchises in the USA because of our chef‑independent operations, mix of Indian and Asian cuisine, strong brand, and ongoing support for franchise owners.",
  },
  {
    question: "Is Tabla a good choice for first‑time food franchise owners?",
    answer:
      "Yes! Tabla is one of the best food franchise opportunities for beginners. We offer complete training and guidance, so you don’t need prior restaurant experience.",
  },
  {
    question: "Do you offer a fast‑casual restaurant franchise option in addition to fine dining?",
    answer:
      "Yes, Tabla offers both fine dining restaurant franchise and fast‑casual franchise options. You can choose the format that best suits your location and budget.",
  },
  {
    question: "What ongoing support does Tabla provide to food franchise owners?",
    answer:
      "We provide full support—including marketing, training, and daily operations—to help you run your food franchise successfully. You’re never alone in your journey with Tabla.",
  },
  {
    question: "What licensing or permits do I need to start a restaurant franchise with Tabla?",
    answer:
      "You’ll need standard local licenses and a permit for opening a restaurant franchise. Our team will guide you through this process step by step.",
  },
  {
    question: "How does Tabla maintain quality control across its restaurant franchises?",
    answer:
      "We have clear systems and tools to keep quality high in every restaurant franchise. This includes supplier checks, regular staff training, and consistent food preparation methods.",
  },
  {
    question: "Can I customize the menu at my Tabla food franchise location?",
    answer:
      "While we offer a set menu, some limited customization is allowed based on local tastes—while still keeping the franchise business model and brand identity intact.",
  },
];

const FAQHandbook: React.FC = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="bg-white py-16 sm:py-24 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Simple, Elegant Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-in fade-in slide-in-from-bottom duration-700">
          <h2 className="text-2xl font-bold tracking-tight text-black sm:text-5xl mb-6">
            Frequently <span className="text-red-800">Asked</span> Questions
          </h2>
          <p className="text-md md:text-lg text-black/80 leading-relaxed font-light">
            Everything you need to know about the Tabla Franchise opportunity.
          </p>
        </div>

        {/* The Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {faqs.map((faq, index) => (
            <div
              key={index}
              
              className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-black transition-all duration-300 animate-in fade-in zoom-in"
              style={{ animationDelay: `${index * 100}ms` }} 
            >
              <details className="group h-full flex flex-col">
                <summary className="flex justify-between items-start w-full p-6 text-left list-none outline-none cursor-pointer focus-visible:ring-2 focus-visible:ring-black">
                  <h3 className="text-sm md:text-md text-black font-thin leading-tight pr-4">
                    {faq.question}
                  </h3>
                  
                  {/* Minimalist Black Chevron Icon */}
                  <span className="text-black flex-shrink-0 transition-transform duration-300 ease-in-out group-open:rotate-180 pt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                    </svg>
                  </span>
                </summary>

                <div className="px-6 pb-6 text-sm md:text-md leading-relaxed text-black/80 animate-in fade-in slide-in-from-top-1 duration-200 flex-grow">
                  {faq.answer}
                </div>
              </details>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQHandbook;