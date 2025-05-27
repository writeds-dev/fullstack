import Image from "next/image";

export default function Awards() {
  return (
    <section
      id="awards"
      className="relative py-20 overflow-hidden bg-white bg-fixed"
      style={{
        backgroundImage: "url('/shared/subtle-texture.png')",
        backgroundRepeat: "repeat",
        backgroundSize: "auto",
      }}
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading with underline accent */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 mb-16 leading-tight max-w-4xl mx-auto relative">
          Growth &{" "}
          <span className="text-red-900 relative z-10">Awards</span>
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-red-700 rounded-full mt-4"></span>
        </h2>

        {/* Desktop Image - Full width */}
        <div className="hidden md:flex w-screen max-w-none justify-center items-center overflow-hidden rounded-xl shadow-2xl transition-transform duration-300 hover:scale-[1.03] cursor-pointer mx-auto">
          <Image
            src="/Investment/journey.png"
            alt="Franchise timeline desktop"
            width={1920}
            height={640}
            className="object-cover w-full h-auto"
            priority
          />
        </div>

        {/* Mobile Image - centered and responsive */}
        <div className="block md:hidden w-full max-w-xs rounded-lg shadow-xl overflow-hidden mx-auto">
          <Image
            src="/Investment/journey.png"
            alt="Franchise timeline mobile"
            width={400}
            height={400}
            className="object-cover w-full h-auto"
            priority
          />
        </div>
      </div>
    </section>
  );
}
