'use client';

import { useRouter } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from 'react';
import {
  Home, Sofa, Package, PartyPopper, DollarSign, Flag, Monitor, UserCheck, FileText, Star, Wine, Megaphone, MapPin, Cpu,
} from 'lucide-react';

function InfoItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="text-2xl" aria-hidden="true">{icon}</div>
      <div>
        {label && <p className="text-lg font-semibold text-gray-800">{label}</p>}
        <p className="text-sm text-gray-600">{value}</p>
      </div>
    </div>
  );
}

const inclusions = [
  {
    icon: <Home />,
    title: 'Construction and Leasehold Improvements',
    subtitle: 'Building and Renovations',
    description:
      'Build your unit and leasehold improvements to meet the standards set by Tabla from a brand and operational perspective.',
    img: '/Investment/construct2.webp',
  },
  {
    icon: <Sofa />,
    title: 'Furniture, Fixtures, and Equipment',
    subtitle: 'Office and Store Setup',
    description: 'Furniture and equipment needed to fully furnish the space.',
    img: '/Investment/lake.webp',
  },
  {
    icon: <Package />,
    title: 'Initial Inventory',
    subtitle: 'Stock and Supplies',
    description:
      'Article items necessary for unit operations including ingredients, packaging, etc.',
    img: '/Investment/intial.webp',
  },
  {
    icon: <PartyPopper />,
    title: 'Marketing for Grand Opening',
    subtitle: 'Launch Campaign',
    description:
      'Targeted local and social media campaigns to create hype and drive traffic on opening day.',
    img: '/Investment/post.webp',
  },
  {
    icon: <DollarSign />,
    title: 'Initial Working Capital',
    subtitle: 'Operational Funds',
    description:
      'Payment of initial costs for payroll, inventory, utilities, and operating costs before revenue starts generating.',
    img: '/Investment/intialinvest.webp',
  },
  {
    icon: <Flag />,
    title: 'Eye-catching Branded Signage',
    subtitle: 'Brand Visibility',
    description:
      'Branded indoor and outdoor signage to increase visibility while enhancing our brand.',
    img: '/Investment/signage.webp',
  },
  {
    icon: <Monitor />,
    title: 'Restaurant Software Systems',
    subtitle: 'Technology Setup',
    description:
      'Modern point-of-sale and inventory management and reservations software to function seamlessly on a daily basis.',
    img: '/Investment/system.webp',
  },
  {
    icon: <UserCheck />,
    title: 'Training and Onsite Support',
    subtitle: 'Onsite Support',
    description:
      'Onsite training and support for the opening and staff training prior to the launch.',
    img: '/Investment/Support.webp',
  },
  {
    icon: <FileText />,
    title: 'Operations Manuals and SOP (Standard Operating Procedures)',
    subtitle: 'Operations Manuals',
    description:
      'In place to ensure that the food quality and customer experience is consistent.',
    img: '/Investment/op.webp',
  },
];

const cards = [
  {
    icon: <DollarSign />,
    title: 'Royalty',
    subtitle: '6% of Gross Sales/Week',
    desc: 'We utilize the royalty funds to ensure your success by providing continued support and training.',
  },
  {
    icon: <Megaphone />,
    title: 'Brand Development Fund',
    subtitle: '2% of Gross Revenue/Week',
    desc: 'We run constant brand awareness campaigns and business development initiatives across all outlets.',
  },
  {
    icon: <MapPin />,
    title: 'Local Advertising',
    subtitle: '2% of Gross Revenue/Month',
    desc: 'Used for hyper-local marketing efforts to drive traffic and boost community presence.',
  },
  {
    icon: <Cpu />,
    title: 'Technology Fee',
    subtitle: '$500/month (Fast Casual) | $750/month (Fine Dining)',
    desc: 'Covers advanced systems to improve operations and elevate the customer experience.',
  },
];

const headings = [
  { title: 'Own Your Future', subtitle: 'Become a Tabla Franchisee Today' },
  { title: 'Serve Excellence', subtitle: 'Join the Tabla Legacy' },
  { title: 'A Taste of Success', subtitle: 'Launch Your Tabla Franchise' },
  { title: 'Craft Your Legacy', subtitle: 'Partner with Tabla Today' },
  { title: 'Elevate Dining', subtitle: 'Embark on Your Tabla Journey' },
  { title: 'Lead the Table', subtitle: 'Franchise with Tabla' },
];


