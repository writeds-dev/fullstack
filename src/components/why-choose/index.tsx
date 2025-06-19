import { FaCheck } from "react-icons/fa";
import Image from "next/image";

export default function WhyChoose() {
  return (
    <section id="about" className="relative py-28 bg-gray-900 text-white overflow-hidden">
      {/* Title Section */}
      <h2 className="text-center text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight tracking-tight text-white drop-shadow-lg sm:drop-shadow-md bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-500 transform transition-all duration-300 ease-in-out hover:scale-105 hover:opacity-90">
        Tabla as Your Food{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 underline decoration-4 underline-offset-8 decoration-yellow-300">
          Restaurant Franchise Partner
        </span>
        ?
      </h2>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14 grid grid-cols-1 md:grid-cols-2 gap-16 items-center z-10 relative">
        
        {/* Image Section */}
        <div className="relative rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition-all duration-500 ease-in-out transform">
          <Image
            src="/About/tabla.webp"
            alt="Fast Casual Restaurant Franchise"
            width={600}
            height={800}
            className="object-cover w-full h-full rounded-2xl"
            priority
            draggable={false}
          />
        </div>

        {/* Content Section */}
        <div className="space-y-10">
          <h3 className="text-lg sm:text-xl mt-10 font-semibold text-white/80 drop-shadow-md text-center md:text-left">
            Franchised businesses consistently outperform non-franchise ones. According to Open for Opportunity research:
          </h3>
          
          {/* CTA Section */}
          <div className="mx-auto max-w-3xl bg-white/10 border border-white/20 backdrop-blur-lg rounded-3xl p-10 mt-10 text-center shadow-xl hover:shadow-lg hover:shadow-yellow-500/30 transition-all duration-500">
            <p className="text-white text-base sm:text-lg md:text-xl font-medium leading-relaxed tracking-wide">
              Partnering with{" "}
              <span className="text-yellow-400 font-semibold">
                Tabla Restaurant Franchise
              </span>{" "}
              means more than just business — it&apos;s a step into a legacy of modern Indian fine dining excellence. With proven systems, ongoing support, and a beloved menu, you&apos;re investing in more than a brand — you&apos;re joining a family of growth, flavor, and success.
            </p>
          </div>
        </div>
      </div>

      {/* Benefits Section: Cards */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14 mt-20">
        <h3 className="text-center text-2xl sm:text-3xl font-semibold text-white mb-10 bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-yellow-300 hover:via-yellow-400 hover:to-yellow-500 transition-all duration-300 ease-in-out transform hover:scale-105 drop-shadow-md">
          Why Franchise with Tabla?
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[ 
            { title: "Higher Sales", description: "Franchise restaurants earn 1.8 times higher sales than non-franchise establishments." },
            { title: "Job Creation", description: "They create 2.3 times more jobs, benefiting local economies." },
            { title: "Employee Growth", description: "Employees enjoy better wages, benefits, and growth opportunities." }
          ].map((benefit, index) => (
            <div key={index} className="bg-white/10 p-8 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 ease-in-out">
              <div className="flex items-center gap-6 mb-6">
                <div className="w-14 h-14 bg-[#9B1B1B] rounded-full flex items-center justify-center shadow-lg">
                  <FaCheck size={24} className="text-white" />
                </div>
                <h4 className="text-2xl font-semibold text-white">{benefit.title}</h4>
              </div>
              <p className="text-base sm:text-lg leading-relaxed text-white/90">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
