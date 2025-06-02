"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

const focusItems = [
  {
    title: "Genuine and Fresh",
    desc: "Our very own authentic Indian spices are combined with real ingredients to give you an authentic taste experience in every bite.",
    image: "/Mission/fresh.webp",
    bg: "#0C2340",
    icon: "🥗",
    label: "Food Quality",
  },
  {
    title: "Consistent and Dependable",
    desc: "We deliver great taste, quality, and service - EVERY time.",
    image: "/Mission/service.webp",
    bg: "#1D3557",
    icon: "🛎️",
    label: "Service",
  },
  {
    title: "Value",
    desc: "You get generous portions and great quality for just the right price.",
    image: "/About/plate.webp",
    bg: "#003049",
    icon: "💰",
    label: "Affordability",
  },
  {
    title: "A Memorable Experience",
    desc: "Food and ambiance - every experience at Tabla is memorable.",
    image: "/Mission/memory.webp",
    bg: "#14213D",
    icon: "🎉",
    label: "Ambience",
  },
];

export default function FranchisePage() {
  const router = useRouter();
  const goToForm = () => {
    router.push("/contactUs");
  };

  return (
    <div className="max-w-full mx-auto space-y-24 font-sans bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section
        className="relative overflow-hidden py-16 px-6 w-full md:py-24 md:px-12 bg-gray-700 shadow-lg text-gray-200 min-h-screen flex items-center"
        style={{
          backgroundImage: "url('/FineDine/Tabla.webp')",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundBlendMode: "multiply",
        }}
        aria-label="Hero section showcasing the Tabla experience and invitation to join franchise"
        role="region"
      >
        {/* Dark blurred background blobs */}
        <div
          className="absolute -top-20 -left-20 w-72 h-72 bg-gray-800 rounded-full opacity-40 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-40 right-10 w-64 h-64 bg-gray-700 rounded-full opacity-30 blur-2xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-gray-800 rounded-full opacity-20 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        {/* Content Container */}
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 relative z-10 w-full">
          {/* Left Text Content */}
          <div className="flex-1 max-w-md space-y-6 text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-white">
              Bring the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-800 via-red-800 to-red-500 underline decoration-yellow-400 decoration-4">
                Tabla Experience
              </span>{" "}
              – to Your City
            </h2>

            <p className="text-gray-300 max-w-md mx-auto md:mx-0">
              Join a prosperous fine dining brand with a reputable system, support,
              and a menu that has guests returning. Check out franchise opportunities
              today.
            </p>

            <div className="flex justify-center md:justify-start items-center gap-4">
              <button
                onClick={goToForm}
                type="button"
                className="bg-[#7D0C0C] text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-red-600 transition-shadow shadow-md flex items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
                aria-label="Join Tabla franchise"
              >
                Join Us <span aria-hidden="true">&rarr;</span>
              </button>
            </div>

            <hr className="border-gray-700 my-6" />

            <p className="text-sm text-gray-400 mb-2">Recognized and Awarded by</p>

            <div
              className="flex flex-wrap justify-center md:justify-start items-center gap-6"
              aria-label="Awards and recognitions logos"
              role="list"
            >
              {[
                "image-4.webp",
                "image-3.webp",
                "image-2.webp",
                "image-4.webp",
                "image-2.webp",
              ].map((img, i) => (
                <Image
                  key={i}
                  src={`/shared/${img}`}
                  alt={`Award or recognition logo number ${i + 1}`}
                  width={60}
                  height={20}
                  className="object-contain grayscale hover:grayscale-0 transition"
                  role="listitem"
                />
              ))}
            </div>
          </div>

          {/* Right Images */}
          <div className="flex-1 max-w-xl flex flex-col gap-6 w-full">
            {["/Mission/01.webp", "/Mission/02.webp"].map((src, i) => (
              <Image
                key={i}
                src={src}
                alt={`Restaurant interior photo ${i + 1}`}
                width={600}
                height={256}
                className="rounded-xl shadow-lg object-cover w-full h-52 sm:h-56 md:h-64"
                priority={false}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Focus Section */}
     <section
  className="relative py-24 px-6 md:px-20 bg-[#F9FAFB] rounded-3xl shadow-xl overflow-hidden"
  aria-labelledby="focus-section-title"
  role="region"
>
  <div className="relative z-10 max-w-7xl mx-auto">
    <div className="text-center mb-20">
     <h2
  id="focus-section-title"
  className="relative text-4xl md:text-6xl font-extrabold text-gray-900 mb-12 tracking-tight leading-tight text-center max-w-4xl mx-auto"
>
  Our <span className="text-[#7D0C0C]">Focus</span>
  <span
    aria-hidden="true"
    className="block w-32 h-1 bg-[#7D0C0C] rounded-full mx-auto mt-4 shadow-md"
  />
</h2>


      <p className="text-lg text-gray-800 max-w-3xl mx-auto leading-relaxed">
        Core priorities that shape every guest&apos;s experience.
      </p>
    </div>

    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12"
      role="list"
      aria-label="Core focus priorities"
    >
      {focusItems.map((item, idx) => (
        <article
          key={idx}
          tabIndex={0}
          role="listitem"
          aria-labelledby={`focus-title-${idx}`}
          aria-describedby={`focus-desc-${idx}`}
          className="relative rounded-3xl bg-white shadow-lg border border-gray-200 overflow-hidden cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#7D0C0C] transition duration-300 hover:shadow-2xl hover:scale-[1.04]"
        >
          {/* Icon Circle */}
          <div
            className="absolute -top-8 left-8 bg-gradient-to-tr from-[#7D0C0C] to-[#B23232] text-white w-16 h-16 flex items-center justify-center text-3xl rounded-full shadow-lg ring-4 ring-white transition-transform duration-300 group-hover:scale-110"
            aria-hidden="true"
          >
            {item.icon}
          </div>

          {/* Image with gradient overlay */}
          <div className="relative h-48 overflow-hidden rounded-t-3xl">
            <Image
              src={item.image}
              alt={item.title}
              width={400}
              height={192}
              className="w-full h-full object-cover transition-transform duration-500 ease-in-out hover:scale-105"
              priority={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
          </div>

          {/* Text Content */}
          <div className="pt-16 px-6 pb-8 text-center">
            <p
              id={`focus-label-${idx}`}
              className="inline-block bg-red-100 text-[#7D0C0C] text-xs font-bold uppercase tracking-widest px-6 py-2 rounded-full mb-3 shadow-sm select-none"
            >
              {item.label}
            </p>

            <h3
              id={`focus-title-${idx}`}
              className="text-2xl font-extrabold text-gray-900 mb-3 leading-snug"
            >
              {item.title}
            </h3>

            <p
              id={`focus-desc-${idx}`}
              className="text-gray-700 text-sm leading-relaxed tracking-wide"
            >
              {item.desc}
            </p>
          </div>
        </article>
      ))}
    </div>
  </div>
</section>


      {/* Core Values Section */}
      <section
        className="relative bg-white py-16"
        style={{
          backgroundImage: `url('/Mission/black.webp')`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "600px auto",
          backgroundAttachment: "fixed",
          opacity: 1,
          backgroundBlendMode: "multiply",
        }}
        aria-label="Our core values illustration"
        role="region"
      >
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-8 tracking-tight leading-tight text-gray-900">
            Our Core Values
          </h2>

          <div className="w-full overflow-hidden cursor-pointer transition-transform duration-500">
            <Image
              src="/Mission/values.webp"
              alt="Illustration representing core values"
              width={1200}
              height={675}
              className="w-full h-auto object-cover rounded-md"
              priority
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="relative bg-white text-black py-16 px-6 md:px-20 rounded-3xl shadow-lg border border-gray-200"
        aria-label="Call to action to join the Tabla franchise"
        role="region"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <div
            className="space-y-6 relative p-12 rounded-xl"
            style={{
              backgroundImage: "url('/Mission/chose.webp')",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "left center",
              backgroundSize: "cover",
            }}
          >
            <div
              className="absolute inset-0 bg-white/80 rounded-xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-md">
              <h2 className="text-3xl md:text-4xl font-bold leading-tight text-[#7D0C0C]">
                Join the <span className="underline">Tabla</span> <span>Franchise</span>
              </h2>
              <p className="text-base text-gray-700 leading-relaxed mt-4">
                Be part of a growing brand that&apos;s redefining Indian dining across the
                country. Partner with us and bring Tabla to your city.
              </p>
              <button
                onClick={goToForm}
                type="button"
                className="mt-6 bg-[#7D0C0C] text-white px-8 py-3 cursor-pointer rounded-full font-semibold hover:bg-[#5c0808] transition shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                aria-label="Become a partner in Tabla franchise"
              >
                Become a Partner
              </button>
            </div>
          </div>

          <div
            className="rounded-xl overflow-hidden border border-gray-200 shadow-md relative"
            style={{ paddingBottom: "56.25%" }}
            aria-label="Tabla franchise promotional video"
          >
            <iframe
              src="https://player.vimeo.com/video/951267091?h=a3aa651a1a&autoplay=1&muted=1&loop=1&title=0&byline=0&portrait=0"
              className="absolute top-0 left-0 w-full h-full"
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="Tabla Franchise Video"
              aria-describedby="video-description"
            />
            <p id="video-description" className="sr-only">
              Promotional video about joining the Tabla franchise, autoplaying muted in loop.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
