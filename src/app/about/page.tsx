import Image from "next/image";
import Story from "../../components/about/Story/page";
import Vision from "../../components/about/Vision/page";
import Timeline from "../../components/about/Timeline/page";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Get to Know Tabla Franchise",
  description:
    "Learn how Tabla Franchise is redefining Indian dining with innovation, quality, and proven success. Discover our story today.",
  keywords: [
    "Tabla restaurant franchise",
    "Tabla Indian food franchise",
    "Invest in Tabla franchise USA",
    "Tabla fine dining franchise opportunity",
  ],
  alternates: {
    canonical: "https://www.tablafranchise.com/about",
  },
  openGraph: {
    title: "About Us | Get to Know Tabla Franchise",
    description:
      "Learn how Tabla Franchise is redefining Indian dining with innovation, quality, and proven success. Discover our story today.",
    url: "https://www.tablafranchise.com/about-us",
    type: "website",
    images: [
      {
        url: "https://www.tablafranchise.com/shared/logo-new.svg",
        width: 1200,
        height: 630,
        alt: "Tabla Franchise Logo",
      },
    ],
  },
  robots: "index, follow",
};

const images = [
  { src: "/About/Lake-Nona.webp", alt: "Lake Nona location of Tabla restaurant" },
  { src: "/Investment/finedine.webp", alt: "Fine Dining at Tabla" },
  { src: "/Investment/investment-banner.webp", alt: "Investment opportunity banner for Tabla" },
  { src: "/About/Winter-Park.webp", alt: "Winter Park location of Tabla restaurant" },
  { src: "/FineDine/Crousel/05.webp", alt: "Fine dining setup at Tabla" },
  { src: "/FineDine/Crousel/03.webp", alt: "Dishes served at Tabla restaurant" },
];

const founders = [
  {
    name: "Anshu Jain",
    role: "Founder & CEO",
    title: "grow the Tabla franchise with bold vision",
    image: "shared/Anshujain.png",
    bio: `Anshu Jain has been learning, innovating, and leading for over 25 years. 
          As a co-founder of Stealth Management Group, Anshu owns and manages multiple hotels and businesses all over the country.
          Envisioning a nationwide presence for Tabla, Nora began working with franchise development companies and regulators in 2023 to register as a nationwide franchisor.`,
  },
  {
    name: "Nora Jain",
    role: "Co-Founder & President",
    title: "shape the future of Tabla’s identity",
    image: "shared/Norajain.png",
    bio: `Nora Jain is the Co-Founder and COO of Gourmet Chefs, LLC and Tabla Franchise LLC., 
          and the visionary behind the Tabla Restaurant Brand. With a master's degree in Structural Engineering 
          from Arizona State University, Nora combines her technical expertise with a deep passion for the culinary arts.`,
  },
];

