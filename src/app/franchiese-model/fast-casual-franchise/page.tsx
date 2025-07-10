
import Image from "next/image";
import SchemaData from "../../../components/fastcasual-franchise/Schema/Schema";
import { Mail } from "lucide-react";
import Link from "next/link";
import Chooseus from "../../../components/fastcasual-franchise/Choose-us/Chooseus";
import FastCasualFeatureSection from "../../../components/fastcasual-franchise/FastSection/FastSection";
import Head from "next/head";
import FastCasualSection from "../../../components/fastcasual-franchise/whyTabla/whyTabla";
import MenuHighlightSection from "../../../components/fastcasual-franchise/Menu/Menu";
import FAQHandbook from "../../../components/fastcasual-franchise/faq";
import CallToAction from "../../../components/fastcasual-franchise/CallToAction/Cat";
import { Metadata } from "next";
const images = [
  "/FastCasual/fc-1.webp",
  "/FastCasual/fc-2.webp",
  "/FastCasual/fc-3.webp",
  "/FastCasual/fc-4.webp",
  "/FastCasual/fc-5.webp",
  "/FastCasual/fc-6.webp",
  "/FastCasual/fc-7.webp",
  "/FastCasual/fc-8.webp",
];
export default function TablaFranchisePage() {
  return (
    <>
    {/* <Head>
      <SchemaData/>
    </Head> */}
    <main className="min-h-screen bg-gray-200 text-gray-900 font-sans">
      {/* Hero Section */}
       <div
        className="relative min-h-screen bg-cover bg-center flex flex-col items-center justify-center px-6 py-24"
        style={{ backgroundImage: "url('/FastCasual/banner-image.webp')" }}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A2B44]/60 via-[#0f1c29]/50 to-transparent mix-blend-overlay pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center text-white px-6 md:px-0">
          <h1
            className="text-3xl sm:text-2xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight bg-clip-text text-transparent"
            style={{
              fontFamily: "'Playfair Display', serif",
              background:
                "linear-gradient(90deg, #b88a00 0%, #f0c419 25%, #ffd54f 50%, #b88a00 75%, #f0c419 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "0 2px 6px rgba(184, 138, 0, 0.8)",
            }}
          >
            Indian Fast Casual Franchise{" "}
            <span className="text-[#FF7A00]">Own a Trending Food Business in the USA</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed max-w-lg mx-auto text-gray-200">
            Provide an informal setting for lovers of Indian and Asian cuisine in your
            community. For entrepreneurs, Tabla is providing a fast-casual franchise
            opportunity to serve them authentic, flavorful, and fresh Indian food.
          </p>

          {/* CTA Button */}
          <Link
            href="/contact"
            className="mt-8 bg-[#7D0C0C] px-6 py-3 rounded-full flex items-center justify-center gap-2 cursor-pointer font-semibold hover:bg-[#5a0808] transition mx-auto text-white"
            aria-label="Contact Us"
          >
            <Mail className="w-5 h-5" aria-hidden="true" />
            Contact Us
          </Link>

          {/* Image Grid with Hover Effects */}
          <div className="mt-20 justify-center space-x-[-50px] hidden md:flex">
            {images.map((src, idx) => {
              const rotationDegrees = [-10, -5, 5, 0, 5, -5, 10, -7];
              return (
                <div
                  key={idx}
                  className="w-44 h-56 overflow-hidden rounded-lg shadow-lg border-4 border-white bg-white transition-transform duration-300 ease-in-out relative hover:rotate-0 hover:-translate-y-5 hover:scale-110 hover:z-50"
                  style={{
                    transform: `rotate(${rotationDegrees[idx]}deg)`,
                    zIndex: images.length - idx,
                  }}
                >
                  <Image
                    src={src}
                    alt={`property image ${idx + 1}`}
                    fill
                    className="object-cover transition-transform duration-300 ease-in-out"
                    sizes="176px"
                    priority={idx < 2}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
{/* Why Choose Tabla Section */}
 <Chooseus/>
 {/* Fast Casual Section */}
<FastCasualFeatureSection/>
{/* {new section} */}
<FastCasualSection/>
{/* {menu section} */}
<MenuHighlightSection/>
{/* Franchise Video Call to Action Section */}
<CallToAction/>
{/* FAQ Section */}
<FAQHandbook/>
</main>
    </>
  );
}
{/* meta data */}
export const metadata:Metadata = {
  title: 'Fast Casual Restaurant Franchise in USA',
  description:
    'Invest in a Fast Casual Restaurant Franchise in USA with Tabla. Low risk, high reward—perfect for modern food entrepreneurs',
  keywords: [
    'fast casual restaurant franchise',
    'fast casual franchises',
    'best fast casual franchises',
    'fast casual franchise opportunities',
    'fast casual asian franchise',
  ],
  alternates: {
    canonical: 'https://www.tablafranchise.com/franchiese-model/fast-casual-franchise',
  },
  openGraph: {
    title: 'Fast Casual Restaurant Franchise | Tabla Franchise',
    description:
      'Invest in a fast casual concept with Tabla Franchise. Low risk, high reward—perfect for modern food entrepreneurs!',
    url: 'https://www.tablafranchise.com/franchiese-model/fast-casual-franchise',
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
    title: 'Fast Casual Restaurant Franchise | Tabla Franchise',
    description:
      'Explore a scalable and modern food business model with Tabla’s fast casual franchise opportunity.',
    images: ['https://www.tablafranchise.com/shared/logo-new.svg'],
  },
};