"use client";

import Image from "next/image";

export default function ModernIndian() {
  return (
    <section
      className="modern-indian-area bg-gradient-to-b from-[#F3F3F4] to-white pb-12 overflow-x-hidden font-sans"
      role="main"
      aria-label="Fast Casual Franchise and Commitment to Excellence"
    >
      {/* Top Section */}
      <div
        className="fast-casual relative max-w-6xl mx-auto   px-4 sm:px-6 flex flex-col md:flex-row items-center justify-center gap-10 py-12 overflow-hidden"
        aria-labelledby="fastcasual-heading"
      >
        <div
          className="max-w-full mx-auto absolute inset-0 bg-center bg-no-repeat bg-cover pointer-events-none z-1 opacity-30"
          style={{ backgroundImage: "url('/shared/green2.webp')" }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-white/20" aria-hidden="true"></div>
        </div>

        <div
          className="img-order relative flex-shrink-0 w-full max-w-[400px] md:max-w-[400px] rounded-[20px] overflow-hidden shadow-lg bg-[url('/FastCasual/leaf.png')] bg-no-repeat bg-right-bottom bg-[length:150px]"
          tabIndex={-1}
          aria-label="Images of Fast Casual Franchise dishes"
        >
          <Image
            src="/FastCasual/fastcasual-1.webp"
            alt="Fast casual dish showing Indian fusion cuisine"
            width={400}
            height={400}
            className="w-full h-auto object-cover aspect-square"
            priority
          />
          <Image
            src="/FastCasual/fastcasual-2.webp"
            alt="Additional fast casual dish presentation"
            width={200}
            height={200}
            className="absolute bottom-[-15px] right-[-15px] w-[100px] sm:w-[140px] md:w-[180px] rounded-[20px] object-cover shadow-xl"
            priority
          />
        </div>

        {/* Right Text Content */}
        <div className="content-order w-full max-w-[600px]" tabIndex={-1}>
          <h2
            id="fastcasual-heading"
            className="text-4xl xl:text-5xl text-center text-red-800 font-extrabold mb-6 leading-tight"
          >
            Fast Casual <span className=" text-black">Franchise</span>
          </h2>
          <p className="text-gray-700 text-lg md:text-xl text-center mb-8 leading-relaxed">
            Leading Indian Restaurant & Catering Franchise Brand Since 2008. As a part of our pre-opening support, we provide onboarding and training to prepare you to open your franchise successfully. 
          </p>
          <ul
  className="space-y-5 max-w-xl mx-auto"
  aria-label="Fast casual franchise training benefits"
>
  {[
    "Join us for 2 weeks of initial training",
    "Then, onsite support in your Tabla as you get ready to open your restaurant",
  ].map((text, idx) => (
    <li
      key={idx}
      className="flex items-start gap-4 bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition duration-300 border border-gray-200"
    >
      {/* Icon Bubble */}
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shadow-sm">
        <svg
          className="w-5 h-5 text-green-600"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      {/* Text */}
      <p className="text-gray-800 text-base sm:text-lg leading-relaxed font-medium">
        {text}
      </p>
    </li>
  ))}
</ul>

        </div>
      </div>

      {/* Commitment Section */}
      <div
        className="commitment-area relative max-w-6xl mx-auto px-4 sm:px-6 py-12"
        aria-labelledby="commitment-heading"
      >

         <div className="max-w-6xl mx-auto px-4 sm:px-6 relative mb-10">
        {/* Heading with underline accent */}
        <h2
          id="awards-heading"
          className="text-4xl xl:text-5xl text-red-800 font-extrabold text-center pb-4 leading-tight relative"
        >
          Our Commitment to{" "}
          <span className="text-black relative z-10">Excellence</span>
          </h2>
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-red-700 rounded-full mt-4" aria-hidden="true" />
        
      </div>

        {/* Three Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20 items-center">
          {/* Focus */}
          <div
            className="flex flex-col items-center"
            aria-labelledby="focus-heading"
          >
            <div className="w-16 h-16 mb-5">
              <Image
                src="https://www.tablafranchise.com/shared/focus.svg"
                alt=""
                width={64}
                height={64}
                className="mx-auto"
                aria-hidden="true"
              />
            </div>
            <div
              className="
                      bg-white   rounded-lg shadow-xl   p-6   w-full  transition-transform duration-300 ease-in-out   hover:scale-[1.05] hover:shadow-xl      
              "
            >
              <h3
                id="focus-heading"
                className="font-semibold text-red-800 text-2xl mb-6 border-b-4 border-red-800 pb-3"
              >
                Our Focus
              </h3>
              <ul className="list-disc list-outside space-y-4 text-gray-800 text-lg pl-6">
                <li className="mb-2">Authentic & Fresh</li>
                <li className="mb-2">Consistent & Reliable</li>
                <li className="mb-2">Value for Money</li>
                <li className="mb-2">Memorable Experience</li>
              </ul>
            </div>
          </div>

          {/* Center Image */}
          <div
            className="flex justify-center flex-shrink-0"
            aria-label="Fine Dine customer image"
          >
            <div className="max-w-[600px] min-w-[280px] h-[280px] rounded-[30px] shadow-2xl overflow-hidden">
              <Image
                src="/Contact/customer.webp"
                alt="Fine dining customer enjoying a meal"
                width={280}
                height={280}
                className="object-cover w-full h-full comm-img"
                priority
              />
            </div>
          </div>

          {/* Core Values */}
          <div
            className="flex flex-col items-center"
            aria-labelledby="core-values-heading"
          >
            <div className="w-16 h-16 mb-5">
              <Image
                src="https://www.tablafranchise.com/shared/values.svg"
                alt=""
                width={64}
                height={64}
                className="mx-auto"
                aria-hidden="true"
              />
            </div>
            <div
              className="
                      bg-white   rounded-lg shadow-xl   p-6   w-full  transition-transform duration-300 ease-in-out   hover:scale-[1.05] hover:shadow-xl      
              "
            >
              <h3
                id="core-values-heading"
                className="font-semibold text-red-800 text-2xl mb-6 border-b-4 border-red-800 pb-3"
              >
                Core Values
              </h3>
              <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-gray-800 text-lg list-disc list-outside pl-6">
                {[
                  "Guest Friendly",
                  "Integrity",
                  "Committed",
                  "Authenticity",
                  "Hospitality",
                  "Creative",
                  "Team Work",
                  "Eco Friendly",
                ].map((item) => (
                  <li key={item} className="whitespace-pre-line">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-5 items-center">
          {/* Left Image */}
          <div className="flex justify-center items-center" aria-label="Fine Dine plate image">
            <div className="max-w-[600px] min-w-[280px] h-[280px] rounded-[30px] shadow-2xl overflow-hidden">
              <Image
                src="/Contact/plate.webp"
                alt="Fine dining plate with Indian cuisine"
                width={280}
                height={280}
                className="object-cover w-full h-full comm-img"
                priority
              />
            </div>
          </div>

          {/* Mission */}
          <div
            className="flex flex-col items-center mx-auto"
            aria-labelledby="mission-heading"
          >
            <div className="w-16 h-16 mb-5">
              <Image
                src="https://www.tablafranchise.com/shared/mission.svg"
                alt=""
                width={64}
                height={64}
                className="mx-auto"
                aria-hidden="true"
              />
            </div>
            <div
              className="
                   bg-white   rounded-lg shadow-xl   p-6   w-full  transition-transform duration-300 ease-in-out   hover:scale-[1.05] hover:shadow-xl         
              "
            >
              <h3
                id="mission-heading"
                className="font-semibold text-red-800 text-2xl mb-6 border-b-4 border-red-800 pb-3"
              >
                Mission
              </h3>
              <p className="text-lg leading-relaxed text-black">
                Elevating Indian & South Asian Cuisines and creating convenient access
                in local communities.
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center flex-shrink-0" aria-label="Fine Dine lemon image">
            <div className="max-w-[600px] min-w-[280px] h-[280px] rounded-[30px] shadow-2xl overflow-hidden">
              <Image
                src="/Contact/lemon.webp"
                alt="Fine dining lemon garnish"
                width={280}
                height={280}
                className="object-cover w-full h-full comm-img"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Vision Section */}
      <div
        className="vision-area max-w-6xl mx-auto px-4 sm:px-6"
        aria-labelledby="vision-heading"
      >
        <div className=" bg-yellow-50 border-l-8 border-yellow-400 p-5 rounded-md shadow-md">
        <h2
          id="vision-heading"
          className="flex items-center text-2xl font-bold text-yellow-800 mb-4 gap-3"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7 text-yellow-600 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 2a7 7 0 00-7 7c0 3.866 3 6 3 6v3a1 1 0 001 1h6a1 1 0 001-1v-3s3-2.134 3-6a7 7 0 00-7-7z"
            />
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 21h6" />
          </svg>
          Vision
        </h2>
        <p className="text-yellow-900 leading-relaxed text-lg">
          To be the catalyst that propels the revolution of Indian food and
          provide a profitable enterprise for our franchises where they can
          maximize their ROI.
        </p>
        </div>
      </div>
    </section>
  );
}
