'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Mail, Coffee, ForkKnife, CheckCircle, Handshake, Leaf, TrendingUp } from 'lucide-react';
import type { ReactElement } from 'react';

interface Feature {
  title: string;
  icon: ReactElement;
  desc: string;
  featured?: boolean;
}

const features: Feature[] = [
  {
    title: "Real Indian Cuisine",
    icon: <ForkKnife size={32} className="text-[#B04F4F]" aria-label="Fork and Knife icon" />,
    desc: "An impeccable mix of real Indian cuisine and modern fusion."
  },
  {
    title: "Both Fine Dining and Fast Casual",
    icon: <Coffee size={32} className="text-[#B04F4F]" aria-label="Coffee icon" />,
    desc: "Both fine dining and fast casual options under one brand.",
    featured: true
  },
  {
    title: "Consistent Quality",
    icon: <CheckCircle size={32} className="text-[#B04F4F]" aria-label="Check circle icon" />,
    desc: "Consistent quality across our sites as each location uses our chef-driven recipes and fresh ingredients."
  },
  {
    title: "Indian Hospitality",
    icon: <Handshake size={32} className="text-[#B04F4F]" aria-label="Handshake icon" />,
    desc: "An experiential difference as each guest will be greeted with warmth that is rooted in Indian hospitality."
  },
  {
    title: "Menu for Everyone",
    icon: <Leaf size={32} className="text-[#B04F4F]" aria-label="Leaf icon" />,
    desc: "Menu for everyone — diverse choices that appeal to vegans, vegetarians, gluten-free, and meat-lovers."
  },
  {
    title: "Marketable Brand",
    icon: <TrendingUp size={32} className="text-[#B04F4F]" aria-label="Trending up icon" />,
    desc: "Marketable brand that has been successful at locations using consistent practices."
  },
];

const packages = [
  {
    title: "Full-Service Dining",
    image: "/FineDine/11.jpg",
    description: "Comfortable seating arrangement for in-house fine dining with seating for 90 to 150 guests."
  },
  {
    title: "Expansive Menu",
    image: "/FineDine/10.png",
    description: "Indian, Chinese, and Thai cuisine with authentic flavors and fusion dishes."
  },
  {
    title: "Full Bar",
    image: "/Mission/cocktail.jpg",
    description: "Enhance the dining experience with alcoholic (optional) and non-alcoholic beverages."
  },
  {
    title: "Events",
    image: "/Mission/event1.jpeg",
    description: "Host special occasions and celebrations at your location."
  }
];

const backgrounds = [
  "/FineDine/Crousel/05.jpg",
  "/FineDine/Crousel/04.jpg",
  "/FineDine/Crousel/01.jpg",
  "/FineDine/Crousel/03.jpg"
];

const sliderData = [
  {
    img: '/FineDine/Crousel/01.jpg',
    title: 'Calm',
    description: 'An atmosphere of peace and quiet where you can relax and enjoy your meal without any distractions. The right backdrop to slow down, enjoy good food, and have great conversations.',
  },
  {
    img: '/FineDine/Crousel/0.2.jpg',
    title: 'Cozy',
    description: 'A warm and comfortable environment that makes you feel relaxed and at home. It’s a welcoming vibe that allows you to make yourself comfortable, regardless if you are sharing a meal alone, with family or friends.',
  },
  {
    img: '/FineDine/Crousel/03.jpg',
    title: 'Special',
    description: 'The atmosphere will make your meal feel special, from the inviting lighting, to the tasteful decor, it makes your meal feel like an occasion by adding celebratory vibe that remains as memories.',
  },
  {
    img: '/FineDine/Crousel/04.jpg',
    title: 'Friendly',
    description: 'Expect to have friendly and caring service in a welcoming environment. The staff will check to ensure that you have everything you need, while making you feel valued and cared for, while you are their guest.',
  },
];

