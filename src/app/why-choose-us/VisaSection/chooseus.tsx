// components/E2VisaFranchiseSection.tsx

import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";

export default function E2VisaSection() {
  return (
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
            Franchise with <span className="text-red-600">Tabla</span>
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
            Invest in more than a restaurant — invest in your future. Tabla offers a
            powerful platform for qualified investors to pursue the{" "}
            <span className="text-red-600 font-semibold">E2 Visa</span>, helping you and
            your family build a life in the U.S. through a proven business model.
          </p>

          <Link
            href="/contactUs"
            className="inline-flex items-center justify-center gap-3 bg-[#7D0C0C] hover:bg-[#5a0909] text-white px-14 py-4 rounded-full text-lg font-semibold shadow-xl transition-transform duration-300 ease-in-out hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
            aria-label="Contact Tabla team"
          >
            <Mail className="w-6 h-6" aria-hidden="true" />
            Explore Franchise
          </Link>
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
  );
}
