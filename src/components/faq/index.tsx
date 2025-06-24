import Head from 'next/head';
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function Faq() {
  const faqs = [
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

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </Head>

      <section id="faq" className="bg-white py-12" aria-labelledby="faq-heading">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 id="faq-heading" className="text-4xl font-extrabold text-center text-gray-900 mb-4">
            <span className="text-red-800">Frequently Asked</span> Questions
          </h2>
          <div className="w-24 h-1 bg-red-800 mx-auto mb-16 rounded-full shadow-md" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Video */}
            <div className="aspect-[16/9] w-full rounded-xl overflow-hidden shadow-xl border border-gray-200">
              <iframe
                title="Tabla Franchise Overview"
                src="https://player.vimeo.com/video/951267091?h=a3aa651a1a"
                className="w-full h-full"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Accordion list */}
            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <Accordion
                  key={idx}
                  defaultExpanded={idx === 0}
                  className="rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300"
                  TransitionProps={{ unmountOnExit: true }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon className="text-red-600" />}
                    aria-controls={`panel${idx + 1}-content`}
                    id={`panel${idx + 1}-header`}
                  >
                    <Typography component="span" className="font-semibold text-gray-900 text-lg">
                      {faq.question}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography component="div" className="text-gray-700 text-base leading-relaxed">
                      {faq.answer}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
