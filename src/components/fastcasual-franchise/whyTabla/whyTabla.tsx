import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ChefHat, TrendingUp, Award, UtensilsCrossed, ArrowRight } from "lucide-react";

const bulletPoints = [
  "Available in most locations across the USA",
  "Comprehensive training & marketing support",
  "No need for a professional chef",
  "Highly scalable, turnkey model",
];

const features = [
  {
    icon: <ChefHat className="w-6 h-6 text-[#7D0C0C]" />,
    title: "Chef-Independent",
    desc: "Simplified operations designed for ease without expert chefs.",
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-[#7D0C0C]" />,
    title: "Growth Support",
    desc: "Full marketing and vendor support to maximize your ROI.",
  },
  {
    icon: <Award className="w-6 h-6 text-[#7D0C0C]" />,
    title: "Proven Legacy",
    desc: "A trusted brand identity built over 17+ successful years.",
  },
  {
    icon: <UtensilsCrossed className="w-6 h-6 text-[#7D0C0C]" />,
    title: "Dual Models",
    desc: "Options for Fast Casual or Fine Dining to suit your market.",
  },
];

const FastCasualSimpleDesign = () => {
  return (
    <section className="w-full bg-white text-gray-900 font-sans">
      
      {/* --- SIMPLE HERO --- */}
      <div className="relative h-[70vh] min-h-[500px] w-full bg-gray-900 flex items-center">
        <Image
          src="/FastCasual/fortworth.jpeg"
          alt="Franchise"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Franchise Opportunities <br /> 
            <span className="text-yellow-500">You Can’t Miss</span>
          </h1>
          <p className="text-gray-200 text-lg md:text-xl max-w-2xl mb-8">
            Join the Tabla family with a chef-independent model designed for maximum efficiency and high-speed growth.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-yellow-500 text-black font-bold py-4 px-8 rounded-md hover:bg-yellow-400 transition"
          >
            Get Started <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* --- INFO SECTION --- */}
      <div className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#7D0C0C] mb-6">
              Why Choose Tabla?
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Our model is built for scalability. We have perfected the system so you can run a high-end kitchen without the high-end complexity.
            </p>
            <div className="space-y-4">
              {bulletPoints.map((point, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-green-600 w-5 h-5 shrink-0" />
                  <span className="text-gray-800">{point}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[400px] rounded-xl overflow-hidden shadow-lg">
            <Image src="/Invest/i-3.jpg" alt="Interior" fill className="object-cover" />
          </div>
        </div>
      </div>

      {/* --- FEATURES GRID --- */}
      <div className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Core Benefits</h2>
            <div className="w-16 h-1 bg-yellow-500 mx-auto"></div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-lg border border-gray-200 text-center hover:shadow-md transition">
                <div className="bg-orange-50 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- SIMPLE CTA --- */}
      <div className="bg-[#7D0C0C] py-16 px-6 text-center text-white">
        <h2 className="text-3xl font-bold mb-6">Ready to secure your territory?</h2>
        <Link 
          href="/contact" 
          className="inline-block bg-white text-[#7D0C0C] font-bold py-4 px-10 rounded-md hover:bg-gray-100 transition"
        >
          Apply Now
        </Link>
      </div>

    </section>
  );
};

export default FastCasualSimpleDesign;