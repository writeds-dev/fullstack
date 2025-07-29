import React from 'react';
import Image from 'next/image';
import { FiBookOpen, FiMapPin } from 'react-icons/fi';
import { FaCheckCircle } from 'react-icons/fa';

const benefits = [
  "Brand Recognition",
  "Marketing Power",
  "Networking and Community",
  "Operational Guidance",
];

const FineDiningSection = () => {
  return (
    <section className="relative bg-white text-2xl py-20 overflow-hidden" aria-labelledby="fine-dining-franchise-section">
      {/* === Decorative Elements === */}
      <Image
        src="/FineDine/Svg/d-1.png"
        alt="Decorative leaf design for section"
        width={244}
        height={244}
        className="absolute top-0 left-0 w-24 sm:w-36 lg:w-44 opacity-30 rotate-[12deg] z-0 pointer-events-none"
        role="presentation"
      />
      <Image
        src="/FineDine/Svg/finedine-glass.png"
        alt="Floating herb graphic"
        width={200}
        height={200}
        className="absolute top-12 right-6 w-20 sm:w-28 md:w-36 lg:w-48 opacity-25 z-0 pointer-events-none hidden sm:block"
        role="presentation"
      />
      <Image
        src="/FineDine/Svg/finedine-chef.png"
        alt="Chef graphic"
        width={200}
        height={200}
        className="absolute bottom-10 left-4 w-24 sm:w-32 md:w-40 lg:w-56 opacity-25 rotate-[10deg] z-0 pointer-events-none hidden sm:block"
        role="presentation"
      />

      {/* === Main Content === */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start px-4 sm:px-8 lg:px-16">
        
        {/* === Left Content === */}
        <div>
          <h2 id="fine-dining-franchise-section" className="text-4xl lg:text-5xl font-extrabold text-[#7A1515] leading-tight mb-4">
            Fine Dining <span className="text-black">Franchise</span>
          </h2>
          <p className="text-xl sm:text-2xl font-serif text-gray-800 mb-8">
            Leading Indian Restaurant & Catering Brand Since 2008
          </p>

          {/* Support Card */}
          <div className="bg-gradient-to-br from-white to-gray-50/80 backdrop-blur-lg rounded-3xl shadow-xl border border-gray-200 p-6 sm:p-8 lg:p-10 mb-8">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-green-800 mb-6">
              Pre-Opening Support & Training
            </h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition" role="listitem">
                <FiBookOpen className="text-orange-600 text-2xl mt-1" aria-hidden="true" />
                <p className="text-gray-800 text-base sm:text-lg">
                  Join us for <strong>3 weeks</strong> of comprehensive training covering operations,
                  team setup, and guest service.
                </p>
              </li>
              <li className="flex items-start gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition" role="listitem">
                <FiMapPin className="text-orange-700 text-2xl mt-1" aria-hidden="true" />
                <p className="text-gray-800 text-base sm:text-lg">
                  Receive full onsite support during your <strong>restaurant launch</strong> for a seamless opening.
                </p>
              </li>
            </ul>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4" aria-label="Image Gallery of Fine Dining Dishes">
            {['/FineDine/Full-Dine.webp', '/FineDine/Home-3.webp', '/FineDine/Home-2.webp', '/FineDine/Home-1.webp'].map((src, index) => (
              <div key={index} className="relative w-full aspect-square rounded-xl overflow-hidden shadow hover:shadow-md transition">
                <Image src={src} alt={`Dish ${index + 1} showcasing fine dining options`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* === Right Side: Cards + Main Image === */}
        <div className="space-y-8 w-full mt-5">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center lg:text-left" id="franchise-reasons">
              Reasons You Should Own a Franchise
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((title, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 bg-gradient-to-br from-white to-gray-100 border border-gray-200 rounded-xl p-5 shadow-md hover:shadow-lg transition duration-300"
                >
                  <div className="text-orange-600 text-2xl" aria-hidden="true">
                    <FaCheckCircle />
                  </div>
                  <div className="text-lg font-semibold text-gray-800">
                    {title}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Section */}
          <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] rounded-tl-[200px] lg:rounded-tl-[300px] overflow-hidden shadow-xl">
            <Image
              src="/FineDine/Crousel/03.webp"
              alt="Fine dining setup showcasing dishes in a restaurant"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FineDiningSection;
