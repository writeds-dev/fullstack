import "./index.scss";
import Image from "next/image";
import FranchiseForm from "@/shared/formWrapper";

export default function HeroBanner() {
  return (
    <>
      {/* Hero Section */}
      <div id="apply-now"></div>
      <section
        id="home"
        className="hero-area relative min-h-[100vh] flex items-center justify-center text-white overflow-x-hidden"
      >
        <div className="hero-bgimg absolute inset-0 -z-20">
          <Image
            className="object-cover"
            src={"/FineDine/Crousel/04.webp"}
            fill
            priority
            alt={"Banner Image"}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black bg-opacity-90 -z-10"></div>
        </div>

        <div className="banner-content-area grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl w-full px-4 sm:px-6 md:px-8 relative z-10">
          {/* Left Content */}
          <div className="hero-content bg-black/20 backdrop-blur-sm border border-white/10 rounded-lg p-6 sm:p-8 lg:p-10 max-w-full mt-12 lg:mt-20">
            <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-widest uppercase font-poppins block">
              Modern{" "}
              <span className="text-[#7D0C0C] underline-white">Indian</span>
            </span>

            <h1 className="text-white text-xl sm:text-2xl md:text-3xl mt-4 mb-6 font-extrabold leading-snug font-poppins tracking-wide">
              Restaurant Franchise
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-7 font-light font-inter tracking-wide text-gray-300">
              For Franchise information,
            </p>

            <p className="mt-3 text-sm sm:text-sm font-semibold tracking-wide bg-black text-white p-3 sm:p-4 rounded-lg inline-block shadow-lg">
              Contact Us:{" "}
              <a
                href="tel:689-698-9212"
                className="text-white underline transition-colors duration-300 font-semibold"
              >
                689-698-9212
              </a>
            </p>

            <h2 className="mt-14 text-2xl sm:text-3xl md:text-4xl leading-tight font-extrabold font-poppins tracking-wide uppercase text-white border-b-4 border-black-400 pb-3">
              Recognized and Awarded by
            </h2>

            <div className="flex flex-wrap justify-center sm:justify-start items-center gap-6 sm:gap-8 px-4 sm:px-8 rounded-lg mt-5 shadow-lg bg-black py-4">
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <Image
                  key={num}
                  width={42}
                  height={42}
                  src={`/shared/image-${num}.webp`}
                  alt={`award ${num}`}
                  className="transition-transform duration-300 hover:scale-110"
                />
              ))}
            </div>
          </div>

          {/* Right Content - Franchise Form */}
          <div className="w-full max-w-lg rounded-xl shadow-xl p-6 sm:p-8 bg-black bg-opacity-70 mx-auto lg:mx-0">
            <FranchiseForm />
          </div>
        </div>
      </section>
    </>
  );
}
