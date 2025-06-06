"use client";

import Head from "next/head";
import Image from "next/image";
import FranchiseForm from "@/shared/formWrapper";
import React from "react";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Indian Restaurant Franchise in USA | Food Franchise Opportunity</title>
        <meta
          name="description"
          content="Start your journey with Tabla Franchise – a leading Indian restaurant franchise in the USA. Explore profitable food franchise opportunities today!"
        />
        <meta
          name="keywords"
          content="restaurant franchise, indian restaurant franchise in usa, indian restaurant franchise, indian food franchise in usa, food franchises, food franchise opportunities, best food franchises to own, indian franchise in usa, tabla restaurant franchise, tabla franchise"
        />
        <link rel="canonical" href="https://www.tablafranchise.com/" />
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: `
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                "name": "Indian Restaurant Franchise in USA | Food Franchise Opportunity",
                "alternateName": "Tabla Franchise",
                "url": "https://www.tablafranchise.com/",
                "logo": "https://www.tablafranchise.com/shared/logo-new.svg",
                "sameAs": [
                  "https://www.facebook.com/Tablacuisine",
                  "https://x.com/tablacuisine",
                  "https://www.instagram.com/tablacuisine/",
                  "https://www.youtube.com/@Tablacuisine"
                ]
              }
            `,
          }}
        />
        {/* LocalBusiness Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: `
              {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "name": "Indian Restaurant Franchise in USA | Food Franchise Opportunity",
                "image": "",
                "@id": "https://www.tablafranchise.com/#localbusiness",
                "url": "https://www.tablafranchise.com/franchiese-model/fine-dining-franchise",
                "telephone": "+1 (689) 698-9212",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "5829 Grand National Drive",
                  "addressLocality": "Orlando",
                  "addressRegion": "FL",
                  "postalCode": "32819",
                  "addressCountry": "US"
                },
                "sameAs": [
                  "https://www.facebook.com/Tablacuisine",
                  "https://www.instagram.com/tablacuisine/#",
                  "https://www.youtube.com/@Tablacuisine",
                  "https://x.com/tablacuisine"
                ]
              }
            `,
          }}
        />
      </Head>

      <main>
        <HeroBanner />
      </main>
    </>
  );
}

function HeroBanner() {
  return (
    <>
      {/* Hero Section */}
      <div id="apply-now" tabIndex={-1} aria-label="Apply Now Section"></div>
      <section
        id="home"
        className="hero-area relative min-h-[100vh] flex items-center justify-center text-white overflow-x-hidden"
        aria-labelledby="hero-heading"
        role="region"
      >
        {/* Background Image & Overlay */}
        <div className="hero-bgimg absolute inset-0 -z-20" aria-hidden="true">
          <Image
            className="object-cover"
            src={"/About/bg.webp"}
            fill
            priority
            alt="Hero background"
            sizes="100vw"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 -z-10" />
        </div>

        {/* Content Grid */}
        <div
          className="banner-content-area grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 max-w-6xl w-full px-6 sm:px-8 md:px-10 relative z-10 items-center mt-24 mb-16"
          role="group"
          aria-label="Hero Banner Content"
        >
          {/* Left Content */}
          <div
            className="hero-content bg-gradient-to-r from-[#1a2b3b] to-[#1e3142] border border-white/10 rounded-xl p-6 sm:p-8 md:p-10 w-full max-w-lg shadow-lg"
            tabIndex={-1}
          >
            <h2
              id="hero-heading"
              className="text-3xl sm:text-4xl md:text-3xl lg:text-4xl font-extrabold tracking-wider uppercase font-poppins block text-white"
            >
              Modern{" "}
              <span className="text-[#a9c439] sm:text-4xl md:text-5xl lg:text-4xl underline">
                Indian
              </span>
            </h2>

            <h2 className="text-white text-3xl sm:text-4xl md:text-3xl mt-4 mb-5 font-semibold leading-tight font-poppins tracking-wide">
              Restaurant Franchise
            </h2>

            <p className="mt-4 text-lg sm:text-xl leading-8 font-light font-inter tracking-wide text-gray-300 max-w-md">
              For Franchise information,
            </p>

            <p className="mt-4 text-sm sm:text-base font-semibold tracking-wide bg-black text-white p-4 rounded-lg inline-block shadow-xl max-w-max">
              Contact Us:{" "}
              <a
                href="tel:689-698-9212"
                className="text-white text-lg md:text-xl underline transition-colors duration-300 font-semibold"
                aria-label="Call 689-698-9212"
              >
                689-698-9212
              </a>
            </p>

            <h2 className="mt-8 text-3xl sm:text-4xl font-extrabold font-poppins text-transparent bg-clip-text bg-gradient-to-r from-[#f7bc4b] to-[#892430] tracking-wide uppercase text-center relative">
              Recognized and Awarded by
              <span className="absolute left-1/2 -bottom-2 w-16 h-1 bg-[#892430] transform -translate-x-1/2 rounded-full shadow-lg"></span>
            </h2>

            <div
              className="flex flex-wrap justify-center sm:justify-start items-center gap-8 mt-6"
              role="list"
              aria-label="Awards and recognitions"
            >
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <div
                  key={num}
                  role="listitem"
                  className="transition-all duration-300 transform hover:scale-110"
                >
                  <Image
                    width={100}
                    height={60}
                    src={`/shared/image-${num}.webp`}
                    alt={`Award ${num}`}
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Franchise Form */}
          <div
            className="form-banner w-full h-full bg-white flex items-center justify-center rounded-xl shadow-xl transition-transform duration-500 hover:scale-105"
            tabIndex={-1}
          >
            <FranchiseForm />
          </div>
        </div>
      </section>
    </>
  );
}
