import { FaCheck } from "react-icons/fa";
import Image from "next/image";

export default function WhyChoose() {
  return (
    <section
      id="about"
      className="relative py-20 bg-black text-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-14 grid grid-cols-1 md:grid-cols-2 gap-16 items-center z-10 relative">
        {/* Image Section */}
        <div className="relative">
          <div className="overflow-hidden rounded-3xl shadow-2xl transform hover:scale-105 transition duration-500 ease-in-out">
            <Image
              src="/Contact/tabla.webp"
              alt="Tabla Restaurant"
              width={500}
              height={600}
              className="object-cover w-full h-full rounded-3xl"
              priority
              draggable={false}
            />
          </div>
        </div>

        {/* Content Section */}
        <div className="space-y-8">
          <span className="text-yellow-300 uppercase text-sm font-semibold tracking-widest">
            Why Choose Us?
          </span>

         <h2 className="text-center text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-white drop-shadow-md">
  Tabla as Your Food{" "}
  <span className="text-yellow-300 underline decoration-4 underline-offset-4 decoration-yellow-300">
    Restaurant Franchise Partner
  </span>
  ?
</h2>


          <h3 className="text-lg sm:text-xl font-semibold text-white/90 drop-shadow-md text-center md:text-left">
            Franchised businesses consistently outperform non-franchise ones. According to Open for Opportunity research:
          </h3>

          {/* Benefits List */}
          <ul className="space-y-5">
            {[
              "Franchise restaurants earn 1.8 times higher sales",
              "They create 2.3 times more jobs",
              "Employees enjoy better wages, benefits, and growth opportunities.",
            ].map((text, i) => (
              <li key={i} className="flex items-start gap-4">
                <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md">
                  <FaCheck size={18} className="text-yellow-500" />
                </div>
                <p className="text-base sm:text-lg leading-relaxed text-white/90">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Highlight CTA Box */}
      <div className="mx-auto max-w-3xl bg-white/10 border border-white/20 backdrop-blur-md rounded-2xl p-6 sm:p-8 mt-16 text-center shadow-xl hover:shadow-yellow-500/20 transition-all duration-500">
        <p className="text-white text-base sm:text-lg md:text-xl font-medium leading-relaxed tracking-wide">
          <span className="block text-yellow-300 font-semibold text-lg mb-3 uppercase tracking-wide">
            Why Tabla?
          </span>
          Partnering with{" "}
          <span className="text-yellow-300 font-semibold">
            Tabla Restaurant Franchise
          </span>{" "}
          means more than just business — it&apos;s a step into a legacy of modern
          Indian fine dining excellence. With proven systems, ongoing support,
          and a beloved menu, you&apos;re investing in more than a brand — you&apos;re
          joining a family of growth, flavor, and success.
        </p>
      </div>
    </section>
  );
}
