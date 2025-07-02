
import Image from "next/image";
import Values from "../../../components/mission/Values/page";
import MissionSchemaData from "../../../components/mission/Schema/page";
import CalltoAction from "../../../components/mission/CTA/page";
import Link from "next/link";
import { Metadata } from "next";

const focusItems = [
  {
    title: "Genuine and Fresh",
    desc: "Our very own authentic Indian spices are combined with real ingredients to give you an authentic taste experience in every bite.",
    image: "/Mission/fresh.webp",
    bg: "#0C2340",
    icon: "🥗",
    label: "Food Quality",
  },
  {
    title: "Consistent and Dependable",
    desc: "We deliver great taste, quality, and service - EVERY time.",
    image: "/Mission/service.webp",
    bg: "#1D3557",
    icon: "🛎️",
    label: "Service",
  },
  {
    title: "Value",
    desc: "You get generous portions and great quality for just the right price.",
    image: "/About/plate.webp",
    bg: "#003049",
    icon: "💰",
    label: "Affordability",
  },
  {
    title: "A Memorable Experience",
    desc: "Food and ambiance - every experience at Tabla is memorable.",
    image: "/Mission/memory.webp",
    bg: "#14213D",
    icon: "🎉",
    label: "Ambience",
  },
];
export default function Mission() {
  return (
    <>
<div className="max-w-full mx-auto space-y-20 sm:space-y-24 font-sans bg-gradient-to-b from-gray-50 to-gray-100">
{/* Hero Section */}
<MissionSchemaData/>
<section
          className="relative overflow-hidden py-12 px-4 sm:py-16 sm:px-6 md:py-20 md:px-12 bg-gray-700 shadow-lg text-gray-200 min-h-[100vh] flex items-center"
          style={{
            backgroundImage: "url('/FineDine/Crousel/01.webp')",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "cover",
            backgroundBlendMode: "multiply",
          }}
          aria-label="Hero section showcasing the Tabla experience and invitation to join franchise"
          role="region"
        >
          {/* Dark blurred blobs */}
          <div
            className="absolute -top-16 -left-16 w-36 h-36 sm:w-56 sm:h-56 bg-gray-800 rounded-full opacity-40 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute top-28 right-4 w-36 h-36 sm:w-48 sm:h-48 bg-gray-700 rounded-full opacity-30 blur-2xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 w-56 h-56 sm:w-80 sm:h-80 bg-gray-800 rounded-full opacity-20 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-16 relative z-10 w-full">
            {/* Left Text Content */}
            <div className="flex-1 max-w-full md:max-w-md space-y-6 text-center md:text-left">
           <h2 className="text-center md:text-left text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white mb-6">
  Bring the{" "}
  <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#7D0C0C] via-[#B91C1C] to-[#F87171]">
    Tabla Experience
    <span className="absolute -bottom-1 left-0 w-full h-1 bg-yellow-400 rounded-full"></span>
  </span>{" "}
  to Your City
</h2>


            <p className="text-gray-200 text-base sm:text-lg md:text-xl leading-relaxed max-w-xl mx-auto md:mx-0 font-medium tracking-wide">
  Become part of a thriving{" "}
  <span className="text-yellow-400 font-semibold">fine dining legacy</span> — built on a proven model, reliable support, and a flavorful menu that keeps guests coming back.
  <br className="hidden sm:block" />
  <span className="block mt-2">Explore our franchise opportunities today.</span>
</p>


              <div className="flex justify-center md:justify-start items-center gap-4">
                <Link
  href="/contact"
  aria-label="Join Tabla franchise"
  className="bg-[#7D0C0C] text-white cursor-pointer px-6 py-3 rounded-full text-lg font-semibold hover:bg-red-600 transition-shadow shadow-md flex items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
>
  Join Us <span aria-hidden="true">&rarr;</span>
</Link>
              </div>

              <hr className="border-gray-700 my-6" />

              <p className="text-sm text-gray-400 mb-2">Recognized and Awarded by</p>

              <div
                className="flex flex-wrap justify-center md:justify-start items-center gap-6"
                aria-label="Awards and recognitions logos"
                role="list"
              >
                {[
                  "image-4.webp",
                  "image-3.webp",
                  "image-2.webp",
                  "image-4.webp",
                  "image-2.webp",
                ].map((img, i) => (
                  <Image
                    key={i}
                    src={`/shared/${img}`}
                    alt={`Tabla Restaurant Franchise ${i + 1}`}
                    width={60}
                    height={20}
                    className="object-contain grayscale hover:grayscale-0 transition"
                    role="listitem"
                    loading="lazy"
                  />
                ))}
              </div>
            </div>

            {/* Right Images */}
            <div className="flex-1 max-w-full md:max-w-xl flex flex-col gap-6 w-full">
              {["/Mission/1.webp", "/Mission/02.webp"].map((src, i) => (
                <Image
                  key={i}
                  src={src}
                  alt={`Tabla Franchise ${i + 1}`}
                  width={600}
                  height={256}
                  className="rounded-xl shadow-lg object-cover w-full h-48 sm:h-56 md:h-64"
                  priority={false}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="lazy"
                />
              ))}
            </div>
          </div>
</section>
 {/* Focus Section */}
<section
          className="relative px-4 sm:px-8 md:px-20 bg-[#F9FAFB] rounded-3xl shadow-xl overflow-hidden"
          aria-labelledby="focus-section-title"
          role="region"
        >
          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="text-center mb-16 md:mb-20">
              <h2
  id="focus-section-title"
  className="text-center text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-gray-900 mb-12 relative"
>
  <span className="inline-block relative z-10">
    Our <span className="text-[#7D0C0C]">Focus</span>
  </span>

  {/* Decorative underline */}
  <span
    aria-hidden="true"
    className="absolute left-1/2 -bottom-4 transform -translate-x-1/2 w-32 h-1 rounded-full bg-gradient-to-r from-[#7D0C0C] via-[#B8322F] to-[#FBBF24] shadow-md"
  />
</h2>
<p className="text-lg sm:text-xl font-medium text-gray-700 max-w-3xl mx-auto text-center leading-relaxed tracking-wide px-4 sm:px-0">
  <span className="inline-block px-3 py-1 bg-gradient-to-r from-[#FFF7ED] to-[#FEF3C7] text-[#7D0C0C] rounded-full shadow-sm">
    Core priorities
  </span>{' '}
  that shape every guest’s experience with passion, precision, and consistency.
</p>
</div>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12"
              role="list"
              aria-label="Core focus priorities"
            >
              {focusItems.map((item, idx) => (
                <article
                  key={idx}
                  tabIndex={0}
                  role="listitem"
                  aria-labelledby={`focus-title-${idx}`}
                  aria-describedby={`focus-desc-${idx}`}
                  className="relative rounded-3xl bg-white shadow-lg border border-gray-200 overflow-hidden cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#7D0C0C] transition duration-300 hover:shadow-2xl hover:scale-[1.04]"
                >
                  {/* Icon Circle */}
                  <div
                    className="absolute -top-8 left-8 bg-gradient-to-tr from-[#7D0C0C] to-[#B23232] text-white w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center text-2xl sm:text-3xl rounded-full shadow-lg ring-4 ring-white transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </div>

                  {/* Image with gradient overlay */}
                  <div className="relative h-40 sm:h-48 overflow-hidden rounded-t-3xl">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={400}
                      height={192}
                      className="w-full h-full object-cover transition-transform duration-500 ease-in-out hover:scale-105"
                      priority={false}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                  </div>

                  {/* Text Content */}
                  <div className="pt-16 px-6 pb-8 text-center space-y-4">
  <p
    id={`focus-label-${idx}`}
    className="inline-block bg-gradient-to-r from-yellow-200 to-orange-100 text-[#7D0C0C] text-xs font-semibold uppercase tracking-widest px-4 py-1 rounded-full shadow-md"
  >
    {item.label}
  </p>

  <h3
    id={`focus-title-${idx}`}
    className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight tracking-tight"
  >
    {item.title}
  </h3>

  <p
    id={`focus-desc-${idx}`}
    className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-xs sm:max-w-sm mx-auto"
  >
    {item.desc}
  </p>
</div>

                </article>
              ))}
            </div>
          </div>
</section>
{/* Core Values Carousel Section */}
<Values/>
{/* CTA Section */}
<CalltoAction/>
      </div>
    </>
  );
}
export const metadata:Metadata = {
  title: 'Our Mission – Tabla Franchise',
  description:
    'At Tabla Franchise, our mission is to bring authentic Indian cuisine to communities across the USA while empowering entrepreneurs through successful restaurant franchise opportunities.',
  keywords: ['mission tabla franchise'],
  alternates: {
    canonical: 'https://www.tablafranchise.com/about-us/Mission',
  },
  openGraph: {
    title: 'Our Mission – Tabla Franchise',
    description:
      'Discover Tabla Franchise\'s mission to bring rich Indian flavors to the nation and empower restaurateurs.',
    url: 'https://www.tablafranchise.com/about-us/Mission',
    type: 'website',
    images: [
      {
        url: 'https://www.tablafranchise.com/shared/logo-new.svg',
        width: 800,
        height: 600,
        alt: 'Tabla Franchise Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Mission – Tabla Franchise',
    description:
      'Bringing authentic Indian food to communities across America with our visionary franchise model.',
    images: ['https://www.tablafranchise.com/shared/logo-new.svg'],
  },
};
