"use client";

import React from "react";
import Image from "next/image";

export default function Founders() {
  const paragraphClasses =
    "text-base text-lg leading-relaxed tracking-wide text-gray-800";

  return (
    <section
      id="founders"
      className="bg-gray-50 py-12"
      aria-labelledby="founders-heading"
      role="region"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-20">
       
        {/* Heading with underline accent */}
        <div className="relative mb-14">
        <h2
          id="awards-heading"
          className="text-4xl xl:text-5xl text-red-800 font-extrabold text-center pb-4 leading-tight relative"
        >
          Meet Our{" "}
          <span className="text-black relative z-10">Founders</span>
          
        </h2>
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-red-700 rounded-full mt-4" aria-hidden="true" />
          </div>

        {/* Founder 1 */}
        <article
          aria-labelledby="founder-anshu-name"
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <figure className="relative rounded-lg overflow-hidden shadow-lg max-w-lg mx-auto md:mx-0 w-full">
            <Image
              width={500}
              height={400}
              src="/shared/AnshuJain.webp"
              alt="Portrait of Anshu Jain, CEO and Founder of Tabla"
              className="object-cover w-full h-full"
              priority
            />
            <figcaption
              className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/90 via-black/60 to-transparent backdrop-blur-sm px-6 sm:px-8 py-5 sm:py-6 rounded-b-lg"
            >
              <h3
                id="founder-anshu-name"
                className="text-white text-2xl sm:text-3xl font-semibold"
              >
                Anshu Jain
              </h3>
              <p className="text-gray-300 uppercase text-xs sm:text-sm tracking-wider mt-1">
                CEO &amp; Founder
              </p>
            </figcaption>
          </figure>

          {/* Text Content */}
          <div className="max-w-xl mx-auto md:mx-0 px-2 sm:px-0">
            <p className={`${paragraphClasses} mb-6`}>
              <strong>Anshu Jain,</strong> who graduated from Ohio State
              University&apos;s Fisher College of Business, is an entrepreneur
              with over 25 years of hospitality industry experience. He
              co-founded Stealth Management Group and Tabla by combining strong
              business acumen with a passionate love for authentic Indian
              cuisine.
            </p>

            <aside
              className="relative text-lg leading-relaxed tracking-wide p-5 border-l-4 border-[#7D0C0C] pl-5 italic bg-yellow-50 rounded-md shadow-sm pb-8"
              aria-label="Business growth statement about Anshu Jain"
              tabIndex={0}
              role="complementary"
            >
              <p className={`${paragraphClasses} italic`}>
                What started as a single restaurant in 2008 has grown into a
                franchise. Anshu leads Tabla&apos;s national rollout, bringing
                Indian flavors to communities nationwide and supporting
                franchisee success.
              </p>
            </aside>
          </div>
        </article>

        {/* Founder 2 */}
        <article
          aria-labelledby="founder-nora-name"
          className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
        >
          {/* Text Content */}
          <div className="order-2 md:order-1 max-w-xl mx-auto md:mx-0 px-2 sm:px-0">
            <p
              id="founder-nora-name"
              className={paragraphClasses}
              aria-label="Information about Nora Jain's role and background"
            >
              <strong>Nora Jain</strong> is Co-Founder and COO of Gourmet Chefs,
              LLC and Tabla Franchise LLC. With a Master&apos;s in Structural
              Engineering from Arizona State University, she blends technical
              expertise with culinary passion.
            </p>
          </div>

          {/* Image with overlay */}
          <figure className="relative rounded-lg overflow-hidden shadow-lg max-w-lg mx-auto md:mx-0 w-full order-1 md:order-2">
            <Image
              width={500}
              height={400}
              src="/shared/NoraJain.webp"
              alt="Portrait of Nora Jain, Co-Founder and President of Tabla"
              className="object-cover w-full"
              priority
            />
            <figcaption
              className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/90 via-black/60 to-transparent backdrop-blur-sm px-6 sm:px-8 py-5 sm:py-6 rounded-b-lg"
            >
              <h3 className="text-white text-2xl sm:text-3xl font-semibold">
                Nora Jain
              </h3>
              <p className="text-gray-300 uppercase text-xs sm:text-sm tracking-wider mt-1">
                Co-Founder &amp; President
              </p>
            </figcaption>
          </figure>
        </article>
      </div>
    </section>
  );
}
