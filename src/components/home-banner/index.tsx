"use client";

import Head from "next/head";
import Image from "next/image";
import FranchiseForm from "@/shared/formWrapper";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>
          Indian Restaurant & Food Franchise Opportunity in USA 
        </title>
        <meta
          name="description"
          content="Start your journey with Tabla Franchise – a leading Indian restaurant franchise in the USA. Explore profitable food franchise opportunities today!"
        />
        <meta
          name="keywords"
          content="restaurant franchise, indian restaurant franchise in usa, indian restaurant franchise, indian food franchise in usa, food franchises, food franchise opportunities, best food franchises to own, indian franchise in usa, tabla restaurant franchise, tabla franchise"
        />
        <link rel="canonical" href="https://www.tablafranchise.com/" />
      </Head>

      <main>
        <HeroSection />
      </main>
    </>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="relative  text-white overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/About/bg.webp"
          alt="Restaurant Food Franchise"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/90" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl min-h-screen mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex flex-col md:flex-row items-center gap-12 md:gap-16">
        {/* Left Content (Text First on Mobile) */}
        <div className="w-full md:w-1/2 text-center md:text-left space-y-6">
          <h1
            id="hero-heading"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight"
          >
            Modern{" "}
            <span className="text-[#a9c439] underline decoration-4 decoration-white hover:decoration-yellow-400 transition">
              Indian
            </span>{" "}
            Restaurant Franchise
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-100 bg-white/5 border-l-4 border-[#a9c439] pl-5 py-4 rounded-md shadow-sm max-w-xl mx-auto md:mx-0 leading-relaxed tracking-wide">
            Looking to start your own Indian dining venture?{" "}
            <span className="font-semibold text-white">
              Tabla offers a proven, profitable franchise model
            </span>{" "}
            with full support — let&apos;s build your success.
          </p>

         <div className="pt-4">
  <Link
    href="tel:689-698-9212"
    className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-gradient-to-r from-lime-500 via-lime-600 to-lime-700 hover:from-lime-600 hover:via-lime-700 hover:to-lime-800 text-white font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-lime-300"
    aria-label="Call 689-698-9212"
  >
    <svg
      className="w-6 h-6 text-white"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 5l-6 6 6 6"
      />
    </svg>
    <span className="font-bold text-xl">689-698-9212</span>
  </Link>
</div>

        </div>

        {/* Right Content (Form) */}
       <div className="w-full md:w-1/2 flex justify-center items-center">
  <div className="  rounded-2xl p-6 sm:p-8 w-full min-h-[500px] lg:min-h-[600px] flex flex-col justify-between">
    <FranchiseForm />
  </div>
</div>

      </div>

      {/* Awards Section */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 mt-12 mb-16">
        <div className="text-center mb-6">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-yellow-400 uppercase tracking-wide">
            <span className="relative z-10 px-4 py-1">
              Recognized and Awarded By
            </span>
            <span className="block h-1 w-20 bg-yellow-400 mx-auto mt-3 rounded-full shadow-yellow-500/40 shadow-md" />
          </h3>
        </div>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <div
              key={num}
              className="bg-white/5 backdrop-blur-md rounded-xl p-3 sm:p-4 shadow-md w-[90px] sm:w-[100px] h-[60px] sm:h-[70px] flex items-center justify-center transition-all hover:scale-105 hover:bg-white/10 duration-300"
            >
              <Image
                src={`/shared/image-${num}.webp`}
                alt={`Award ${num}`}
                width={80}
                height={40}
                className="object-contain grayscale hover:grayscale-0 opacity-80 hover:opacity-100 transition"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
