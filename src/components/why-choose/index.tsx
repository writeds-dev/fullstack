import { FaCheck } from "react-icons/fa";
import Image from "next/image";

export default function WhyChoose() {
  return (
    <section
      id="about"
      className="relative py-20 bg-black via-black to-gray-900 overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none select-none z-0">
        <Image
          src="/shared/lines.webp"
          alt=""
          width={150}
          height={150}
          className="opacity-15"
          priority
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left Image Section */}
        <div className="relative flex justify-center md:justify-start">
          <div className="relative  overflow-hidden shadow-2xl ring-4 ring-[#9F0712] ring-opacity-70">
            <Image
              src="/Contact/tabla.webp"
              alt="Restaurant"
              width={400}
              height={400}
              className="object-cover w-full h-full"
              priority
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Right Text Content */}
        <div className="space-y-8 text-white">
          <span className="text-2xl md:text-3xl font-semibold text-[#9E0B0F] tracking-widest uppercase drop-shadow-md">
            Why Choose Us?
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight drop-shadow-lg">
            Why Become a{" "}
            <span className="text-[#9E0B0F] underline decoration-yellow-400 decoration-4">
              Franchise?
            </span>
          </h2>

          <h3 className="text-xl md:text-2xl font-semibold tracking-wide drop-shadow-md">
            According to the &quot;open for opportunity&quot; market research on franchised business:
          </h3>

          <ul className="space-y-5">
            {[
              "Drive 1.8 times higher sales than comparable non-franchise establishments.",
              "Provide 2.3 times as many jobs than their non-franchise counterparts.",
              "Pass their success on to employees in the form of higher wages and benefits and greater opportunity for advancement.",
            ].map((text, i) => (
              <li
                key={i}
                className="flex items-start gap-4"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-[#9E0B0F] rounded-full flex items-center justify-center shadow-lg">
                  <FaCheck size={18} className="text-yellow-400" />
                </div>
                <p className="text-lg md:text-xl leading-relaxed drop-shadow-md">{text}</p>
              </li>
            ))}
          </ul>

          <p className="text-lg md:text-xl font-semibold drop-shadow-md">
            Becoming a{" "}
            <span className="text-yellow-400 font-bold">franchise owner</span> with{" "}
            <span className="text-yellow-400 font-bold">Tabla</span> gives you access to this and so much more.
          </p>
        </div>
      </div>
    </section>
  );
}
