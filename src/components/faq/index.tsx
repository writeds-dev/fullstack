"use client"

import React, { useEffect } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function Faq() {
  useEffect(() => {
    document.title = "Frequently Asked Questions | Tabla Restaurants";

    const metaDescription = document.querySelector("meta[name='description']");
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Frequently Asked Questions about owning and operating Tabla restaurants. Learn about multi-unit ownership, space requirements, startup costs, employee needs, and more."
      );
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content =
        "Frequently Asked Questions about owning and operating Tabla restaurants. Learn about multi-unit ownership, space requirements, startup costs, employee needs, and more.";
      document.head.appendChild(meta);
    }

    const metaRobots = document.querySelector("meta[name='robots']");
    if (metaRobots) {
      metaRobots.setAttribute("content", "index, follow");
    } else {
      const meta = document.createElement("meta");
      meta.name = "robots";
      meta.content = "index, follow";
      document.head.appendChild(meta);
    }
  }, []);

  const faqs = [
    {
      question: "Can I own more than one restaurant?",
      answer:
        "Yes. We believe some owners will operate multiple units under either model. We offer discounts on initial franchise fees for owners who commit up front to a multi-unit development agreement.",
    },
    {
      question: "Are you seeking owner operators or executive owners?",
      answer:
        "We want our owners to be involved in the management of the business, but not working “in” the business. Most of our franchise owners will focus on marketing, guest loyalty and business development.",
    },
    {
      question: "Do I need experience as a chef in an Indian or Asian restaurant?",
      answer:
        "No. We do offer head chef training for our fine dining model. The menu in our fast casual concept is simpler and does not require this.",
    },
    {
      question: "How much space do I need for this restaurant?",
      answer:
        "Between 800 to 2,000 square feet for the fast casual model and 2,000 to 3,000 square feet for a fine dining full-service restaurant. Either model requires adequate parking and drive by traffic. Inquire about specific site criteria which will help you evaluate real estate that would be a good fit for the Tabla model you choose.",
    },
    {
      question: "How long does it take to open?",
      answer:
        "Estimated timeframe is between 4 and 9 months (cafe) up to 12 months (fine dining restaurant) based on 2nd Generation space in order to finish our pre-opening process and attend training.",
    },
    {
      question: "How many employees are needed to operate the restaurant?",
      answer:
        "Depending on the model, between 5 and 15 full-time and part-time employees per shift.",
    },
    {
      question: "What are the startup costs and what do they include?",
      answer:
        "Startup funding includes the initial franchise fee and other estimated costs such as 3rd party professional fees, insurance, equipment, furniture and fixtures, plus initial marketing and 3-months of working capital.",
    },
    {
      question: "Can I visit the restaurant to learn more?",
      answer:
        "Absolutely, we would love to host you for a tour and have you meet our team!",
    },
    {
      question: "How much will the business make in a year?",
      answer:
        "We will be able to share our Financial Performance Representation, called an Item 19, in our Franchise Disclosure Document which highlights affiliate performance and history. This can be a useful tool to help you evaluate the revenue potential of your Tabla restaurant or cafe.",
    },
  ];

  return (
    <section id="faq" className="faq-area bg-white py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-4">
          <span className="text-red-800">Frequently Asked</span> Questions
        </h2>
        <div className="w-24 h-1 bg-red-800 mx-auto mb-16 rounded-full shadow-md"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Responsive Video */}
          <div className="img-order video-area aspect-[16/9] w-full rounded-xl overflow-hidden shadow-xl border border-gray-200">
            <iframe
              title="vimeo-player"
              src="https://player.vimeo.com/video/951267091?h=a3aa651a1a"
              className="w-full h-full"
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

          {/* Accordion FAQ List */}
          <div className="space-y-0 content-order">
            {faqs.map(({ question, answer }, idx) => (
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
                  className="focus-visible:outline-none"
                >
                  <Typography
                    component="span"
                    className="font-semibold text-gray-900 text-lg"
                  >
                    {question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography component="div" className="text-gray-700 text-base leading-relaxed">
                    {answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
