"use client";

import Image from "next/image";

export default function Founders() {
  const paragraphClasses =
    "text-base sm:text-lg md:text-xl leading-relaxed tracking-wide font-serif text-gray-800";

  return (
    <section
      id="founders"
      className="bg-gray-50 py-16"
      aria-labelledby="founders-heading"
      role="region"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-20">
        <h2
          id="founders-heading"
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-8 relative inline-block tracking-wide"
        >
          Meet Our Founders
          <span
            className="block w-32 h-1 rounded-full mt-4
             bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-500
             shadow-md"
            aria-hidden="true"
          />
        </h2>

        {/* Founder 1 */}
        <article
          aria-labelledby="founder-anshu-name"
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          {/* Image with overlay */}
          <figure className="relative rounded-lg overflow-hidden shadow-lg max-w-lg mx-auto md:mx-0 w-full">
            <Image
              width={600}
              height={600}
              src="/shared/AnshuJain.webp"
              alt="Portrait of Anshu Jain"
              className="object-cover w-full h-full"
              priority
            />
            <figcaption
              className="
                absolute bottom-0 left-0 w-full
                bg-gradient-to-t from-black/90 via-black/60 to-transparent
                backdrop-blur-sm
                px-6 sm:px-8 py-5 sm:py-6
                rounded-b-lg
                "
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
              <strong>Anshu Jain,</strong> who graduated from Ohio State University&apos;s esteemed
              Fisher College of Business, is an entrepreneur with more than 25
              years of experience in the hospitality industry. Anshu Jain co-founded
              both Stealth Management Group and Tabla by uniquely blending strong
              business acumen along with a very passionate love for authentic Indian
              cuisine.
            </p>

            <aside
              className="relative text-base sm:text-lg leading-relaxed tracking-wide p-5 border-l-4 border-[#7D0C0C] pl-5 italic bg-yellow-50 rounded-md shadow-sm pb-8"
              aria-label="About Anshu Jain&apos;s business growth"
            >
              <p className={`${paragraphClasses} italic`}>
                “What started as a single restaurant in 2008 has grown into a franchise
                in his able hands. Anshu leads the national roll-out of Tabla today,
                attempting to extend the richness of Indian flavors to communities
                around the U.S., supporting the success and growth of franchisees
                through work alongside them.”
              </p>
            </aside>
          </div>
        </article>

        {/* Founder 2 */}
        <article
          aria-labelledby="founder-nora-name"
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          {/* Text Content */}
          <div className="order-2 md:order-1 max-w-xl mx-auto md:mx-0 px-2 sm:px-0">
            <p
              id="founder-nora-name"
              className={paragraphClasses}
              aria-label="About Nora Jain's role and background"
            >
              <strong>Nora Jain</strong> is the Co-Founder and COO of Gourmet Chefs, LLC and Tabla Franchise LLC., and the visionary behind the Tabla Restaurant Brand. With a Master's degree in Structural Engineering from Arizona State University, Nora combines her technical expertise with a deep passion for the culinary arts.
            </p>
          </div>

          {/* Image with overlay */}
          <figure className="relative rounded-lg overflow-hidden shadow-lg max-w-lg mx-auto md:mx-0 w-full order-1 md:order-2">
            <Image
              width={600}
              height={600}
              src="/shared/NoraJain.webp"
              alt="Portrait of Nora Jain"
              className="object-cover w-full h-full"
              priority
            />
            <figcaption
              className="
                absolute bottom-0 left-0 w-full
                bg-gradient-to-t from-black/90 via-black/60 to-transparent
                backdrop-blur-sm
                px-6 sm:px-8 py-5 sm:py-6
                rounded-b-lg
                "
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
