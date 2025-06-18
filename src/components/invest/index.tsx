import "./index.scss";
import Image from "next/image";

export default function Invest() {
  return (
    <section
      className="relative py-16 sm:py-20 bg-green-900 text-white overflow-hidden"
      aria-labelledby="invest-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 items-center gap-10 sm:gap-12">
        {/* Left Content */}
        <div className="space-y-8">
          <h2
            id="invest-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight drop-shadow-md text-center md:text-left"
          >
            <span className="block">Restaurant Franchise Opportunity</span>
            <span className="block mt-2 text-orange-400">
              with Tabla — Invest in a Trusted Brand
            </span>
          </h2>

          <div className="bg-white/10 border border-white/20 backdrop-blur-md p-5 sm:p-6 md:p-8 rounded-2xl shadow-lg transition hover:shadow-2xl">
            <p className="text-sm sm:text-base md:text-lg font-medium leading-relaxed tracking-wide text-white text-center md:text-left">
              Ready to invest in a high-growth restaurant franchise?{" "}
              <span className="font-semibold text-orange-300">Tabla</span> is a
              leading premium dining brand in Central Florida, now expanding
              across the U.S.
              <br className="hidden sm:block my-2" />
              Franchisees can choose from two flexible ownership models:{" "}
              <strong className="text-white">Full-Service Fine Dining</strong>{" "}
              or{" "}
              <strong className="text-white">Fast Casual</strong> — both
              offering authentic{" "}
              <span className="text-orange-400 font-semibold">
                Indian Fusion Cuisine
              </span>{" "}
              curated for modern diners.
              <br className="hidden sm:block my-2" />
              Join Tabla to bring a{" "}
              <span className="text-orange-400 font-semibold">
                top-tier culinary experience
              </span>{" "}
              to your local market — with full support and brand power.
            </p>
          </div>

          <div className="text-center md:text-left">
            <a
              href="#apply-now"
              className="inline-block bg-orange-600 hover:bg-orange-700 text-white px-6 sm:px-8 py-3 rounded-full text-base sm:text-lg font-semibold shadow-md hover:shadow-orange-400/30 transition focus:outline-none focus:ring-4 focus:ring-orange-300"
              aria-label="Get started today with Tabla investment opportunity"
            >
              Get Started Today
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full max-w-md sm:max-w-lg mx-auto md:mx-0 rounded-2xl overflow-hidden  transform hover:scale-105 transition duration-500">
          <Image
            src="/shared/plantgrow.png"
            alt="Tabla investment growth visual"
            width={800}
            height={600}
            className="object-cover w-full h-full"
            priority
          />
        </div>
      </div>
    </section>
  );
}
