import { Sun, Shield, HelpCircle, IndianRupee } from 'lucide-react';
import Image from "next/image";

const steps = [
  {
    iconBg: "bg-yellow-100",
    iconSrc: "req/2.svg", 
    title: "Startup Investment",
    description: "$185K to $400K for Fast Casual\n$324K to $629K for Fine Dining",
  },
  {
    iconBg: "bg-red-100",
    iconSrc: "/req/3.svg",
    title: "Initial Franchise Fees",
    description: "$36K for Fast Casual\n$45K for Fine Dining",
  },
  {
    iconBg: "bg-green-100",
    iconSrc: "/req/4.svg",
    title: "Brand Development Fund",
    description: "Contributing 2% of Gross Sales",
  },
  {
    iconBg: "bg-teal-100",
    iconSrc: "/req/1.svg",
    title: "Ongoing Royalty",
    description: "Payment of 6% of the Gross Sales for continued support and training",
  },
];

export default function FinancialSteps() {
  return (
    <section id="requirements" className="relative py-12 overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:space-x-8 space-y-10 md:space-y-0">
        {/* Left Content */}
        <div className="md:w-1/2">
          <h1 className="text-4xl xl:text-5xl font-extrabold text-red-800 mb-8 leading-snug">
            Financial <span className="text-white">Requirements</span>
          </h1>

          <div className="space-y-8">
            {steps.map(({ iconBg, iconSrc, title, description }, i) => (
              <article
                key={i}
                className="flex items-start space-x-6 cursor-default hover:bg-gray-800 hover:rounded-lg p-4 transition-all duration-300"
                role="group"
                aria-label={title}
                tabIndex={-1}
              >
                <div
                  className={`p-4 rounded-lg flex items-center justify-center flex-shrink-0 ${iconBg} shadow-lg`}
                >
                  {/* Render the image as the icon */}
                  <Image
                    src={iconSrc}
                    alt={title}
                    width={50} 
                    height={50} 
                    className="object-contain" 
                  />
                </div>
                <div>
                  <h3 className="font-bold text-2xl text-white">{title}</h3>
                  <p className="whitespace-pre-line mt-2 text-gray-300 leading-relaxed text-lg">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Right Card */}
        <div className="md:w-1/2 flex justify-center items-center px-6">
          <div className="bg-gradient-to-tr from-green-800 to-green-700 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden transform transition-transform duration-500 hover:scale-105">
            <div className="rounded-t-3xl overflow-hidden border-b border-green-600">
              <Image
                src="/shared/tree.jpg"
                alt="Tree"
                width={400}
                height={250}
                className="object-cover w-full h-auto"
                priority
              />
            </div>
            <div className="p-8 text-center">
              <h2 className="text-3xl font-semibold text-white mb-3">Franchise</h2>
              <div className="flex justify-center items-center space-x-6 font-semibold text-lg text-green-200 mb-6">
                <span>Fast Casual</span>
                <span className="text-white">|</span>
                <span>Fine Dining</span>
              </div>
              <a
                href="#apply-now"
                className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-10 py-3 rounded-full text-lg font-semibold shadow-lg transition-transform transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-orange-400"
              >
                Get Started Today
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
