import { FaCheck } from "react-icons/fa";
import Image from "next/image";

export default function WhyChoose() {
  return (
    <section id="about" className="relative py-28 bg-gray-900 text-white overflow-hidden">
      {/* Title Section */}
      <h2 className="text-center text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight tracking-tight text-white drop-shadow-lg sm:drop-shadow-md bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-500 transform transition-all duration-300 ease-in-out hover:scale-105 hover:opacity-90">
        Tabla as Your Food{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 underline decoration-4 underline-offset-8 decoration-yellow-300">
          Restaurant Franchise Partner
        </span>
        ?
      </h2>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14 grid grid-cols-1 md:grid-cols-2 gap-16 items-center z-10 relative">
        
        {/* Image Section */}
        <div className="relative rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition-all duration-500 ease-in-out transform">
          <Image
            src="/About/tabla.webp"
            alt=""
            width={600}
            height={800}
            className="object-cover w-full h-full rounded-2xl"
            priority
            draggable={false}
          />
        </div>

        {/* Content Section */}
        <div className="space-y-10">
          <h3 className="text-lg sm:text-xl mt-10 font-semibold text-white/80 drop-shadow-md text-center md:text-left">
            Franchised businesses consistently outperform non-franchise ones. According to Open for Opportunity research:
          </h3>
          
          {/* CTA Section */}
          <div className="mx-auto max-w-3xl bg-white/10 border border-white/20 backdrop-blur-lg rounded-3xl p-10 mt-10 text-center shadow-xl hover:shadow-lg hover:shadow-yellow-500/30 transition-all duration-500">
            <p className="text-white text-base sm:text-lg md:text-xl font-medium leading-relaxed tracking-wide">
              Partnering with{" "}
              <span className="text-yellow-400 font-semibold">
                Tabla Restaurant Franchise
              </span>{" "}
              means more than just business — it&apos;s a step into a legacy of modern Indian fine dining excellence. With proven systems, ongoing support, and a beloved menu, you&apos;re investing in more than a brand — you&apos;re joining a family of growth, flavor, and success.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