export default function FranchiseDetails() {
  const [index, setIndex] = useState(0);
  const router = useRouter();

  const goToForm = () => {
    router.push("/contactUs");
  };

  useEffect(() => {
    const iv = setInterval(() => {
      setIndex((i) => (i + 1) % headings.length);
    }, 5000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="font-sans text-gray-800 overflow-x-hidden">
      <section className="relative bg-black text-white py-10  px-4 sm:px-5 md:px-16 lg:px-24 xl:px-32  xl:py-20 lg:text-12xl overflow-hidden min-h-[600px] md:min-h-[500px] lg:min-h-[800px] xl:min-h-[1000px] max-w-full">
        <div className="absolute inset-0 bg-black opacity-30">
          <Image
            src="/shared/aboutus03.webp"
            alt="Tabla Franchise"
            fill
            className="object-cover object-center opacity-60"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0" />
          <div className="absolute inset-0 bg-pattern opacity-10" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12 md:gap-20 px-4 sm:px-0">
          {/* Text Content */}
          <div className="space-y-6 md:space-y-8 text-left sm:mt-5 md:mt-25 px-4 sm:px-0">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-4xl font-extrabold font-serif leading-tight drop-shadow-lg">
              <span
                className="
                  bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-600
                  bg-clip-text text-transparent
                  font-bold px-2 sm:px-2
                  drop-shadow-md
                  tracking-wide
                  select-none
                  font-sans
                "
              >
                Tabla Franchise
              </span>
              <br />
              A Chance to be a Part of Tabla’s Legacy!
            </h1>
            <p className="text-base sm:text-lg md:text-xl leading-relaxed opacity-95 font-light drop-shadow-sm max-w-full sm:max-w-md md:max-w-full">
              Join a brand that blends tradition, innovation, and community. Choose your option - A cozy Fast Casual place or an elegant Fine Dining experience.
            </p>
            <button
              onClick={goToForm}
              className="relative inline-flex items-center justify-center px-8 sm:px-12 py-3 sm:py-4 text-base sm:text-lg font-bold text-[#892430] bg-white rounded-full shadow-lg cursor-pointer overflow-hidden group transition-all duration-300
                hover:text-white hover:bg-gradient-to-r hover:from-[#b54e3c] hover:to-[#892430]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#b54e3c] to-[#892430] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
              <span className="relative z-10">Contact Now</span>
              <span
                className="absolute rounded-full bg-white opacity-20 w-0 h-0 group-hover:w-44 group-hover:h-44 transition-all duration-500 ease-out"
                style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
              />
            </button>
          </div>

          <div
            className="relative group perspective-1000 max-w-xs hidden sm:block sm:max-w-sm mx-auto md:mx-0 w-full px-4 sm:px-0"
            aria-live="polite"
            aria-atomic="true"
          >
            <div
              className="
                bg-white text-[#892430]
                rounded-2xl shadow-xl
                border border-orange-200
                backdrop-blur-sm cursor-pointer
                text-center
                p-6 sm:p-8
                relative
                md:absolute md:-bottom-12 md:left-1/2 md:-translate-x-1/2
                w-full sm:w-72
              "
              style={{ transformStyle: 'preserve-3d' }}
            >
              <h4 className="font-bold text-lg sm:text-xl mb-2">{headings[index].title}</h4>
              <p className="text-sm sm:text-base opacity-80">{headings[index].subtitle}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Breakdown */}
      <section className="py-20 px-6 sm:px-12 md:px-20 lg:px-28 xl:px-36 bg-gradient-to-br from-orange-50 to-orange-100 max-w-full overflow-hidden">
        <h2 className="text-4xl font-extrabold mb-16 text-center text-gray-900 max-w-4xl mx-auto tracking-tight">
          Investment Breakdown
        </h2>

        <div className="max-w-7xl mx-auto space-y-24 relative">
          <div className="hidden md:block absolute top-20 bottom-0 left-1/2 w-1 bg-gradient-to-b from-yellow-400 to-orange-500 rounded-full -translate-x-1/2" />

          {/* Fast Casual */}
          <div className="flex flex-col md:flex-row items-center gap-12 md:odd:flex-row-reverse max-w-full">
            {/* Image Container */}
            <div className="w-full md:w-1/2 rounded-2xl overflow-hidden shadow-xl border border-yellow-300 transition-transform duration-300 hover:scale-105">
              <Image
                src="/Investment/fastcasual.webp"
                alt="Fast Casual Restaurant interior with dining tables and chairs"
                width={800}
                height={450}
                className="w-full h-auto object-cover rounded-2xl filter saturate-110"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Content Card */}
            <div className="relative w-full md:w-1/2 bg-white rounded-3xl shadow-lg p-10 border border-yellow-300 max-w-lg">
              <div
                className="absolute -left-12 top-12 bg-gradient-to-tr from-yellow-400 to-orange-500 w-20 h-20 rounded-full flex items-center justify-center text-4xl text-white shadow-lg ring-4 ring-white"
                aria-hidden="true"
              >
                <Home />
              </div>

              <h3 className="text-3xl font-extrabold text-gray-900 mb-6">Fast Casual Restaurant</h3>
              <div className="space-y-6 text-gray-700 text-lg">
                <InfoItem icon={<DollarSign />} label="Startup Investment" value="$185,000 to $400,000" />
                <InfoItem icon={<FileText />} label="Franchise Fee" value="$36,000" />
                <InfoItem
                  icon={<Star />}
                  label="Description"
                  value="Ideal for entrepreneurs looking for a streamlined and profitable model with lower startup costs."
                />
              </div>
            </div>
          </div>

          {/* Fine Dining */}
          <div className="flex flex-col md:flex-row items-center gap-12 max-w-full">
            {/* Image Container */}
            <div className="w-full md:w-1/2 rounded-2xl overflow-hidden shadow-xl border border-red-400 transition-transform duration-300 hover:scale-105">
              <Image
                src="/Investment/finedine.webp"
                alt="Fine Dining Restaurant with elegant table setup"
                width={800}
                height={450}
                className="w-full h-auto object-cover rounded-2xl filter saturate-110"
                priority={false}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Content Card */}
            <div className="relative w-full md:w-1/2 bg-white rounded-3xl shadow-lg p-10 border border-red-400 max-w-lg">
              <div
                className="absolute -right-12 top-12 bg-gradient-to-tr from-red-400 to-yellow-400 w-20 h-20 rounded-full flex items-center justify-center text-4xl text-white shadow-lg ring-4 ring-white"
                aria-hidden="true"
              >
                <Wine />
              </div>

              <h3 className="text-3xl font-extrabold text-gray-900 mb-6">Fine Dining Restaurant</h3>
              <div className="space-y-6 text-gray-700 text-lg">
                <InfoItem icon={<DollarSign />} label="Startup Investment" value="$324,000 to $691,000" />
                <InfoItem icon={<FileText />} label="Franchise Fee" value="$45,000" />
                <InfoItem
                  icon={<Star />}
                  label="Description"
                  value="Perfect for owners seeking to provide a premium dining experience with higher revenue potential."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ongoing Investment Structure */}
     <section
  className="py-20 px-4 sm:px-8 md:px-16 lg:px-20 bg-white relative overflow-hidden max-w-full"
>
  {/* Image element aligned to left */}
  <div className="hidden md:block absolute top-0 left-0 w-1/5 h-full flex items-center">
    <Image
      src="/Investment/3d.png"
      alt="Investment graphic"
      width={300}   // adjust size as needed
      height={600}  // match section height or desired height
      className="object-contain"
      priority
    />
  </div>

  <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-start relative z-10 max-w-full px-2">
    {/* Your content here */}
    <div className="max-w-xl mx-auto text-left">
      <h2
        className="text-3xl sm:text-4xl md:text-5xl my-2 ml-5 font-extrabold mb-6 leading-tight
          bg-gradient-to-r from-[#b54e3c] via-[#892430] to-[#b54e3c]
          bg-clip-text text-transparent
          drop-shadow-lg"
      >
        Ongoing Investment
      </h2>
      <p className="text-black text-base sm:text-lg max-w-md mx-auto md:mx-0 leading-relaxed">
        Our ongoing investment model is designed to support your success from day one. You’ll benefit from industry-leading tools, marketing support, and hands-on guidance.
      </p>

      <div className="flex gap-4 mt-6 justify-start">
        <button
          onClick={goToForm}
          className="bg-[#7D0C0C] cursor-pointer text-white font-semibold py-3 px-6 rounded-xl shadow-lg transition hover:scale-105 hover:bg-[#a51111] duration-300"
        >
          Join Tabla Franchise
        </button>
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-full">
      {cards.map((card, i) => (
        <div
          key={i}
          className="bg-white shadow-lg rounded-2xl p-6 transform transition duration-300 hover:shadow-2xl hover:scale-105 hover:-translate-y-1 text-left flex flex-col"
        >
          {/* Decorative icon */}
          <div className="text-3xl mb-2" aria-hidden="true">{card.icon}</div>
          <h4 className="font-semibold text-gray-800 mb-1">{card.title}</h4>
          <p className="text-sm text-gray-600 font-medium mb-1">{card.subtitle}</p>
          <p className="text-sm text-gray-500">{card.desc}</p>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Investment Inclusions */}
      <section className="bg-[#0f121a] py-20 w-full md:px-30 space-y-12 overflow-hidden">
        <div className="text-left mb-12 max-w-none px-0">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Your Initial Startup Investment: What’s Included?
          </h2>
        </div>

        {inclusions.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col md:flex-row-reverse items-center bg-[#1f2735] rounded-xl border border-gray-700 shadow-md p-5 md:p-6 w-full"
          >
            <div className="w-full md:w-[320px] rounded-lg overflow-hidden border-4 border-white mb-4 md:mb-0 flex-shrink-0">
              {item.img ? (
                <Image
                  src={item.img}
                  alt={item.title}
                  width={480}
                  height={270}
                  className="w-full h-40 md:h-full object-cover rounded-lg"
                  style={{ aspectRatio: '16/9' }}
                  sizes="(max-width: 768px) 100vw, 480px"
                  priority={idx < 2}
                />
              ) : (
                <div
                  className="flex items-center justify-center w-full h-40 md:h-full text-white text-5xl drop-shadow-lg bg-gradient-to-br from-[#b54e3c] to-[#892430] rounded-lg"
                  aria-hidden="true"
                >
                  {item.icon}
                </div>
              )}
            </div>

            <div className="hidden md:flex relative justify-center items-center w-8 mx-6">
              <div className="border-l border-gray-700 h-24"></div>
              <div className="absolute bg-[#f3704b] w-3 h-3 rounded-full left-1/2 -translate-x-1/2"></div>
            </div>

            <div className="flex-1 max-w-none px-2 sm:px-6 text-left">
              <h3 className="text-white text-2xl font-semibold mb-1">{item.title}</h3>
              {item.subtitle && <h4 className="text-[#f3704b] font-semibold mb-2">{item.subtitle}</h4>}
              {item.description && (
                <p className="text-gray-400 text-sm md:text-base leading-relaxed">{item.description}</p>
              )}
            </div>
          </div>
        ))}
      </section>

      {/* Call To Action */}
      <section className="relative bg-black text-white md:min-h-[400px] md:pt-20 py-12 overflow-hidden px-4 sm:px-8 md:px-16 max-w-3xl mx-auto text-center max-w-full px-2">
        <div className="absolute inset-0">
          <Image
            src="/Investment/tabla.webp"
            alt="Tabla Ambience"
            fill
            className="object-cover opacity-30"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-[#892430]/80 mix-blend-multiply" />
        </div>

        <div className="relative z-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 leading-snug">
            Join a brand that values authenticity and unforgettable guest experiences.
          </h2>
          <p className="text-lg opacity-90 mb-6">
            Ready to take the first step? Contact us today to schedule a consultation and start your Tabla journey!
          </p>
          <button
            onClick={goToForm}
            className="bg-white cursor-pointer text-[#892430] px-8 py-3 rounded-full font-semibold hover:bg-yellow-100 transition hover:scale-105"
          >
            Contact Now
          </button>
        </div>
      </section>
    </div>
  );
}