export default function Aboutus() {
  return (
    <main className="bg-white text-black overflow-x-hidden font-sans">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0e0e0e] via-[#1a1a1a] to-[#111] text-white py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 overflow-hidden shadow-2xl min-h-screen max-w-full">
        <div className="absolute inset-0">
          <Image
            src="/About/orlando.webp"
            alt="Ambience of Tabla restaurant in Orlando"
            className="w-full h-full object-cover opacity-10"
            fill
            priority={false}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center xl:mt-10">
          {/* Text Content */}
          <div className="max-w-xl mx-auto md:mx-0 px-4 sm:px-0">
            <h1 className="text-4xl sm:text-5xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-6 sm:mb-8 max-w-4xl mx-auto text-center md:text-left">
              Let’s Know <span className="text-[#7D0C0C]">Tabla</span>
              <span className="block mt-2 w-24 h-1 bg-[#7D0C0C] rounded-full mx-auto md:mx-0"></span>
            </h1>

            <p className="text-gray-400 text-base sm:text-lg md:text-lg mb-8 leading-relaxed max-w-3xl mx-auto md:mx-0 text-center md:text-left font-light tracking-wide">
              Tabla Indian Restaurant isn’t just about food — it’s about bringing people together over the rich, vibrant flavors of India.
            </p>

            <ul className="space-y-8 mt-10 text-gray-100 max-w-4xl mx-auto px-4 sm:px-0">
              {[ 
                "What started in 2008 as a family-run restaurant in Orlando by Anshu and Nora Jain has grown into a beloved name across the U.S. Known for its flavorful Indian, Indo-Chinese, and Thai dishes.",
                "Tabla mixes tradition with creativity in every bite. From comforting curries to fusion street food, Tabla serves up something for everyone."
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-2 w-3 h-3 rounded-full bg-gradient-to-br from-[#7D0C0C] to-yellow-400 shadow-md"></div>
                  <p className="text-lg sm:text-xl leading-relaxed font-medium text-white">{text}</p>
                </li>
              ))}
            </ul>

            <a
              href="#founders"
              className="inline-flex items-center gap-3 bg-[#7D0C0C] hover:bg-red-700 text-white px-6 py-3 rounded-full font-semibold transition-all shadow-lg text-lg sm:text-base mx-auto md:mx-0 mt-8"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
              Get Started
            </a>
          </div>

          {/* Image Collage */}
          <div className="hidden md:grid grid-cols-2 sm:grid-cols-3 gap-6 lg:gap-8 relative">
            {images.map((image, i) => (
              <div
                key={i}
                className="relative rounded-2xl overflow-hidden shadow-xl transform transition-transform duration-300 ease-in-out hover:scale-105"
              >
                <Image
                  src={image.src}
                  alt="franchise about us "
                  className="w-full h-full object-cover rounded-2xl"
                  width={300}
                  height={300}
                  priority={false}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <Story />

      {/* Founders Section */}
      <section id="founders" className="max-w-8xl mx-auto px-6 sm:px-10 lg:px-32 py-20 bg-gray-50 text-gray-900 font-sans">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-center text-[#7D0C0C] mb-12 sm:mb-16 tracking-tight leading-tight relative">
          <span className="relative z-10">Our Founders</span>
          <span className="absolute left-1/2 transform -translate-x-1/2 bottom-0 w-16 h-1 bg-[#7D0C0C] rounded-full mb-1"></span>
        </h2>

        <div className="flex flex-col gap-20">
          {founders.map((founder) => (
            <article
              key={founder.name}
              className="flex flex-col md:flex-row items-center bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-10 md:p-16"
            >
              <div className="flex-shrink-0 w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden border-4 border-[#7D0C0C] shadow-lg mb-8 md:mb-0 md:mr-16">
                <Image
                  src={`/${founder.image}`}
                  alt={`Photo of ${founder.name}, ${founder.role}`}
                  width={208}
                  height={208}
                  className="object-cover w-full h-full"
                  priority={false}
                />
              </div>

              <div className="flex flex-col justify-center max-w-4xl">
                <span className="inline-block bg-[#7D0C0C] text-white uppercase text-xs md:text-sm font-semibold tracking-widest rounded-full px-6 py-2 mb-6 shadow-sm select-none max-w-max">
                  {founder.role}
                </span>

                <h3 className="text-3xl md:text-5xl font-extrabold mb-4 text-[#4b0404] leading-tight">
                  I’m <span className=" decoration-red-600">{founder.name}</span>
                </h3>

                <p className="text-lg sm:text-xl md:text-2xl font-semibold text-[#7D0C0C] tracking-tight mb-8 text-center md:text-left">
                  Here to <span className=" decoration-yellow-400">{founder.title}</span>
                </p>

                <blockquote className="bg-gray-50 border-l-4 border-[#7D0C0C] p-6 rounded-xl shadow-sm max-w-3xl mx-auto text-gray-700 text-base md:text-lg font-medium leading-relaxed">
                  {founder.bio}
                </blockquote>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <Timeline />

      {/* Vision Section */}
      <Vision />
    </main>
  );
}
