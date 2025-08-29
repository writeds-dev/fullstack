import Image from "next/image";
import { Mail } from "lucide-react";
import Feature from "../../components/chooseus/Static/StaticFeatures";
import CallToAction from "../../components/chooseus/CallToAction/CallAction";
import Link from "next/link";
import { Metadata } from "next";
import E2VisaSection from "../../components/chooseus/VisaSection/chooseus";

export default function Chooseus() {
  return (
    <>
      <main className="min-h-screen bg-white text-gray-800 font-sans">
        {/* ✅ Hero Section */}
       <div className="bg-gradient-to-r from-black to-black mt-10 py-20 px-8">
  <div className="max-w-screen-xl mx-auto flex items-center justify-between">
    <div className="space-y-6 max-w-lg text-white">
      {/* New Heading */}
      <h1 className="text-5xl font-extrabold tracking-tight leading-tight">
       We&apos;re Here to Help
      </h1>

      {/* New Description */}
      <p className="text-lg lg:text-xl text-gray-300">
        Have a question about our menu, reservations, franchise, or events? Our team at Tabla is happy to assist. Call us, message us, or stop by — we&apos;re always here to help you enjoy the best dining experience.
      </p>

      {/* Updated List */}
   


      {/* Updated Button */}
      <div className="space-x-4 mt-6">
      <Link href="/contact">
        <button className="bg-red-600 text-white cursor-pointer py-3 px-8 rounded-md font-semibold flex items-center space-x-3 transform hover:scale-105 transition-all ease-in-out duration-300">
          <Mail className="h-5 w-5" /> {/* Lucide Icon */}
          <span>Contact Us</span>
        </button>
      </Link>
    </div>
    </div>

    {/* Images */}
  <div className="w-full flex justify-center py-8">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-screen-xl px-6">
    
    {/* Image 1 */}
    <div className="overflow-hidden rounded-xl shadow-xl transform transition-all hover:scale-105 hover:shadow-2xl">
      <Image 
        src="/FineDine/Crousel/0.2.webp"
        width={600}
        height={600}
        alt=" most profitable fast food franchise to own"
        className="w-full h-full object-cover rounded-xl transition-transform duration-300 ease-in-out"
      />
    </div>
    
    {/* Image 2 */}
    <div className="overflow-hidden rounded-xl shadow-xl transform transition-all hover:scale-105 hover:shadow-2xl">
      <Image 
        src="/FineDine/Crousel/l-1.jpeg" 
        width={600} 
        height={600} 
        alt="restaurant franchise for sale" 
        className="w-full h-full object-cover rounded-xl transition-transform duration-300 ease-in-out" 
      />
    </div>
  </div>
</div>

  </div>
</div>

        {/* ✅ Why Choose Tabla Section */}
        <Feature />

        {/* ✅ E2 Visa Franchise Opportunity */}
        <E2VisaSection />

        {/* ✅ Final CTA */}
        <CallToAction />
      </main>
    </>
  );
}

export const metadata: Metadata = {
  title: "Why Choose Tabla Franchise | Proven Restaurant Model",
  description:
    "Discover why investors trust Tabla Franchise—support, training, and a successful food business model. Partner with us today!",
  keywords: [
    "Profitable food franchise opportunities",
    "Why invest in a food franchise",
    "Benefits of owning a food franchise",
  ],
  alternates: {
    canonical: "https://www.tablafranchise.com/why-choose-us/",
  },
  openGraph: {
    title: "Why Choose Tabla Franchise | Proven Restaurant Model",
    description:
      "Discover why investors trust Tabla Franchise—support, training, and a successful food business model.",
    url: "https://www.tablafranchise.com/why-choose-us/",
    type: "website",
    images: [
      {
        url: "https://www.tablafranchise.com/shared/logo-new.svg",
        width: 800,
        height: 600,
        alt: "Tabla Franchise Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Choose Tabla Franchise | Proven Restaurant Model",
    description:
      "Join a franchise backed by training, proven systems, and growth potential.",
    images: ["https://www.tablafranchise.com/shared/logo-new.svg"],
  },
};
