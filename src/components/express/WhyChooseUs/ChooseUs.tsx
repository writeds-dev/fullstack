import { CheckCircle2, Phone } from "lucide-react"

const TablaExpress = () => {
  const features = [
    {
      title: "Indian food is underrepresented in fast-casual",
      desc: "Quick setup and flexible placement across high-traffic locations.",
    },
    {
      title: "Consumer demand favors speed quality",
      desc: "Strong appeal to Gen Z, Millennials & busy professionals.",
    },
    {
      title: "Works perfectly for urban & student markets",
      desc: "Faster service equals higher daily order volume and throughput.",
    },
    {
      title: "Familiar format, bold flavors",
      desc: "Strong alignment with delivery & takeout",
    },
  ]

  return (
    <div className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <p className="text-red-800 font-semibold text-sm mb-3 uppercase tracking-wider">Why Choose Us</p>
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            THE <span className="text-red-800">INDIAN</span> EXPRESS MODEL
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Combining national brand power with the surgical efficiency of a modern QSR operation. We redefine
            what&apos;s possible for investors.
          </p>
        </div>

        {/* Contact Info */}
        <div className="flex items-center justify-center gap-3 mb-12 pb-12 border-b border-gray-200">
          <Phone className="text-red-800 w-5 h-5" />
          <p className="text-black font-semibold">+1 (689) 698-9212</p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {features.map((item, index) => (
            <div key={index} className="p-8 border border-gray-200 hover:border-red-800 transition-all">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="text-red-800 w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-black mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TablaExpress
