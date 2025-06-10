"use client"

import { useRouter } from "next/navigation";
import Image from "next/image";
import { Mail } from "lucide-react";
import { FaUtensils, FaPepperHot, FaStar, FaStoreAlt, FaHandsHelping, FaChartLine } from "react-icons/fa";
import Head from "next/head";

const features = [
  {
    icon: <FaUtensils className="text-red-500 text-3xl mb-4" aria-hidden="true" />,
    title: "Chef-Independent Operations",
    desc: "Simplified, standardized recipes ensure consistent quality without relying on a head chef.",
    image: "/Mission/chef2.webp",
  },
  {
    icon: <FaPepperHot className="text-red-500 text-3xl mb-4" aria-hidden="true" />,
    title: "Authentic Indian Cuisine",
    desc: "A menu crafted with genuine Indian spices and flavors, offering a true taste of India.",
    image: "/Mission/casual.webp",
  },
  {
    icon: <FaStar className="text-red-500 text-3xl mb-4" aria-hidden="true" />,
    title: "Established Brand",
    desc: "A trusted name in Indian cuisine with a track record of successful locations.",
    image: "/Mission/build2.webp",
  },
  {
    icon: <FaStoreAlt className="text-red-500 text-3xl mb-4" aria-hidden="true" />,
    title: "Diverse Ownership Models",
    desc: "Choose between full-service Fine Dining or Fast Casual to match your market and vision.",
    image: "/Mission/3.webp",
  },
  {
    icon: <FaHandsHelping className="text-red-500 text-3xl mb-4" aria-hidden="true" />,
    title: "Comprehensive Support System",
    desc: "Assistance in training, operations, marketing, and management for your success.",
    image: "/Investment/support.webp",
  },
  {
    icon: <FaChartLine className="text-red-500 text-3xl mb-4" aria-hidden="true" />,
    title: "Proven Business Model",
    desc: "Proven success with restaurants operating in Florida, Texas, Chicago, and expanding to additional locations soon.",
    image: "/About/map.png",
  },
];

