"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface CoreValue {
  label: string;
  desc: string;
  color: string;
}
const images = [
  "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=600&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1541701851966-739c62ec28a0?w=600&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1541701785007-42cf9104b53d?w=600&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1712247452719-29e606b9d665?w=600&auto=format&fit=crop&q=60",
];

const focusItems = [
  {
    title: "Genuine and Fresh",
    desc: "Our very own authentic Indian spices are combined with real ingredients to give you an authentic taste experience in every bite.",
    image: "/Mission/fresh.png",
    bg: "#0C2340",
    icon: "🥗",
    label: "Food Quality",
  },
  {
    title: "Consistent and Dependable",
    desc: "We deliver great taste, quality, and service - EVERY time.",
    image: "/Mission/service.jpg",
    bg: "#1D3557",
    icon: "🛎️",
    label: "Service",
  },
  {
    title: "Value",
    desc: "You get generous portions and great quality for just the right price.",
    image:
      "/FineDine/08.jpg",
    bg: "#003049",
    icon: "💰",
    label: "Affordability",
  },
  {
    title: "A Memorable Experience",
    desc: "Food and ambiance - every experience at Tabla is memorable.",
    image:
      "/Investment/02.jpeg",
    bg: "#14213D",
    icon: "🎉",
    label: "Ambience",
  },
];

const coreValues: CoreValue[] = [
  {
    label: "Authenticity",
    desc: "True to the rich traditions and flavors of Indian cuisine.",
    color: "bg-purple-200",
  },
  {
    label: "Hospitality",
    desc: "Making every guest feel welcomed and valued.",
    color: "bg-yellow-200",
  },
  {
    label: "Integrity",
    desc: "Honesty and transparency in everything we do.",
    color: "bg-green-200",
  },
  {
    label: "Commitment",
    desc: "Delivering quality and excellence consistently.",
    color: "bg-pink-200",
  },
  {
    label: "Guest-Friendly",
    desc: "Comfort, service, and satisfaction at every step.",
    color: "bg-blue-200",
  },
  {
    label: "Teamwork",
    desc: "Respect and collaboration in every team.",
    color: "bg-orange-200",
  },
  {
    label: "Creativity",
    desc: "Innovating in food, service, and experiences.",
    color: "bg-red-200",
  },
  {
    label: "Eco-Friendliness",
    desc: "Sustainable choices for a better planet.",
    color: "bg-teal-200",
  },
];

