

import Image from "next/image";

export default function ModernIndian() {
  return (
    <section
      className="modern-indian-area bg-gradient-to-b from-[#F3F3F4] to-white pb-12 overflow-x-hidden font-sans"
      role="main"
      aria-label="Fast Casual Franchise and Commitment to Excellence"
    >
      {/* Top Section */}
 <div className="text-white px-6 py-12 lg:px-24 flex flex-col lg:flex-row items-center justify-between gap-12">
   <div className="max-w-4xl w-full mx-auto px-4 lg:px-0 text-white">
  {/* Section Heading */}
    <h2 className="text-3xl sm:text-xl lg:text-5xl font-extrabold text-[#7A1515] leading-tight mb-4">
            Fast Casual <span className="text-black">Franchise</span>
          </h2>

  {/* Main Title */}
  <h2 className="text-2xl lg:text-4xl lowercase font-extrabold leading-tight  text-black mb-6">
    LEADING INDIAN RESTAURANT & <br />
    CATERING FRANCHISE BRAND SINCE 2008
  </h2>

  {/* Subtitle */}
  <p className="text-lg text-gray-800 leading-relaxed mb-10">
  As part of our pre-opening support , we provide onboarding and training to ensure you launch your franchise confidently and successfully.
  </p>

  {/*Vision */}
 <div className="bg-[#111827] p-6 rounded-xl shadow-md border border-gray-700 max-w-3xl ">
  <h3 className="text-xl font-semibold text-white mb-4">
    What You’ll Get
  </h3>
  <ul className="space-y-4 text-gray-400">
    <li className="flex items-start">
      <span className="text-green-400 mr-3 mt-1">✓</span>
      <span>Join us for <strong>2 weeks of initial training</strong> to set you up for success.</span>
    </li>
    <li className="flex items-start">
      <span className="text-green-400 mr-3 mt-1">✓</span>
      <span>Get <strong>on-site support</strong> at your Tabla location as you prepare to open.</span>
    </li>
  </ul>
</div>

</div>
      {/* Left Images Section */}
      <div className="grid grid-cols-2 gap-4 max-w-lg">
        <Image
          src="/FastCasual/fastcasual-11.webp"
          alt="Image 1"
          width={300}
          height={200}
          className="rounded-lg"
        />
        <Image
          src="/FastCasual/fastcasual-1.webp"
          alt="Image 2"
          width={300}
          height={200}
          className="rounded-lg"
        />
        <Image
          src="/FastCasual/fastcasual-12.webp"
          alt="Image 3"
          width={300}
          height={200}
          className="rounded-lg"
        />
        {/* Experience Badge */}
       <div className="bg-green-500 text-white rounded-xl p-8 shadow-lg flex flex-col items-center justify-center  hover:scale-105 transition-transform duration-300">
  <span className="text-5xl font-extrabold">17+</span>
  <span className="text-sm font-medium mt-2 tracking-wide uppercase">Years Experience</span>
</div>

      </div>

      {/* Right Text Section */}
      
    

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
            <div className="max-w-[600px] min-w-[280px] h-[280px]  shadow-2xl overflow-hidden">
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
            <div className="max-w-[600px] min-w-[280px] h-[280px]  shadow-2xl overflow-hidden">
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
            <div className="max-w-[600px] min-w-[280px] h-[280px]  shadow-2xl overflow-hidden">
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
