import React from 'react'

const Beliefs = () => {
  return (
    <div>
         <section
        className="relative text-white py-24 px-6 md:px-20 bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: "url('/FineDine/leafe.webp')" }}
        aria-label="Our True Beliefs"
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-0" />

        <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 items-start gap-16 z-10">
          {/* Left Column */}
          <div className="space-y-8">
            <h2 className="text-4xl sm:text-5xl font-serif font-semibold leading-tight">
              What Tabla Franchise{' '}
              <span className="italic font-bold text-[#F3A847] bg-white/10 px-3 py-1 rounded">
                Believes in...
              </span>
            </h2>
            <p className="text-lg text-gray-200 max-w-lg">
              Our core principles are designed to guide every franchisee on a journey
              of support, quality, innovation, and lasting impact.
            </p>
          </div>

          {/* Right Grid */}
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              {
                title: 'Start Strong with Expert Support',
                icon: '🙎‍♂️',
                desc: 'We walk with you every step of the way, from hands-on training to personal onsite support.',
              },
              {
                title: 'A Premium Brand for Guests to Trust',
                icon: '👤',
                desc: "Tabla is more than a name—it's a trusted symbol of excellence in modern Indian dining.",
              },
              {
                title: 'A Culinary Journey Like No Other',
                icon: '🌿',
                desc: 'Our diverse menu brings guests back again and again for unforgettable flavor journeys.',
              },
              {
                title: 'Create Moments that Matter',
                icon: '✈️',
                desc: 'You\'re not just serving food—you’re crafting meaningful moments for every guest.',
              },
              {
                title: 'A Proven Path Plan for Growth',
                icon: '⭐',
                desc: 'Join a profitable model with a proven track record and thriving locations.',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-start gap-3 bg-white/10 border border-white/20 rounded-2xl p-5 hover:bg-[#7D0C0C]/80 hover:border-[#7D0C0C] transition-all duration-300"
              >
                <div className="text-3xl bg-white text-black rounded-full w-10 h-10 flex items-center justify-center shadow">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-gray-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Beliefs