import Image from "next/image";
import FranchiseForm from "@/shared/formWrapper";
import Link from "next/link";
import { PhoneCall } from "lucide-react";

export interface HeroSectionProps {
  backgroundImage: string;
  heading: string;
  highlightedWord: string;
  subtitle: string;
  description: string;
  phoneNumber: string;
  awards: { src: string; alt: string }[];
}

export default function HeroSection({
  backgroundImage,
  heading,
  highlightedWord,
  subtitle,
  description,
  phoneNumber,
  awards,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative text-white p-5 overflow-hidden min-h-screen flex items-center"
      aria-labelledby="hero-heading"
    >
      {/* Background Image and Overlay */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={backgroundImage}
          alt="Background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/90" />
      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Left Column */}
          <div className="w-full md:w-1/2 text-center md:text-left space-y-8">
            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-5xl font-extrabold leading-tight tracking-tight"
            >
              {heading}{" "}
              <span className="inline-block text-white px-3 py-1 rounded-lg transform hover:scale-105 transition duration-300">
                {highlightedWord}
              </span>{" "}
              <span className="text-yellow-400 underline-white">Franchise</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed border-l-4 border-lime-400 pl-5 py-3 bg-white/5 rounded-md shadow-sm">
              {subtitle}{" "}
              <span className="font-semibold text-white">{description}</span>
            </p>

            {/* CTA */}
            <div className="pt-4 flex flex-col sm:flex-row items-center sm:items-start gap-4">
              <Link
                href={`tel:${phoneNumber}`}
                className="inline-flex items-center gap-3 px-6 py-4 rounded-full bg-white text-white font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-lime-400"
                aria-label={`Call ${phoneNumber}`}
              >
                <PhoneCall className="w-6 h-6 text-black" />
                <span className="font-bold text-black text-xl">{phoneNumber}</span>
              </Link>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="w-full md:w-1/2 flex justify-center items-center">
            <div className="rounded-2xl sm:p-2 w-full max-w-lg min-h-[500px]">
              <FranchiseForm />
            </div>
          </div>
        </div>

        {/* Awards Section */}
        {awards.length > 0 && (
          <div className="mt-16">
            <div className="text-center mb-6">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-yellow-400 uppercase tracking-wide">
                <span className="relative z-10 px-4 py-1">Recognized and Awarded By</span>
                <span className="block h-1 w-20 bg-yellow-400 mx-auto mt-3 rounded-full shadow-yellow-500/40 shadow-md" />
              </h3>
            </div>

            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              {awards.map((award, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 backdrop-blur-md rounded-xl p-3 sm:p-4 shadow-md w-[90px] sm:w-[100px] h-[60px] sm:h-[70px] flex items-center justify-center transition-all hover:scale-105 hover:bg-white/10 duration-300"
                >
                  <Image
                    src={award.src}
                    alt={award.alt}
                    width={80}
                    height={40}
                    className="object-contain grayscale hover:grayscale-0 opacity-80 hover:opacity-100 transition"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