export default function Home() {
  const router = useRouter();

  const goToForm = () => {
    router.push("/contactUs");
  };

  return (
    <>
      <Head>
        <title>Why Choose Tabla Franchise | Proven Restaurant Model</title>
        <link rel="canonical" href="https://www.tablafranchise.com/why-choose-us/" />
        <meta
          name="description"
          content="Discover why investors trust Tabla Franchise—support, training, and a successful food business model. Partner with us today!"
        />
        <meta
          name="keywords"
          content="Profitable food franchise opportunities, Why invest in a food franchise, Benefits of owning a food franchise"
        />
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Why Choose Tabla Franchise | Proven Restaurant Model",
              "alternateName": "Tabla Franchise",
              "url": "https://www.tablafranchise.com/why-choose-us/",
              "logo": "https://www.tablafranchise.com/shared/logo-new.svg",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+1 (689) 698-9212",
                "contactType": "customer service",
                "areaServed": "US",
              },
              "sameAs": [
                "https://www.facebook.com/Tablacuisine",
                "https://x.com/tablacuisine",
                "https://www.instagram.com/tablacuisine/",
                "https://www.youtube.com/@Tablacuisine",
              ],
            }),
          }}
        />
        {/* Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Why Choose Tabla Franchise | Proven Restaurant Model",
              "image": "",
              "@id": "https://www.tablafranchise.com/why-choose-us/#localbusiness",
              "url": "https://www.tablafranchise.com/why-choose-us/",
              "telephone": "+1 (689) 698-9212",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "5829 Grand National Drive",
                "addressLocality": "Orlando",
                "addressRegion": "FL",
                "postalCode": "32819",
                "addressCountry": "US",
              },
              "sameAs": [
                "https://www.facebook.com/Tablacuisine",
                "https://www.instagram.com/tablacuisine/#",
                "https://www.youtube.com/@Tablacuisine",
                "https://x.com/tablacuisine",
              ],
            }),
          }}
        />
      </Head>

      <main className="min-h-screen bg-white text-gray-800 font-sans">
        <section
        className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
        aria-label="Hero section with contact invitation"
        role="region"
      >
        <div className="absolute inset-0">
          <Image
            src="/FineDine/Crousel/03.webp"
            alt="Dining area with elegant setup"
            fill
            className="object-cover object-center brightness-75"
            priority
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80"
            aria-hidden="true"
          />
        </div>

        {/* Main Content */}
        <div className="relative z-10 max-w-7xl w-full px-1 md:px-12 grid grid-cols-1 md:grid-cols-2 items-center gap-16 py-24">
          <div className="max-w-3xl mx-auto text-center px-4 sm:px-0">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight relative inline-block">
              We&apos;re Here to Help
              <span className="block w-24 h-1 bg-white rounded-full mt-3 mx-auto shadow-md" />
            </h1>

            <p className="mt-8 text-lg md:text-xl text-gray-200 font-medium leading-relaxed tracking-wide max-w-xl mx-auto">
              Have a question about our menu, reservations, franchise, or events? Our team at Tabla is happy to assist. Call us, message us, or stop by — we&apos;re always here to help you enjoy the best dining experience.
            </p>

            <div className="mt-10">
              <button
                onClick={goToForm}
                type="button"
                className="inline-flex items-center justify-center gap-3 bg-[#7D0C0C] hover:bg-[#5a0909] text-white px-14 py-4 rounded-full text-lg font-semibold shadow-xl transition-transform duration-300 ease-in-out hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
                aria-label="Contact Tabla team"
              >
                <Mail className="w-6 h-6" aria-hidden="true" />
                Contact Us
              </button>
            </div>
          </div>

          <div
            className="relative flex justify-center items-center sm:flex"
            aria-hidden="true"
          >
            {/* Main Image - always visible */}
            <div className="relative w-72 h-72 md:w-96 md:h-96 overflow-hidden shadow-2xl border-[6px] border-white/10 rounded-3xl">
              <Image
                src="/FineDine/Crousel/01.webp"
                alt="Restaurant interior"
                fill
                className="object-cover object-center rounded-3xl"
                priority
              />
            </div>

            {/* Top Right Smaller Image - hidden on mobile */}
            <div className="hidden sm:absolute -top-8 -right-8 w-28 h-28 overflow-hidden border-4 border-white shadow-xl rounded-2xl">
              <Image
                src="/shared/winter01.webp"
                alt="Dish with spices and garnish"
                fill
                className="object-cover object-center rounded-2xl"
              />
            </div>

            {/* Bottom Left Smaller Image - hidden on mobile */}
            <div className="hidden sm:absolute -bottom-8 -left-8 w-24 h-24 overflow-hidden border-4 border-white shadow-xl rounded-2xl">
              <Image
                src="/shared/winter02.webp"
                alt="Plated Indian dish"
                fill
                className="object-cover object-center rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>


        {/* Why Choose Tabla Section */}
        <section
          className="py-20 px-6 bg-gradient-to-b from-white to-gray-100"
          aria-labelledby="why-choose-tabla-heading"
          role="region"
        >
          <div className="text-center max-w-4xl mx-auto mb-16 relative">
            <h2
              id="why-choose-tabla-heading"
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight leading-snug relative inline-block"
            >
              Experience the <span className="text-[#7D0C0C]">Tabla</span> Advantage
              <span
                className="absolute left-1/2 -bottom-3 w-40 h-1.5 bg-gradient-to-r from-red-500 via-yellow-400 to-red-500 rounded-full shadow-lg transform -translate-x-1/2"
                aria-hidden="true"
              />
            </h2>
            <p className="mt-8 text-lg sm:text-xl md:text-2xl text-gray-700 font-semibold max-w-3xl mx-auto leading-relaxed">
              Join a legacy of excellence where{" "}
              <span className="text-black font-bold">flavor</span>,{" "}
              <span className="text-black font-bold">culture</span>, and{" "}
              <span className="text-black font-bold">innovation</span> unite to deliver
              an unmatched franchise experience.
            </p>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto"
            role="list"
            aria-label="Tabla features"
          >
            {features.map((item, i) => (
              <article
                key={i}
                tabIndex={0}
                role="listitem"
                aria-labelledby={`feature-title-${i}`}
                aria-describedby={`feature-desc-${i}`}
                className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer flex flex-col overflow-hidden group"
              >
                <div className="relative h-56">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    priority={false}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300 rounded-t-3xl"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3
                    id={`feature-title-${i}`}
                    className="text-2xl font-extrabold text-gray-900 mb-3"
                  >
                    {item.title}
                  </h3>
                  <p
                    id={`feature-desc-${i}`}
                    className="text-gray-700 text-base flex-grow leading-relaxed"
                  >
                    {item.desc}
                  </p>
                  <button
                    onClick={goToForm}
                    className="mt-6 self-start inline-flex items-center gap-2 font-semibold text-[#7D0C0C] hover:text-red-600 transition-colors"
                    aria-label={`Learn more about ${item.title}`}
                  >
                    Learn More
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* E2 Visa Franchise Opportunity */}
        <section
          className="relative overflow-hidden py-20 px-6 sm:py-24 sm:px-10 md:px-20 bg-gray-900 text-gray-100"
          aria-label="E2 Visa Franchise opportunity"
          role="region"
        >
          <div className="absolute inset-0 z-0">
            <Image
              src="/shared/watercolor.webp"
              alt=""
              aria-hidden="true"
              fill
              className="object-cover brightness-50"
              priority={false}
            />
            <div className="absolute inset-0 bg-black opacity-50" aria-hidden="true" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-16">
            <div className="bg-gray-800 bg-opacity-80 rounded-3xl p-8 sm:p-10 md:p-12 shadow-2xl space-y-6 sm:space-y-8">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
                Franchise with{" "}
                <span className="text-red-600">Tabla</span>
                <br />
                &amp; Unlock Your{" "}
                <span
                  className="text-yellow-400 underline decoration-yellow-400 decoration-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-yellow-400 rounded"
                  tabIndex={0}
                >
                  E2 Visa
                </span>{" "}
                Path
              </h2>
              <p className="text-base sm:text-lg md:text-xl leading-relaxed text-gray-300 max-w-full sm:max-w-lg">
                Invest in more than a restaurant — invest in your future. Tabla offers
                a powerful platform for qualified investors to pursue the{" "}
                <span className="text-red-600 font-semibold">E2 Visa</span>, helping
                you and your family build a life in the U.S. through a proven business
                model.
              </p>

              <button
                onClick={goToForm}
                type="button"
                className="inline-flex items-center gap-3 bg-red-700 hover:bg-red-800 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold shadow-lg transition-transform duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                aria-label="Explore Tabla franchise and E2 Visa opportunity"
              >
                Explore Franchise
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 sm:h-6 sm:w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            <div
              className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-700 max-w-full w-full sm:w-[450px] md:w-full mx-auto"
              aria-label="Tabla franchise opportunity image"
            >
              <Image
                src="/shared/flight.webp"
                alt="Tabla Franchise Opportunity"
                width={800}
                height={450}
                className="rounded-3xl object-cover"
                priority={false}
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 80vw, 800px"
              />
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section
          className="relative bg-gradient-to-br from-[#0e0e0e] via-[#1a1a1a] to-[#2b2b2b] py-28 px-6 text-white overflow-hidden font-sans"
          aria-label="Final call to action to become a Tabla franchise partner"
          role="region"
        >
          <div
            className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-yellow-500 opacity-10 blur-[150px] rounded-full"
            aria-hidden="true"
          ></div>
          <div
            className="absolute bottom-0 -right-32 w-[400px] h-[400px] bg-red-600 opacity-10 blur-[140px] rounded-full"
            aria-hidden="true"
          ></div>

          <div className="relative z-10 max-w-5xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 tracking-tight">
              Take the Leap with{" "}
              <span className="text-yellow-400 drop-shadow-lg">Tabla</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
              Partner with a brand that&apos;s redefining dining across America. Join our
              journey and bring Tabla&apos;s signature experience to your city.
            </p>
            <button
              onClick={goToForm}
              type="button"
              className="inline-flex items-center gap-3 bg-[#7D0C0C] text-white hover:bg-red-800 font-bold text-base md:text-lg py-4 px-10 rounded-full shadow-2xl hover:scale-105 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
              aria-label="Become a Tabla franchise partner"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 12H8m8 0l-4-4m4 4l-4 4" />
              </svg>
              Become a Franchise Partner
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
