"use client";
import React, { useState, useEffect } from "react";
import { Plus, Minus, HelpCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Form from "@/shared/form";

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: "What is the Tabla Express Model?",
    answer: "The Express Model is a compact, high-efficiency QSR (Quick Service Restaurant) format designed for food courts, airports, and urban hubs, focusing on high-speed service and top-tier Indo-Chinese flavors."
  },
  {
    question: "How much space is required for an Express outlet?",
    answer: "Typically, an Express unit requires 400–800 sq. ft., making it ideal for high-traffic locations with limited footprints."
  },
  {
    question: "Is the menu different from the Fine Dining model?",
    answer: "Yes, the Express menu is curated for speed. It features high-demand bestsellers, bowls, and wraps that travel well and are prepared quickly without losing authenticity."
  },
  {
    question: "What kind of support does Tabla provide?",
    answer: "We provide end-to-end support including site selection, kitchen design, staff training, supply chain access, and national marketing campaigns."
  },
  {
    question: "What is the expected ROI for the Express format?",
    answer: "Due to lower overheads and high volume, the Express model is designed for a faster payback period. Specific projections are shared during the discovery phase."
  },
  {
    question: "Can I open an Express outlet in a mall food court?",
    answer: "Absolutely! The Express model is specifically engineered to dominate food court environments where speed and brand recognition are key."
  }
];

const FAQExpress: React.FC = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isModalOpen]);

  return (
    <div className="bg-white py-20 px-6">
      
      {/* --- FORM MODAL POPUP --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-lg shadow-2xl overflow-hidden z-[210]"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 z-50 p-2 bg-gray-100 hover:bg-red-800 hover:text-white rounded-full transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="max-h-[90vh] overflow-y-auto p-6 md:p-10">
                <div className="text-center mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-[#0F1B2C]">Get in Touch</h2>
                  <p className="text-gray-500 mt-2">Have specific questions? Our franchise team is here to help.</p>
                </div>
       
                <Form />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
               <span className="w-8 h-[2px] bg-red-800"></span>
               <span className="text-red-800 font-bold text-xs uppercase tracking-[0.2em]">Investor FAQ</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-semibold text-gray-900 leading-tight">
              HAVE <span className="text-red-800">QUESTIONS?</span><br />
              WE HAVE ANSWERS.
            </h2>
          </div>
          <p className="text-gray-500 text-sm md:text-base md:max-w-xs border-l-2 border-gray-100 pl-4">
            Everything you need to know about the Tabla Express franchise model and operations.
          </p>
        </div>

        {/* FAQ Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`group transition-all duration-300 border-2 rounded-2xl p-6 cursor-pointer ${
                openFAQ === index 
                ? "border-red-800 bg-red-50/30" 
                : "border-gray-100 bg-white hover:border-gray-200"
              }`}
              onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex gap-4">
                  <HelpCircle className={`shrink-0 w-6 h-6 ${openFAQ === index ? "text-red-800" : "text-gray-300 group-hover:text-red-800 transition-colors"}`} />
                  <h3 className={`font text-lg leading-tight transition-colors ${openFAQ === index ? "text-red-800" : "text-gray-900"}`}>
                    {faq.question}
                  </h3>
                </div>
                <div className={`mt-1 shrink-0 transition-transform duration-300 ${openFAQ === index ? "rotate-180" : ""}`}>
                  {openFAQ === index ? (
                    <Minus className="text-red-800 w-5 h-5" />
                  ) : (
                    <Plus className="text-gray-400 w-5 h-5" />
                  )}
                </div>
              </div>

              {/* Expandable Content */}
              <div
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  openFAQ === index ? "max-h-40 opacity-100 mt-4" : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-gray-600 text-sm md:text-base leading-relaxed pl-10">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Contact CTA */}
        <div className="mt-16 p-8 bg-gray-900 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
                <h4 className="text-white text-2xl mb-2">Still have more questions?</h4>
                <p className="text-white font-thin">Our franchise consultants are ready to help you.</p>
            </div>
            {/* UPDATED BUTTON: Triggering the modal */}
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-red-800 text-white px-8 py-4 rounded-md font-thin uppercase tracking-widest text-sm hover:bg-white hover:text-red-800 transition-all duration-300 shadow-xl shadow-red-900/20 cursor-pointer"
            >
                Contact Franchise Team
            </button>
        </div>

      </div>
    </div>
  );
};

export default FAQExpress;