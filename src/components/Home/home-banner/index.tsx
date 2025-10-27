import Image from "next/image";
import FranchiseForm from "@/shared/formWrapper";
import Link from "next/link";
import { Fragment } from "react"; // ← add this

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
  const TERM = "important phrase or keyword"; // keep your term in one place

  return (
    <header id="home-banner" role="region" aria-label="Hero Banner Section" className="relative text-white p-5 min-h-screen flex items-center">
      {/* Background */}
      <Image
        src={backgroundImage}
        alt="" // decorative; keep empty if purely visual
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 object-cover object-center -z-10"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/90 -z-10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <section className="space-y-6 text-center md:text-left">
            <h1 id="hero-heading" className="text-4xl sm:text-5xl font-extrabold leading-tight">
              {heading}{" "}
              <span className="text-white">{highlightedWord}</span>{" "}
              <span className="text-yellow-600">Franchise</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-200 leading-relaxed">
              {subtitle}{" "}
              {(description ?? "").split(TERM).map((part, index, arr) => (
                <Fragment key={index}>
                  {part}
                  {index < arr.length - 1 && (
                    <span className="font-bold text-white">{TERM}</span>
                  )}
                </Fragment>
              ))}
            </p>

            <Link
              href={`tel:${phoneNumber}`}
              className="inline-flex items-center gap-3 px-6 py-4 rounded-full bg-lime-400 text-gray-800 font-semibold text-lg shadow-lg hover:scale-105 transition"
              aria-label={`Click to call ${phoneNumber}`}
            >
              Call {phoneNumber}
            </Link>
          </section>

          {/* Right - Form */}
          <aside className="flex justify-center">
            <div className="w-full sm:w-full md:max-w-lg sm:p-0" role="form" aria-labelledby="hero-heading">
              <FranchiseForm />
            </div>
          </aside>
        </div>

        {/* Awards */}
        {awards.length > 0 && (
          <section className="mt-16 text-center" aria-labelledby="awards-heading">
            <h2 id="awards-heading" className="text-2xl font-bold text-yellow-400 uppercase mb-6">
              Recognized and Awarded By
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              {awards.map((award, idx) => (
                <Image
                  key={idx}
                  src={award.src}
                  alt={`Award logo for ${award.alt || "Award Recognition"}`}
                  width={100}
                  height={60}
                  className="object-contain grayscale hover:grayscale-0 transition"
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </header>
  );
}
