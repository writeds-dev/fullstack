import Image from "next/image";

const steps = [
  {
    iconSrc: "/req/2.svg",
    title: "Startup Investment",
    description:
      "$185K to $400K for Fast Casual\n$324K to $629K for Fine Dining",
  },
  {
    iconSrc: "/req/3.svg",
    title: "Initial Franchise Fees",
    description: "$36K for Fast Casual\n$45K for Fine Dining",
  },
  {
    iconSrc: "/req/4.svg",
    title: "Brand Development Fund",
    description: "Contributing 2% of Gross Sales",
  },
  {
    iconSrc: "/req/1.svg",
    title: "Ongoing Royalty",
    description:
      "Payment of 6% of the Gross Sales for continued support and training",
  },
];

export default function FinancialSteps() {
  return (
    <section id="requirements" className="bg-gray-900 py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row gap-12">
        {/* Left: Financial Steps */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-red-800 mb-10">
            Financial <span className="text-white">Requirements</span>
          </h2>

          <div className="space-y-6">
            {steps.map(({ iconSrc, title, description }, i) => (
              <div
                key={i}
                className="flex items-start gap-5 p-5 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm shadow-md hover:shadow-lg hover:scale-[1.02] transition duration-300"
              >
                <div className="w-14 h-14 flex items-center justify-center bg-white rounded-full shadow-lg">
                  <Image
                    src={iconSrc}
                    alt={title}
                    width={32}
                    height={32}
                    className="object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{title}</h3>
                  <p className="whitespace-pre-line text-gray-300 mt-1 leading-relaxed text-base sm:text-lg">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Franchise CTA Card */}
        <div className="w-full lg:w-1/2 flex justify-center items-center">
          <div className="w-full max-w-md bg-gradient-to-tr from-green-800 to-green-700 rounded-3xl shadow-2xl overflow-hidden transform transition-transform hover:scale-105">
            <div className="rounded-t-3xl overflow-hidden">
              <Image
                src="/shared/tree.jpg"
                alt="Restaurant Franchise Investment"
                width={600}
                height={300}
                className="w-full h-56 object-cover"
                priority
              />
            </div>
            <div className="p-8 text-center space-y-4">
              <h3 className="text-3xl font-bold text-white">Franchise Options</h3>
              <div className="flex justify-center items-center gap-4 text-lg font-medium text-green-200">
                <span>Fast Casual</span>
                <span className="text-white">|</span>
                <span>Fine Dining</span>
              </div>
              <a
                href="#apply-now"
                className="inline-block mt-4 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg transition hover:scale-110 focus:outline-none focus:ring-4 focus:ring-orange-300"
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
