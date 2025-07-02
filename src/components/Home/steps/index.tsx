import React from "react";
import Link from "next/link";
import { ArrowRight, MessageSquare, FileText, MapPin, CheckCircle, Rocket } from "lucide-react";
import Image from "next/image";

const Steps: React.FC = () => {
  return (
    <section className="bg-white py-5 px-6 md:px-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Column */}
        <div>
          <p className="text-orange-600 font-semibold mb-2 uppercase tracking-wide">Steps</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Steps to Own a Tabla Franchise
          </h2>
          <p className="text-gray-900 text-xl mb-10 max-w-xl leading-relaxed">
            Owning a Tabla franchise is more than a business decision — it is an opportunity to bring
            bold, modern Indian and Asian cuisine to your community. We have designed a streamlined,
            transparent, and supportive process to help you go from inquiry to grand opening with clarity
            and confidence.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Step Cards */}
            {[
              { title: "Chat", desc: "Chat with our franchise team to get started.", icon: <MessageSquare /> },
              { title: "Receive", desc: "Get detailed documentation and the Franchise Kit.", icon: <FileText /> },
              { title: "Visit Us", desc: "Explore our concept and meet the Tabla team.", icon: <MapPin /> },
              { title: "Approval", desc: "Get reviewed and approved by our leadership team.", icon: <CheckCircle /> },
              { title: "Onboarding", desc: "Begin onboarding and launch planning.", icon: <Rocket /> },
            ].map((step, index) => (
              <div key={index} className="flex items-start gap-4 bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition">
                <div className="p-3 bg-orange-100 text-orange-600 rounded-full">
                  <span className="w-6 h-6">{step.icon}</span>
                </div>
                <div>
                  <h4 className="font-semibold text-xl text-gray-800">{step.title}</h4>
                  <p className="text-lg text-gray-600">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <Link
            href="#home-form"
            scroll={true}
            className="mt-10 inline-flex items-center gap-2 bg-orange-600 text-white font-medium px-6 py-3 rounded-full shadow-md hover:bg-orange-700 hover:gap-3 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
          >
            Get Started
            <ArrowRight className="w-4 h-4 transition-transform duration-300" />
          </Link>
        </div>

        {/* Right Column - Image */}
        <div className="w-full">
  <Image
    src="/Home/orlando.webp"
    alt="Tabla Fine Dining Franchise"
    width={1200} // Set the width of the image
    height={800} // Set the height of the image (this will determine the aspect ratio)
    className="rounded-xl shadow-md object-cover"
  />
</div>

      </div>
    </section>
  );
};

export default Steps;
