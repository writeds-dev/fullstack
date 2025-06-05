import Image from "next/image";

const SunIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-7 h-7 text-white"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="3" strokeLinecap="round" strokeLinejoin="round" />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 1v3m0 16v3m9-12h3M1 12h3m15.364 6.364l2.121 2.121M4.222 4.222l2.121 2.121m12.728 0l-2.121 2.121M4.222 19.778l2.121-2.121"
    />
  </svg>
);

const ShieldIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="w-7 h-7 text-white"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z"
    />
  </svg>
);

const SupportIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-7 h-7 text-white"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2a4 4 0 014-4h3" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11h3a2 2 0 012 2v2a2 2 0 01-2 2h-3v-4z" />
  </svg>
);

const steps = [
  {
    iconBg: "bg-yellow-500",
    icon: SunIcon,
    title: "Startup Investment",
    description: "$185K to $400K for Fast Casual\n$324K to $629K for Fine Dining",
  },
  {
    iconBg: "bg-red-500",
    icon: SunIcon,
    title: "Initial Franchise Fees",
    description: "$36K for Fast Casual\n$45K for Fine Dining",
  },
  {
    iconBg: "bg-green-600",
    icon: ShieldIcon,
    title: "Brand Development Fund",
    description: "Contributing 2% of Gross Sales",
  },
  {
    iconBg: "bg-teal-600",
    icon: SupportIcon,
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
            {steps.map(({ iconBg, icon, title, description }, i) => (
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
                  {icon}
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
