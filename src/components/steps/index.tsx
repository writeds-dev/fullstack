

import "./index.scss";
import Image from "next/image";
import {
  MessageCircle,
  Inbox,
  MapPin,
  BadgeCheck,
  UserPlus,
} from "lucide-react";

export default function Steps() {
  return (
    <section className="relative py-10 sm:py-20 md:py-24 bg-white px-4 sm:px-8 md:px-20 overflow-hidden">
      {/* Decorative Background Blobs */}
      <Image
        src="/SVG/6.png"
        alt="Dots Left"
        className="
          absolute 
          w-24 sm:w-32 md:w-40 
          bottom-2 sm:bottom-4 md:bottom-8 
          left-2 sm:left-6 md:left-10 
          opacity-40 
          animate-spin-slow 
          z-0"
        width={280}
        height={80}
      />
      <Image
        src="/SVG/2.png"
        alt="Dots Right"
        className="
          absolute 
          w-24 sm:w-32 md:w-40 
          h-28 sm:h-32 md:h-40 
          bottom-2 sm:bottom-4 md:bottom-8 
          right-2 sm:right-6 md:right-10 
          opacity-40 
          animate-spin-slow 
          z-0"
        width={480}
        height={520}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left Side Image */}
        <div className="relative w-full max-w-md sm:max-w-lg h-80 sm:h-96 mx-auto">
          <div className="w-full h-full overflow-hidden rounded-bl-[60px] shadow-xl border border-gray-200">
            <Image
              src="/FineDine/Crousel/01.webp"
              alt="Property"
              width={800}
              height={800}
              className="object-cover w-full h-full"
            />
          </div>
        </div>

        {/* Right Side Content */}
        <div>
          {/* Heading + Sub Image */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 sm:gap-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight tracking-tight">
              Steps{" "}
              <span className="relative inline-block">
                <span className="relative  z-10">to</span>
              </span>{" "}
              Own a <span className="text-red-700">Tabla Franchise</span>
            </h2>
            <Image
              src="/FineDine/finedine.webp"
              alt="Family"
              width={160}
              height={100}
              className="hidden md:block rounded-md shadow-md mt-2"
            />
          </div>

          {/* Steps List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 mb-10">
            {[
              {
                title: "Chat",
                desc: "Chat with our franchise team to get started.",
                icon: <MessageCircle className="w-6 h-6 text-white" />,
              },
              {
                title: "Receive",
                desc: "Get detailed documentation and the Franchise Kit.",
                icon: <Inbox className="w-6 h-6 text-white" />,
              },
              {
                title: "Visit Us",
                desc: "Explore our concept and meet the Tabla team.",
                icon: <MapPin className="w-6 h-6 text-white" />,
              },
              {
                title: "Approval",
                desc: "Get reviewed and approved by leadership.",
                icon: <BadgeCheck className="w-6 h-6 text-white" />,
              },
              {
                title: "Onboarding",
                desc: "Begin onboarding and launch planning.",
                icon: <UserPlus className="w-6 h-6 text-white" />,
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4 bg-white rounded-xl p-4 sm:p-5 shadow-md hover:shadow-lg transition duration-300 border border-gray-100"
              >
                <div className="bg-red-700 p-3 rounded-full shadow-sm flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-1">
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="text-center sm:text-left">
            <a
              href="#home-form"
              className="inline-block bg-red-900 hover:bg-red-800 text-white font-semibold px-6 py-3 rounded-lg transition duration-300 shadow-md"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
