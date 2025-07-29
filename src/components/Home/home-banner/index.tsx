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
    <header id="home" className="relative text-white p-5 min-h-screen flex items-center">
      {/* Background */}
      <Image
        src={backgroundImage}
        alt="" // Decorative image
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 object-cover object-center -z-10"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/90 -z-10" />

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <section className="space-y-6 text-center md:text-left">
            <h1 id="hero-heading" className="text-4xl sm:text-5xl font-extrabold leading-tight">
              {heading}{" "}
              <span className="text-lime-300">{highlightedWord}</span>{" "}
              <span className="text-yellow-400">Franchise</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-200 leading-relaxed">
              {subtitle}{" "}
              <strong className="text-white">{description}</strong>
            </p>

            <Link
              href={`tel:${phoneNumber}`}
              className="inline-flex items-center gap-3 px-6 py-4 rounded-full bg-lime-400 text-black font-semibold text-lg shadow-lg hover:scale-105 transition"
              aria-label={`Click to call ${phoneNumber}`}
            >
              <PhoneCall className="w-6 h-6" />
              <span className="text-xl">{phoneNumber}</span>
            </Link>
          </section>

          {/* Right - Form */}
          <aside className="flex justify-center">
            <div className="rounded-xl p-4 bg-white/10 w-full max-w-lg" role="form" aria-labelledby="hero-heading">
              <FranchiseForm />
            </div>
          </aside>
        </div>

        {/* Awards */}
        {awards.length > 0 && (
          <section
            className="mt-16 text-center"
            aria-labelledby="awards-heading"
          >
            <h2 id="awards-heading" className="text-2xl font-bold text-yellow-400 uppercase mb-6">
              Recognized and Awarded By
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              {awards.map((award, idx) => (
                <Image
                  key={idx}
                  src={award.src}
                  alt={`Award logo for ${award.alt || 'Award Recognition'}`}
                  width={100}
                  height={60}
                  className="object-contain grayscale hover:grayscale-0 transition"
                />
              ))}
            </div>
          </section>
        )}
      </main>
    </header>
  );
}
