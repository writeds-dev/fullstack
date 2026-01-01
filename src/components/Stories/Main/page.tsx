
import Image from "next/image"
import Testimonial from "../Vedio/page"
import FranchiseLocations from "../states/page"
import WhySuccessWithTabla from "../Tabla/page"
import FranchiseCTA from "../calltoaction/page"
import StatsSection from "../ComingSoon/page"
type Slide = {
  src: string
  alt: string
}

export default function Hero() {
  const slides: Slide[] = [
    { src: "/NewPage/p2.JPG", alt: "Tabla dining space with warm ambient lighting" },
    { src: "/NewPage/p3.JPG", alt: "Close-up of signature Indian dishes at Tabla" },
    { src: "/NewPage/p4.JPG", alt: "Modern seating area inside Tabla franchise" },
    { src: "/location/r-9.JPG", alt: "Open kitchen view showcasing chefs at work" },
    { src: "/location/r-3.JPG", alt: "Open kitchen view showcasing chefs at work" },
  ]

  return (
    <section className="relative overflow-hidden bg-[#101614] text-white">
      <style>{`
        @keyframes fadeSlide {
          0% { opacity: 0; z-index: 1; }
          4% { opacity: 1; z-index: 10; }   
          20% { opacity: 1; z-index: 10; } 
          24% { opacity: 0; z-index: 1; }   
          100% { opacity: 0; z-index: 1; }
        }
        
        @keyframes growBar {
          0% { width: 0%; }
          100% { width: 100%; }
        }

        .slider-image {
          animation: fadeSlide 25s infinite; 
          opacity: 0;
        }

        .progress-bar-fill {
           animation: growBar 5s linear infinite;
        }
      `}</style>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="" />
        <div className="absolute -bottom-32 -left-24 h-96 w-[40rem] rounded-full bg-emerald-600/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid items-center gap-12 lg:gap-20 md:grid-cols-2">
          {/* LEFT CONTENT */}
          <div className="py-4 md:py-10">
            <div className="max-w-xl">
              <h1 className="mt-6 font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
                Own a{" "}
                <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
                  Tabla Franchise
                </span>{" "}
                where authentic taste drives lasting success.
              </h1>

              <p className="mt-6 text-base sm:text-lg lg:text-xl text-white/85">
                Tabla empowers emerging owners to acquire a proven Indian restaurant concept with a complete operational
                framework and expert guidance—so you can scale with confidence in a growing culinary market.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#locations"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-medium text-white/90 ring-1 ring-white/15 hover:bg-white/5 focus-visible:ring-4 focus-visible:ring-white/30"
                >
                  See Locations
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M5 12h14M13 5l7 7-7 7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/70">
                <div className="flex items-center gap-2">
                  <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
                  Low setup friction
                </div>
                <div className="flex items-center gap-2">
                  <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
                  Ops playbooks included
                </div>
                <div className="flex items-center gap-2">
                  <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
                  Training &amp; launch support
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div
              className="relative rounded-2xl border border-white/10 bg-white/5 p-2 overflow-hidden"
              role="region"
              aria-label="Tabla franchise gallery"
            >
              <div className="absolute left-0 right-0 top-0 h-1 bg-white/10 z-20 rounded-t-2xl overflow-hidden">
                <div className="h-full bg-gradient-to-r from-red-500 to-red-700 progress-bar-fill" />
              </div>

              <div className="relative h-[380px] w-full md:h-[460px]">
                {slides.map((slide, index) => (
                  <div
                    key={index}
                    className="slider-image absolute inset-0 h-full w-full"
                    style={{

                      animationDelay: `${index * 5}s`,
                    }}
                  >
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      priority={index === 0}
                      sizes="(min-width: 768px) 560px, 100vw"
                      className="rounded-xl object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="pointer-events-none absolute -bottom-4 left-6 right-6 hidden md:block z-30">
              <div className="pointer-events-auto mx-auto max-w-md rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white/90 backdrop-blur">
                From Vision to Expansion — We Make Franchising Simple.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="locations" />
      <StatsSection />
      <Testimonial />
      <FranchiseLocations />
      <WhySuccessWithTabla />
      <FranchiseCTA />
    </section>
  )
}