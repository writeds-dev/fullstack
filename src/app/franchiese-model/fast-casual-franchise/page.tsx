<<<<<<< HEAD

import SchemaData from "../../../components/fastcasual-franchise/Schema/Schema";
=======
import Image from "next/image";
>>>>>>> d56fc3d891d7338e18b8e01f5f3d6a7816f19c44
import { Mail } from "lucide-react";
import Link from "next/link";
import Chooseus from "../../../components/fastcasual-franchise/Choose-us/Chooseus";
import FastCasualFeatureSection from "../../../components/fastcasual-franchise/FastSection/FastSection";
import FastCasualSection from "../../../components/fastcasual-franchise/whyTabla/whyTabla";
import MenuHighlightSection from "../../../components/fastcasual-franchise/Menu/Menu";
import FAQHandbook from "../../../components/fastcasual-franchise/faq";
import CallToAction from "../../../components/fastcasual-franchise/CallToAction/Cat";
import Gallery from "@/components/fastcasual-franchise/Gallary/page";
import { Metadata } from "next";
import Image from "next/image";
export default function TablaFranchisePage() {
  return (
    <>
    {/* <Head>
      <SchemaData/>
    </Head> */}
    <main className="min-h-screen bg-gray-200 text-gray-900 font-sans">
      {/* Hero Section */}
      <div className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A]">
  {/* Main content area */}
  <div className="max-w-7xl min-h-[500px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
    {/* Left Section: Text Content */}
    <div className="space-y-6 z-10">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
       Indian Fast Casual Franchise Own a Trending Food <br /> Business in the USA
      </h1>
      <p className="text-lg sm:text-xl text-white">
        Provide an informal setting for lovers of Indian and Asian cuisine in your community. For entrepreneurs, Tabla is providing a fast-casual franchise opportunity to serve them authentic, flavorful, and fresh Indian food.
      </p>

      {/* Contact Us Link */}
      <Link
        href="/contact"
        className="inline-flex items-center gap-3 bg-white text-red-800 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-red-200 hover:text-red-700 transition-all duration-300 ease-in-out"
      >
        <Mail className="text-red-800 transition-all duration-300 ease-in-out hover:text-red-700" />
        Contact Us
      </Link>
    </div>
    
    <div className="relative w-full h-[500px]">
      <Image 
        src="/FineDine/Crousel/04.webp" 
        alt="Modern Indian Fine Dining" 
        layout="fill" 
        objectFit="cover" 
        className="rounded-lg"
      />
    </div>
  </div>
</div>
{/* Why Choose Tabla Section */}
 <Chooseus/>
 {/* Fast Casual Section */}
<FastCasualFeatureSection/>
      {/* gallary */}
      <Gallery/>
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