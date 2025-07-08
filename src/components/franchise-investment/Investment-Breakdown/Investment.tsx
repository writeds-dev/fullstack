import React from 'react';
import {
  Home, DollarSign, FileText, Star, Wine, Megaphone, MapPin, Cpu,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link'; 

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

const Investment = () => {
  return (
    <div>
      <section className="py-20 px-6 sm:px-12 md:px-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#7D0C0C] tracking-tight mb-6 relative">
            Investment Breakdown
            <span className="block mx-auto mt-3 w-20 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full" />
          </h2>

          <div className="relative max-w-2xl mx-auto mt-6 text-gray-700">
            <p className="text-base sm:text-lg leading-relaxed font-medium bg-[#FFF7ED] px-5 py-4 rounded-lg shadow-sm border-l-4 border-yellow-400">
              <span className="absolute -left-3 top-4 w-2 h-2 bg-[#7D0C0C] rounded-full" />
              Choose a model that fits your goals — from quick-service concepts to premium dining spaces.
            </p>
          </div>
        </div>

        <div className="mt-20 space-y-28">
          {/* Fast Casual */}
          <div className="flex flex-col lg:flex-row items-center gap-14">
            {/* Image Section */}
            <div
              className="relative w-full lg:w-1/2 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-transform duration-500 transform hover:scale-105 border border-yellow-300"
              style={{ aspectRatio: '7 / 4.5', minHeight: '260px' }}
            >
              <Image
                src="/Investment/fc01.webp"
                alt="Franchise Furniture"
                layout="fill"
                objectFit="cover"
                className="rounded-3xl"
                priority
              />
            </div>

            {/* Info Card */}
            <div className="relative w-full lg:w-1/2 bg-white rounded-3xl border border-yellow-300 shadow-lg px-8 py-10 space-y-6 transition-transform duration-300 hover:shadow-2xl">
              {/* Accent Bar */}
              <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-yellow-400 to-orange-400 rounded-l-3xl" />

              {/* Title and Icon */}
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-gradient-to-tr from-yellow-400 to-orange-400 text-white p-3 rounded-full shadow-md">
                  <Home size={22} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Fast Casual Restaurant</h3>
              </div>

              {/* Investment Details */}
              <ul className="space-y-5 text-gray-700 text-base leading-relaxed">
                <InfoItem
                  icon={<DollarSign className="text-yellow-500" />}
                  label="Startup Investment"
                  value="$185,000 – $400,000"
                />
                <InfoItem
                  icon={<FileText className="text-yellow-500" />}
                  label="Franchise Fee"
                  value="$36,000"
                />
                <InfoItem
                  icon={<Star className="text-yellow-500" />}
                  label="Why This Model"
                  value="Perfect for entrepreneurs seeking high-efficiency and lower-cost entry into the Indian cuisine market."
                />
              </ul>
            </div>
          </div>

          {/* Fine Dining */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-14">
            {/* Image Section */}
            <div
              className="relative w-full lg:w-1/2 overflow-hidden rounded-3xl shadow-xl border border-red-300 transition-transform duration-500 hover:scale-105"
              style={{ aspectRatio: '8 / 4.5', minHeight: '260px' }}
            >
              <Image
                src="/Investment/finedine.webp"
                alt="Startup Investment Franchise"
                layout="fill"
                objectFit="cover"
                className="rounded-3xl"
                priority
              />
            </div>

            {/* Info Card */}
            <div className="relative w-full lg:w-1/2 bg-white rounded-3xl shadow-lg border border-red-300 px-8 py-10 overflow-hidden transition-transform duration-300 hover:shadow-2xl">
              {/* Accent Gradient Bar */}
              <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-red-500 to-yellow-300 rounded-l-3xl" />

              {/* Title + Icon */}
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-gradient-to-tr from-red-400 to-yellow-400 text-white p-3 rounded-full shadow-md">
                  <Wine size={22} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Fine Dining Restaurant</h3>
                  <p className="text-sm text-gray-500">Elegant & Elevated Experiences</p>
                </div>
              </div>

              {/* Investment Details */}
              <ul className="space-y-5 text-gray-700 text-base leading-relaxed">
                <InfoItem
                  icon={<DollarSign className="text-red-400" />}
                  label="Startup Investment"
                  value="$324,000 – $629,000"
                />
                <InfoItem
                  icon={<FileText className="text-red-400" />}
                  label="Franchise Fee"
                  value="$45,000"
                />
                <InfoItem
                  icon={<Star className="text-red-400" />}
                  label="Why This Model"
                  value="Perfect for owners looking to create a high-end Indian dining experience with elevated ambiance and revenue."
                />
              </ul>
            </div>
          </div>
        </div>
      </section>
    <section className="py-24 px-4 sm:px-8 md:px-16 lg:px-24 bg-[#F7F7F7] relative overflow-hidden">
        {/* Decorative Side Image */}
        <div className="hidden md:block absolute top-0 left-0 w-1/4 h-full pointer-events-none">
          <Image
            src="/Investment/3d.webp"
            alt="Ongoing Investment Image"
            width={320}
            height={600}
            className="h-full object-contain opacity-40"
            priority
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="bg-white rounded-3xl p-10 shadow-xl border border-[#f0e0e0] transition-all duration-300 hover:shadow-2xl hover:border-[#d4c6c6]">
            <h2 className="text-5xl font-extrabold bg-gradient-to-r from-[#d32f2f] via-[#7D0C0C] to-[#d32f2f] text-transparent bg-clip-text mb-6 leading-tight">
              Ongoing Investment
            </h2>
            <p className="text-gray-700 text-lg sm:text-xl leading-relaxed mb-6">
              Our ongoing investment model is designed to support your success from day one.
              Enjoy access to industry-leading tools, powerful marketing strategies, and dedicated support from our expert team.
            </p>

            <div className="flex items-center gap-4 mt-6">
              <span className="inline-block w-2 h-2 bg-[#7D0C0C] rounded-full animate-ping"></span>
              <Link href="/contact">
                <button className="bg-[#7D0C0C] text-white px-6 py-3 rounded-full shadow-md font-semibold transition-transform duration-300 hover:bg-[#a51111] hover:scale-105">
                  Join Tabla Franchise
                </button>
              </Link>
            </div>
          </div>

          {/* Right Content */}
          <div className="grid sm:grid-cols-2 gap-6">
            {cards.map((card, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:translate-y-3"
              >
                <div className="flex items-center justify-center mb-3">
                  <div className="bg-gradient-to-tr from-yellow-400 to-orange-500 text-white p-3 rounded-full shadow-lg">
                    {card.icon}
                  </div>
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-1">{card.title}</h4>
                <p className="text-sm text-[#a75b4e] mb-2 font-semibold">{card.subtitle}</p>
                <p className="text-sm text-gray-600">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Investment;
