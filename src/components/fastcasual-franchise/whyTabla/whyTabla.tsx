import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle,
  ChefHat,
  TrendingUp,
  Award,
  UtensilsCrossed,
} from "lucide-react";

const bulletPoints: string[] = [
  "Available in most locations across the USA",
  "Comprehensive training & marketing support",
  "No need for a professional chef",
  "Highly scalable, turnkey model",
];

const features = [
  {
    icon: <ChefHat className="w-6 h-6 text-[#7D0C0C]" />,
    title: "Chef-Independent Model",
    desc: "Operations designed for ease and scalability without needing expert chefs.",
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-[#7D0C0C]" />,
    title: "Growth-Focused Support",
    desc: "Ongoing training, marketing, and vendor relationships to maximize ROI.",
  },
  {
    icon: <Award className="w-6 h-6 text-[#7D0C0C]" />,
    title: "Established Since 2008",
    desc: "Strong brand identity built on quality, consistency, and trust.",
  },
  {
    icon: <UtensilsCrossed className="w-6 h-6 text-[#7D0C0C]" />,
    title: "Two Franchise Models",
    desc: "Choose between fast casual and fine dining — both backed by proven systems.",
  },
];

const FastCasualSection = () => {
  return (
    <section className="bg-gradient-to-br from-[#FFF8F3] via-[#FAF5F0] to-[#FFFFFF] py-24 px-6 sm:px-10 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
        {/* Left Content */}
        <div className="md:col-span-7 space-y-8 text-center md:text-left">
          <div className="inline-flex items-center gap-3 bg-[#7D0C0C]/10 text-[#7D0C0C] px-4 py-2 rounded-full font-semibold text-sm w-fit mx-auto md:mx-0">
            Fast Casual Franchise Opportunity
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight text-[#7D0C0C]">
            Franchise Opportunities You <span className="text-yellow-500">Can’t Miss</span>
          </h2>

          <div className="container mx-auto px-6 py-5">
            <p className="text-gray-700 text-xl leading-relaxed max-w-3xl mx-auto">
              Tabla&apos;s fast casual franchise model is second to none — proven to generate{" "}
              <span className="font-semibold text-[#7D0C0C] hover:text-[#a02020] transition-colors duration-300">
                1.8x more sales
              </span>{" "}
              on average than non-franchise competitors. With nationwide availability, chef-independent operations,
              and turnkey support, it&apos;s the perfect entry into the booming Indian food market.
            </p>
          </div>

          <div className="bg-white border border-gray-200 shadow-lg mb-5 rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <ul className="space-y-5 text-left text-base text-gray-800">
              {bulletPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-4">
                  <CheckCircle className="text-yellow-500 w-6 h-6 mt-1 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Content */}
        <div className="md:col-span-5 relative">
          <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-[#fce0a2]">
            <Image
              src="/FineDine/Crousel/01.webp"
              alt="Indian fast casual franchise USA"
              layout="intrinsic"
              width={600} // specify width
              height={500} // specify height
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 450px"
              priority
            />
          </div>
        </div>
      </div>

      {/* Why Tabla Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-screen-xl mx-auto px-4">
          {/* Heading */}
          <h2 className="text-4xl font-extrabold text-gray-900 leading-tight text-center mb-8">
            Why Tabla Leads the Fast Casual Revolution
          </h2>

          {/* Description */}
          <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            With a rich legacy <span className="font-bold text-black">since 2008,</span> Tabla delivers authentic Indian fusion cuisine
            through two successful models — fast casual & fine dining. From vendor support to customer experience, every detail is built to help franchisees succeed.
          </p>

          {/* Stat cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 shadow-xl rounded-xl text-center hover:scale-105 hover:shadow-2xl transition-transform duration-300"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-3xl font-semibold text-gray-900">{index + 1}</h3>
                <p className="text-xl text-gray-600 mt-4">{feature.title}</p>
                <p className="text-md text-gray-500 mt-2">{feature.desc}</p>
              </div>
            ))}
          </div>

          {/* Explore More Button */}
          <div className="mt-12 text-center">
            <Link
              href="/contact"
              className="inline-block bg-red-800 text-white text-lg font-medium py-4 px-8 rounded-full hover:bg-red-600 hover:shadow-lg transition duration-300"
            >
              Explore More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FastCasualSection;
