import Image from "next/image";

export default function Awards() {
  return (
    <section
      id="awards"
      className="relative py-20 overflow-hidden bg-white bg-fixed w-full"
      aria-labelledby="awards-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading with underline accent */}

        <h2
          id="awards-heading"
          className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 mb-16 leading-tight max-w-4xl mx-auto relative px-4"
        >
          Growth &{" "}
          <span className="text-red-900 relative z-10">Awards</span>
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-red-700 rounded-full mt-4" aria-hidden="true" />
        </h2>
      </div>

      {/* Desktop Image full viewport width */}

      <div
        className="hidden md:block relative w-full overflow-hidden"
        style={{ aspectRatio: "5 / 1" }}
      >
        <Image
          src="/About/journey2.jpg"
          alt="Timeline showing the growth and awards of the franchise."
          fill
          className="object-contain"
          priority
          sizes="100vw"
        />
      </div>

      {/* Mobile Image full viewport width but max width limit */}
      
      <div
        className="block md:hidden relative w-full max-w-full overflow-hidden"
        style={{ aspectRatio: "1 / 1", maxWidth: "600px", margin: "0 auto" }}
      >
        <Image
          src="/About/mobile.webp"
          alt="Mobile-friendly timeline showing the franchise growth and awards."
          fill
          className="object-contain"
          priority
          sizes="(max-width: 640px) 100vw"
        />
      </div>
    </section>
  );
}
