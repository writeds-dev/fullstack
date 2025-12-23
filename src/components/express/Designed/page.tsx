import { Zap, TrendingUp, Users } from "lucide-react"

const TablaExpressSection = () => {
  const features = [
    {
      title: "Streamlined Kitchen",
      desc: "An efficient kitchen & labor model designed for high-speed QSR operations.",
      icon: <Zap className="w-6 h-6" />,
    },
    {
      title: "Efficiency",
      desc: "Faster service equals higher daily order volume without sacrificing quality.",
      icon: <TrendingUp className="w-6 h-6" />,
    },
    {
      title: "Modern Dining",
      desc: "Perfect for Gen Z, Millennials & professionals seeking quick Indian-Chinese fusion.",
      icon: <Users className="w-6 h-6" />,
    },
  ]

  return (
    <div className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-black mb-3">Menu Built for Speed & Flavor</h3>
          <p className="text-gray-600 text-lg">
            Consistent taste across every location without sacrificing authenticity.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 p-6 border border-gray-200 hover:border-red-800 transition-all"
            >
              <div className="text-red-800 flex-shrink-0">{item.icon}</div>
              <div>
                <h3 className="font-bold text-lg text-black mb-2">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Section */}
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Left Image */}
          <div className="w-full lg:w-1/2">
            <div className="relative">
              <div className="absolute -top-4 -left-4 z-10 bg-red-800 text-white px-6 py-4">
                <p className="text-xl font-bold uppercase">Express</p>
                <p className="text-xs uppercase font-semibold">Model 2025</p>
              </div>
              <img src="/express/8.jpg" alt="Tabla Express Kitchen" className="w-full h-[500px] object-cover" />
            </div>
          </div>

          {/* Right Text Content */}
          <div className="w-full lg:w-1/2">
            <p className="text-red-800 font-semibold text-sm uppercase tracking-wider mb-4">Designed to Scale Fast</p>

            <h2 className="text-4xl font-bold text-black leading-tight mb-6">
              The Indian Restaurant Express Model for Today&apos;s Investor
            </h2>

            <p className="text-lg text-black mb-6">
              Tabla Express combines the power of a national brand with the efficiency of a QSR Express operation.
            </p>

            <div className="space-y-3 text-black mb-8">
              <p>• Best for quick setup across high-traffic locations.</p>
              <p>• Perfect for Indian Restaurant Express USA expansion.</p>
              <p>• Signature Curries, Entrees, and Bowls built for speed and readily available.</p>
            </div>

            <div className="border-l-4 border-red-800 pl-6 py-4 bg-gray-50">
              <h4 className="text-xl font-semibold text-black mb-4">
                Tabla Express delivers bold flavors, quick service, high volume, and scalable success for urban
                lifestyles
              </h4>
              <button className="bg-red-800 text-white px-8 py-3 hover:bg-black transition-colors uppercase font-semibold text-sm tracking-wider">
                Get Express Overview
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TablaExpressSection
