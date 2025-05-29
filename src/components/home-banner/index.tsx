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
        {/* Background Image & Overlay */}
        <div className="hero-bgimg absolute inset-0 -z-20">
          <Image
            className="object-cover"
            src={"/About/bg.webp"}
            fill
            priority
            alt={"Banner Image"}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black bg-opacity-90 -z-10"></div>
        </div>

        {/* Content Grid */}
        <div className="banner-content-area grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 max-w-6xl w-full px-4 sm:px-4 md:px-6 relative z-10 items-center mt-30 mb-10">
          {/* Left Content */}
          <div className="hero-content bg-black/20 backdrop-blur-sm border border-white/10 rounded-lg p-6 sm:p-8 md:p-10 w-full max-w-lg">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-widest uppercase font-poppins block">
              Modern{" "}
              <span className="text-[#a9c439] underline-white">Indian</span>
            </h1>

            <h2 className="text-white text-2xl md:text-3xl mt-2 mb-5 font-bold leading-snug font-poppins tracking-wide">
              Restaurant Franchise
            </h2>

            <p className="mt-4 text-base sm:text-lg leading-7 font-light font-inter tracking-wide text-gray-300 max-w-md">
              For Franchise information,
            </p>

            <p className="mt-2 text-sm sm:text-base font-semibold tracking-wide bg-black text-white p-3 sm:p-4 rounded-lg inline-block shadow-lg max-w-max">
              Contact Us:{" "}
              <a
                href="tel:689-698-9212"
                className="text-white text-lg md:text-xl underline transition-colors duration-300 font-semibold"
              >
                689-698-9212
              </a>
            </p>

            <h2 className="mt-8 text-xl leading-tight font-extrabold font-poppins tracking-wide uppercase text-white border-b-4 border-black-400 pb-3 max-w-max">
              Recognized and Awarded by
            </h2>

            <div className="flex flex-wrap justify-center sm:justify-center items-center gap-6 px-4  rounded-lg mt-5 shadow-lg bg-black py-4 max-w-md">
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <Image
                  key={num}
                  width={80}
                  height={50}
                  src={`/shared/image-${num}.webp`}
                  alt={`award ${num}`}
                  className="transition-transform duration-300 hover:scale-110"
                />
              ))}
            </div>
          </div>

          {/* Right Content - Franchise Form */}
          <div className="form-banner w-full max-w-lg rounded-xl shadow-xl p-6 sm:p-8 bg-black/70 mx-auto lg:mx-0">
            <FranchiseForm />
          </div>
        </div>
      </section>
    </>
  );
}
