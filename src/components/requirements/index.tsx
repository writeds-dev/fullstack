import { CheckCircle, Leaf, User, Crown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function FinancialRequirement() {
  return (
    <section className="bg-white px-4 sm:px-6 lg:px-12 py-24">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        {/* Left Content */}
        <div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 flex items-center gap-3 mb-6">
            <Leaf className="w-9 h-9 text-green-700" />
            Financial Requirement
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            To successfully launch and operate a Tabla Restaurant Franchise, it&apos;s essential to understand the financial commitment involved. Your investment not only secures the brand, systems, and support but also sets the foundation for long-term success.
          </p>

          <div className="relative rounded-xl overflow-hidden shadow-lg h-64 sm:h-72">
            <Image
              src="/SVG/r-2.webp"
              alt="Tabla Financial Investment"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black opacity-20"></div>
          </div>
        </div>

        {/* Right Features */}
        <div className="space-y-8">
          {/* Feature Block */}
          {[
            {
              icon: <Leaf className="w-7 h-7 text-green-700" />,
              bg: "bg-green-100",
              title: "Startup Investment",
              description: (
                <>
                  $185K to $400K for Fast Casual <br />
                  $324K to $629K for Fine Dining
                </>
              ),
            },
            {
              icon: <CheckCircle className="w-7 h-7 text-emerald-800" />,
              bg: "bg-white",
              wrapperBg: "bg-emerald-800 text-white",
              title: "Initial Franchise Fee",
              description: (
                <>
                  $36K for Fast Casual <br />
                  $45K for Fine Dining
                </>
              ),
            },
            {
              icon: <User className="w-7 h-7 text-yellow-700" />,
              bg: "bg-yellow-100",
              title: "Brand Development Fund",
              description: "Contributing 2% of Gross Sales",
            },
            {
              icon: <Crown className="w-7 h-7 text-red-700" />,
              bg: "bg-red-100",
              title: "Ongoing Royalty",
              description: "6% of Gross Sales for continued support and training",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-4 p-5 rounded-xl shadow-md ${
                item.wrapperBg || "bg-gray-50"
              }`}
            >
              <div className={`p-3 rounded-full shadow-md ${item.bg}`}>
                {item.icon}
              </div>
              <div>
                <h3 className="text-lg text-black font-semibold">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm sm:text-base text-black dark:text-black">
                  {item.description}
                </p>
              </div>
            </div>
          ))}

          <div className="pt-6">
            <Link
              href="#home-form"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-3 text-base font-semibold rounded-lg transition duration-200 shadow-md"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
