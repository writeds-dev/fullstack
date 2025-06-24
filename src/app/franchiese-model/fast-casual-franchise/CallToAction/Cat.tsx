import React from 'react'
import Link from 'next/link'

const CallToAction = () => {
  return (
    <div>
        <section
        className="relative bg-cover mb-2 bg-center bg-no-repeat py-24 px-6 sm:px-10 md:px-16 xl:px-24"
        style={{ backgroundImage: "url('/FineDine/bar.webp')" }}
        aria-label="Call to Action - Franchise Video"
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-[#5f0f0f]/80 backdrop-blur-sm" aria-hidden="true" />

        {/* Content */}
        <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-14 z-10">
          {/* Left Text */}
          <div className="space-y-6 text-white">
            <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight drop-shadow-md">
              Grab Your <span className="text-yellow-400">Opportunity</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-200 max-w-xl">
              Bring the joy of Fast Casual to your area and create a legacy of unforgettable experiences.
            </p>
            <Link href="/contactUs" legacyBehavior>
              <a
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-full shadow-md transition-transform duration-300 hover:scale-105"
                role="button"
                tabIndex={0}
              >
                Contact Us
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </Link>
          </div>

          {/* Right Video Card */}
          <div className="relative flex justify-center">
            <div className="bg-white rounded-xl shadow-2xl ring-4 overflow-hidden w-full max-w-md">
              <div className="aspect-video">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/V3cKLFpBamI?si=ff-XDlYfZuHOGbzF"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">Tabla Franchise</h3>
                <Link href="/contactUs" legacyBehavior>
                  <a
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#7D0C0C] hover:bg-[#5c0a0a] text-white font-medium rounded-full transition-transform duration-300 hover:scale-105"
                    role="button"
                    tabIndex={0}
                  >
                    Contact Us
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </Link>
              </div>

              {/* Confirmation Tick (Optional) */}
              <div className="absolute bottom-4 right-4 bg-green-500 rounded-full p-2 shadow-md">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <div id="video-caption" className="sr-only">
                Video showing an overview of the Tabla Franchise opportunity.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CallToAction