export default function FranchisePage() {
  const [index, setIndex] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay },
    }),
  };

  const router = useRouter();
  const goToForm = () => {
    router.push("/contactUs");
  };

  return (
    <div className="max-w-7xl mx-auto   space-y-24  font-sans bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section */}
 <section
      className="relative overflow-hidden py-20 px-6 md:py-20 md:px-10 bg-gray-600 shadow-lg text-gray-200 w-full min-h-screen flex items-center"
      style={{
        backgroundImage:
          "url('/About/hotel.jpg')",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundBlendMode: "multiply",
      }}
    >
      {/* Dark blurred background blobs */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-gray-700 rounded-full opacity-40 blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-10 w-64 h-64 bg-gray-600 rounded-full opacity-30 blur-2xl pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-gray-700 rounded-full opacity-20 blur-3xl pointer-events-none" />

      {/* Content Container */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20 relative z-10 w-full">
        {/* Left Text Content */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex-1 max-w-md space-y-6"
        >
          <motion.h2
            variants={fadeUp}
            className="text-4xl md:text-5xl font-extrabold leading-tight text-white"
          >
            Bring the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-800 via-red-800 to-red-500 underline decoration-yellow-400 decoration-4">
              Tabla Experience
            </span>{" "}
            – to Your City
          </motion.h2>

          <motion.p variants={fadeUp} custom={0.2} className="text-gray-300 max-w-sm">
            Join a prosperous fine dining brand with a reputable system, support,
            and a menu that has guests returning. Check out franchise opportunities
            today.
          </motion.p>

          <motion.div variants={fadeUp} custom={0.3} className="flex items-center gap-4">
            <button
              onClick={goToForm}
              className="bg-[#7D0C0C] text-white px-8 py-3 cursor-pointer rounded-full text-lg font-semibold hover:bg-red-600 transition flex items-center gap-2 shadow-md"
            >
              Join Us <span>&rarr;</span>
            </button>
          </motion.div>

          <motion.hr variants={fadeUp} custom={0.4} className="border-gray-700" />

          <motion.p variants={fadeUp} custom={0.45} className="text-sm text-gray-400">
            Recognized and Awarded by
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={0.5}
            className="flex items-center gap-8 flex-wrap"
          >
            {[
              "image-4.webp",
              "image-3.webp",
              "image-2.webp",
              "image-4.webp",
              "image-2.webp",
            ].map((img, i) => (
              <img
                key={i}
                src={`https://www.tablafranchise.com/_next/image?url=%2Fshared%2F${img}&w=256&q=75`}
                className="h-8 object-contain grayscale hover:grayscale-0 transition"
                alt={`Logo ${i + 1}`}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* Right Images */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex-1 max-w-xl flex flex-col gap-6"
        >
          {["/Mission/01.jpg", "/Mission/02.jpeg"].map((src, i) => (
            <motion.img
              key={i}
              variants={fadeUp}
              custom={0.1 * (i + 1)}
              src={src}
              alt={`Restaurant ${i + 1}`}
              className="rounded-xl shadow-lg object-cover w-full h-52 md:h-64"
            />
          ))}
        </motion.div>
      </div>
    </section>



      {/* Focus Section */}
      <section className="relative py-24 px-6 md:px-20 bg-[#F9FAFB] rounded-3xl shadow-md overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 max-w-md opacity-50 pointer-events-none z-0">
          <img src="/shared/leafe.png" alt="Leaf" className="w-full h-auto" />
        </div>

        <div className="relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
              Our{" "}
              <span className="text-[#7D0C0C] animate-pulse">Focus</span>
            </h2>

            <p className="text-lg text-gray-800 max-w-2xl mx-auto">
              Core priorities that shape every guest's experience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
            {focusItems.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative bg-white/90 backdrop-blur-md border border-gray-300 rounded-3xl shadow-lg hover:shadow-2xl transition-transform duration-300 cursor-pointer"
              >
                <div className="absolute -top-6 left-6 bg-[#FACC15] text-[#1F2937] w-14 h-14 flex items-center justify-center text-2xl font-extrabold rounded-full shadow-md ring-2 ring-white z-10">
                  {item.icon}
                </div>

                <div className="h-48 overflow-hidden rounded-t-3xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 pt-12">
                  <p className="text-xs uppercase tracking-widest text-black font-extrabold mb-3 bg-red-100 inline-block px-5 py-4 rounded-full shadow-sm">
                    {item.label}
                  </p>

                  <h3
  className="
    text-2xl
    font-semibold
    mb-4
    leading-snug
    bg-gradient-to-r from-red-700 via-red-500 to-pink-600
    bg-clip-text
    text-transparent
    drop-shadow-md
  "
>
  {item.title}
</h3>

                  <p className="text-sm text-gray-700 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Core Values Section */}
 <section
  className="relative bg-white py-16"
  style={{
    backgroundImage: `url('/Mission/black.png')`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    backgroundSize: '600px auto',
    backgroundAttachment: 'fixed',
    opacity: 1,
    backgroundBlendMode: 'multiply',
  }}
>
  <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
    <h2 className="text-5xl md:text-6xl font-extrabold mb-8 tracking-tight leading-tight text-gray-900">
  Our Core Values
</h2>


    <div className="w-full overflow-hidden cursor-pointer  transition-transform duration-500">
      <img
        src="/Mission/values.png"
        alt="Core values illustration"
        className="w-full h-auto object-cover rounded-md"
      />
    </div>
  </div>
</section>





      {/* CTA Section */}
    <section className="relative bg-white text-black py-16 px-6 md:px-20 rounded-3xl shadow-lg border border-gray-200">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="space-y-6 relative p-12 rounded-xl"
      style={{
        backgroundImage: "url('/Mission/chose.png')",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "left center",  
        backgroundSize: "cover",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/80 rounded-xl pointer-events-none" />
      
      {/* Content wrapper */}
      <div className="relative z-10 max-w-md">
        <h2 className="text-3xl md:text-4xl font-bold leading-tight text-[#7D0C0C]">
          Join the <span className="underline">Tabla</span> <span>Franchise</span>
        </h2>
        <p className="text-base text-gray-700 leading-relaxed mt-4">
          Be part of a growing brand that’s redefining Indian dining across the
          country. Partner with us and bring Tabla to your city.
        </p>
        <button
          onClick={goToForm}
          className="mt-6 bg-[#7D0C0C] text-white px-8 py-3 cursor-pointer rounded-full font-semibold hover:bg-[#5c0808] transition shadow-md"
        >
          Become a Partner
        </button>
      </div>
    </motion.div>

    {/* Video Section */}
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="rounded-xl overflow-hidden border border-gray-200 shadow-md"
    >
      <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
        <iframe
          src="https://player.vimeo.com/video/951267091?h=a3aa651a1a&autoplay=1&muted=1&loop=1&title=0&byline=0&portrait=0"
          className="absolute top-0 left-0 w-full h-full"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title="Tabla Franchise Video"
        />
      </div>
    </motion.div>
  </div>
</section>


    </div>
  );
}
