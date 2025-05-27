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
        {/* Background Image */}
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
        <div className="banner-content-area grid lg:grid-cols-2 gap-12 items-center max-w-7xl w-full px-6 relative z-10">
          {/* Left Content */}
          <div className="hero-content lg:py-10 pt-10 pb-6 mt-20  max-w-full bg-black/20 backdrop-blur-xsm border border-white/10 p-6">
            <span className="text-5xl font-extrabold tracking-widest uppercase font-poppins">
              Modern <span className="text-[#7D0C0C] underline-white">Indian</span>
            </span>
            <h1 className="text-white text-2xl mt-4 mb-6 font-extrabold leading-snug font-poppins tracking-wide">
              Restaurant Franchise
            </h1>

            <p className="mt-6 text-lg leading-7 font-light font-inter tracking-wide text-gray-300 ">
              For Franchise information,
            </p>
            <p className="mt-3 text-base leading-6 font-semibold tracking-wide bg-black text-white p-4 rounded-lg inline-block shadow-lg">
  Contact Us :{" "}
  <a
    href="tel:689-698-9212"
    className="text-white underline transition-colors duration-300 font-semibold"
  >
    689-698-9212
  </a>
</p>


            <h2 className="mt-14 text-3xl md:text-2xl leading-tight font-extrabold font-poppins tracking-wide uppercase text-white border-b-4 border-black-400 pb-3">
              Recognized and Awarded by
            </h2>
            <div
              className="flex flex-wrap justify-center items-center gap-8 px-8 rounded-lg mt-5 shadow-lg max-w-full bg-black py-4"
            >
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
          <div className="w-full max-w-lg rounded-xl shadow-xl p-8 bg-opacity-70">
            <FranchiseForm />
          </div>
        </div>
      </section>
    </>
  );
}