export default function FineDiningPage() {
  const router = useRouter();

  useEffect(() => {
    router.prefetch('/contactUs');
  }, [router]);

  const [current, setCurrent] = useState(0);
  const [currentBg, setCurrentBg] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === sliderData.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? sliderData.length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev === backgrounds.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="font-sans text-gray-800 overflow-x-hidden">
      {/* Hero section */}
      <section className="relative w-full h-screen overflow-hidden" aria-label="Hero section">
        {/* Background Image Slider */}
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <AnimatePresence initial={false}>
            <motion.div
              key={currentBg}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${backgrounds[currentBg]})` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
            >
              <div className="absolute inset-0 bg-black/60" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 h-full container mx-auto px-4 sm:px-8 md:px-16 grid md:grid-cols-12 items-center gap-16">
          {/* Left Text Column */}
          <motion.div
            className="md:col-span-6 space-y-6"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h1
              className="mx-auto max-w-3xl text-center md:text-left text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 drop-shadow-lg"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Tabla Fine-Dining Premium Indian Restaurant Experience
            </h1>

            <p className="text-lg text-gray-200 max-w-xl">
              Searching for somewhere special that will provide you with fantastic Indian food at the same time? Tabla Fine Dining is where rich authentic flavor meets a stunning modern atmosphere.
            </p>

            <Link href="/contactUs" legacyBehavior>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex bg-[#7D0C0C] hover:bg-[#600808] text-white px-6 py-3 rounded-full font-semibold shadow-lg transition cursor-pointer items-center gap-2"
                aria-label="Contact Us"
              >
                <Mail size={20} aria-hidden="true" />
                Contact Us
              </motion.a>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Must-Experience Packages */}
      <section className="bg-white text-gray-900 py-24 px-6 md:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4 md:gap-0">
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Must <em className="italic font-serif text-[#7D0C0C]">experience</em> FineDine
            </h2>
            <p className="text-gray-600 mt-4 md:mt-0 max-w-md text-lg">
              Indulge in our carefully crafted packages to immerse you in the most captivating and transformative food adventures.
            </p>
          </div>
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {packages.map((pkg, idx) => (
              <motion.div
                key={pkg.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-2xl shadow-lg group cursor-pointer bg-white hover:shadow-2xl transition-shadow duration-300"
              >
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  width={400}
                  height={300}
                  className="w-full h-[300px] object-cover transition-transform duration-500 ease-in-out transform group-hover:scale-105"
                  priority={idx === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white drop-shadow-lg">{pkg.title}</h3>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-md text-white bg-black/60 p-4 rounded-xl">{pkg.description}</p>
                </div>
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#7D0C0C] group-hover:shadow-[0_0_15px_2px_#7D0C0C] rounded-2xl transition-all duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our True Beliefs */}
      <section
        className="relative text-gray-900 py-24 px-6 md:px-20 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('/shared/leafe.png')" }}
        aria-label="Our True Beliefs"
      >
        <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-16 z-10">
          <motion.div
            className="space-y-10 flex flex-col"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-serif font-semibold text-white leading-tight">
              What Tabla Franchise{" "}
              <span className="italic bg-white p-3 text-[#7D0C0C] mt-2"> Believes in...</span>
            </h2>
          </motion.div>
          <motion.div
            className="grid gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            {[
              {
                title: "Start Strong with Expert Support ",
                icon: "🙎‍♂️",
                desc: "We don’t just hand the keys to a new food business and wish you luck. We walk with you every step of the way, from hands-on initial training to personal onsite support.",
                highlight: true,
              },
              {
                title: "A Premium Brand for Guests to Trust ",
                icon: "👤",
                desc: "We are not simply a restaurant name — we are a name that people recognize and relate to for quality, elegance, and superior experience in modern Indian dining.",
                highlight: false,
              },
              {
                title: "A Culinary Journey Like No Other ",
                icon: "🌿",
                desc: "From Thai and Indian classics to globally inspired fusion dishes, our menu covers a wide spectrum of styles and flavor profiles that incline our guests to return time and again.",
                highlight: true,
              },
              {
                title: "Create Moments that Matter ",
                icon: "✈️",
                desc: "As a franchisee, you aren't just serving food — you are helping create memorable moments that will last a lifetime. ",
                highlight: false,
              },
              {
                title: "A Proven Path Plan for Growth",
                icon: "⭐",
                desc: "With successful locations full of customers and a strong record of profitability Tabla has proven that the brand works — and you would be part of a new concept.",
                highlight: true,
              },
            ].map((item, i) => (
              <div
                key={item.title}
                className={`flex items-start gap-4 p-6 rounded-3xl transition-all duration-300 ${
                  item.highlight ? "bg-[#7D0C0C] text-white shadow-xl" : "bg-white border border-gray-300"
                }`}
              >
                <div
                  className="text-2xl w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-black"
                  aria-label={`Icon for ${item.title}`}
                >
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm mt-1 opacity-90">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Tabla */}
      <section className="bg-white py-24 px-6 md:px-16" aria-label="Why Choose Tabla">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <Image
              src="/FineDine/Tabla.jpg"
              alt="Tabla Chef"
              width={800}
              height={600}
              className="rounded-3xl shadow-lg w-full object-cover h-96"
              priority
            />
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight">
              How Tabla <span className="text-[#7D0C0C]"> Differs From Others</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-lg">
              Where authentic flavors meet modern elegance. Tabla redefines culinary excellence with handcrafted experiences and heartfelt hospitality.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-1 md:grid-cols-2 gap-8"
          >
            {features.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden p-6 rounded-3xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
              >
                <div className="mb-5 flex items-center justify-center w-16 h-16 rounded-full bg-[#B04F4F]/10 text-[#B04F4F] text-3xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  {item.icon}
                </div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2 transition-colors duration-300 group-hover:text-[#B04F4F]">
                  {item.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed transition-colors duration-300 group-hover:text-gray-700">
                  {item.desc}
                </p>
                <div className="absolute inset-0 rounded-3xl bg-[#B04F4F]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section
        className="relative bg-cover bg-center bg-no-repeat py-24 px-6 md:px-16"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1723744910476-19987e2bc32c?w=600&auto=format&fit=crop&q=60')",
        }}
        aria-label="Call to action section"
      >
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-[#5f0f0f]/85 backdrop-blur-sm" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center z-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
              Grab Your Opportunity
            </h2>
            <p className="text-gray-300 text-lg mb-8 max-w-xl">
              Bring the joy of fine dining to your area and create a legacy of unforgettable experiences.
            </p>
            <Link href="/contactUs" legacyBehavior>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full flex items-center justify-center gap-2 bg-red-700 hover:bg-red-800 text-white py-3 rounded-lg font-medium shadow-md transition cursor-pointer"
                role="button"
              >
                Contact Us
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </motion.a>
            </Link>
          </div>

          <div className="relative px-6 py-8 flex justify-center">
            {/* Video frame container with border and subtle shadow */}
            <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden ring-4 ring-red-700 ring-opacity-60">
             <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
  <video
    src="https://res.cloudinary.com/dv1bullaf/video/upload/v1748289909/cq42ujlx9rlhcx9c5lza.mp4"
    title="Tabla Franchise Video"
    className="w-full h-full"
    autoPlay
    muted={true} 
    controls
    playsInline
  />
</div>


              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4 text-center">
                  Tabla Franchise
                </h3>
                <Link href="/contactUs" legacyBehavior>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full flex items-center justify-center gap-2 bg-red-700 hover:bg-red-800 text-white py-3 rounded-lg font-medium shadow-md transition cursor-pointer"
                    role="button"
                  >
                    Contact Us
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.a>
                </Link>
              </div>

              {/* Checkmark badge at bottom-right */}
              <div className="absolute bottom-5 right-5 bg-green-500 rounded-full p-2 shadow-md">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
