import Image from "next/image";

const steps = [
  {
    iconBg: "bg-yellow-400",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-6 h-6 text-white"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3z" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 1v2m0 18v2m9-11h2M1 12h2m15.364 6.364l1.414 1.414M4.222 4.222l1.414 1.414m12.728 0l-1.414 1.414M4.222 19.778l1.414-1.414"
        />
      </svg>
    ),
    title: "Startup Investment",
    description: "$185K to $400K for Fast Casual\n$324K to $629K for Fine Dining",
  },
  {
    iconBg: "bg-red-400",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-6 h-6 text-white"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3z" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 1v2m0 18v2m9-11h2M1 12h2m15.364 6.364l1.414 1.414M4.222 4.222l1.414 1.414m12.728 0l-1.414 1.414M4.222 19.778l1.414-1.414"
        />
      </svg>
    ),
    title: "Initial Franchise Fees",
    description: "$36K for Fast Casual\n$45K for Fine Dining",
  },
  {
    iconBg: "bg-blue-700",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z"
        />
      </svg>
    ),
    title: "Brand Development Fund",
    description: "Contributing 2% of Gross Sales",
  },
  {
    iconBg: "bg-blue-700",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-6 h-6 text-white"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2a4 4 0 014-4h3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11h3a2 2 0 012 2v2a2 2 0 01-2 2h-3v-4z" />
      </svg>
    ),
    title: "Ongoing Royalty",
    description:
      "Payment of 6% of the Gross Sales for continued support and training",
  },
];

export default function FinancialSteps() {
  return (
    <section className="relative py-10 bg-black overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:space-x-8">
        {/* Left - Steps */}
        <div className="md:w-1/2">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-8 leading-snug">
            Financial <span className="text-[#9F0712]">Requirements</span>
          </h1>

          <div className="space-y-6">
            {steps.map(({ iconBg, icon, title, description }, i) => (
              <div key={i} className="flex items-start space-x-4">
                <div
                  className={`p-3 rounded-lg ${iconBg} flex items-center justify-center flex-shrink-0`}
                >
                  {icon}
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-300">{title}</h3>
                  <p className="text-gray-500 whitespace-pre-line mt-1 text-sm">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Card */}
        <div className="md:w-1/2 mt-8 md:mt-0 relative flex justify-center px-2 sm:px-0">
          <div className="bg-white rounded-2xl shadow-xl p-4 max-w-sm w-full mx-auto relative financial-card">
            <div className="rounded-xl overflow-hidden h-48">
              <Image
                src="/Contact/tree.jpg"
                alt="Tree"
                width={320}
                height={192}
                className="object-cover w-full h-full"
                priority
              />
            </div>
            <div className="mt-3 text-gray-900 font-semibold text-base text-center">
              Franchise
            </div>
            <div className="flex items-center justify-center space-x-3 text-xs text-gray-500 mt-1">
              <span>Fast Casual</span>
              <span>|</span>
              <span>Fine Dining</span>
            </div>
            <div className="flex justify-center space-x-4 mt-4 text-gray-400">
              {/* Icons here if needed */}
            </div>

            {/* Call to Action Button */}
            <div className="mt-12 text-center px-4 sm:px-0">
              <a
                href="#apply-now"
                className="inline-block bg-red-700 hover:bg-red-800 hover:text-white text-white px-8 py-3 rounded-full text-base font-semibold shadow-lg transition-transform transform hover:scale-105"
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
