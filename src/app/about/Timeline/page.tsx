import React from 'react'
import Image from 'next/image'
const Timeline = () => {
  return (
    <div>
          <section className="w-full bg-white py-10 relative overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 relative z-10">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-center text-black mb-8 relative max-w-3xl mx-auto">
            Our Journey & Milestones
            <span className="block w-24 h-1 bg-[#7D0C0C] rounded-full mt-4 mx-auto"></span>
          </h2>

          <p className="max-w-3xl mx-auto text-center text-gray-600 mb-12 text-lg sm:text-xl font-light tracking-wide leading-relaxed">
            Explore the story behind Tabla’s rise and commitment to authentic flavors.
          </p>
        </div>
        <div
          className="hidden md:block relative w-full overflow-hidden"
          style={{ aspectRatio: "5 / 1" }}
        >
          <Image
            src="/About/journey2.jpg"
            alt="Franchise timeline desktop"
            fill
            className="object-contain"
            priority
            sizes="100vw"
          />
        </div>
      </section>
    </div>
  )
}

export default Timeline