import React from "react";

const videos = [
  {
    city: "Richmond, VA",
    label: "Successful Location",
    poster: "https://tabla-static.s3.us-east-2.amazonaws.com/testimonials/Richmomd.mp4",
    src: "https://tabla-static.s3.us-east-2.amazonaws.com/testimonials/Richmomd.mp4",
  },
  {
    city: "Fort Worth, TX",
    label: "Successful Location",
    poster: "https://tabla-static.s3.us-east-2.amazonaws.com/testimonials/Richmomd.mp4",
    src: "https://tabla-static.s3.us-east-2.amazonaws.com/testimonials/Richmomd.mp4",
  },
  {
    city: "Schaumburg, IL",
    label: "New Opening",
    poster: "https://tabla-static.s3.us-east-2.amazonaws.com/testimonials/Richmomd.mp4",
    src: "https://tabla-static.s3.us-east-2.amazonaws.com/testimonials/Richmomd.mp4",
  },
];

export default function VideoSection() {
  return (
    <section className="relative bg-white text-black overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 sm:py-10">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
            Experience the Tabla Journey <br className="hidden sm:block" />
          </h2>
          <p className="text-md mt-5">
            From vibrant spaces to happy guests, watch how our franchises flourish.
          </p>
          <p className="text-lg mt-5 font-bold">Richmond • FortWorth • Schaumburg</p>
        </div>

        {/* Video cards */}
        <div className="mt-12 grid gap-6 sm:gap-7 md:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((v, i) => (
            <article
              key={i}
              className="group rounded-2xl bg-white shadow-sm ring-1 ring-black/5 overflow-hidden transition hover:shadow-xl hover:-translate-y-1"
            >
              {/* Video container */}
              <div className="relative">
                <video
                  className="w-full aspect-video object-cover"
                  poster={v.poster}
                  controls
                  preload="metadata"
                >
                  <source src={v.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {/* Overlay play cue (decorative; video has controls) */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center"></div>

                {/* Gradient + city label */}
                <div className="absolute inset-x-0 bottom-0">
                  <div className="p-4 sm:p-5 bg-gradient-to-t from-black/60 via-black/20 to-transparent">
                    <div className="flex items-center gap-3"></div>
                  </div>
                </div>
              </div>

              {/* Bottom bar (CTA) */}
              <div className="px-6 mt-10 pb-6">
                <div className="-mt-5 rounded-2xl bg-white ring-1 ring-black/5 shadow-md p-5 flex items-center justify-between gap-4">
                  <div>
                    <div className="h-1.5 w-10 rounded bg-red-800/80 mb-3" />
                    <span className="inline-flex items-center mt-5 bg-red-800/90 px-3 py-1 text-xs font-medium text-white">
                      {v.label}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-black drop-shadow-sm">
                      {v.city}
                    </h3>
                  </div>

                  <a
                    href={v.src}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-red-800 text-white transition hover:bg-red-900 focus:outline-none focus:ring-2 focus:ring-red-400"
                    aria-label={`Open ${v.city} video`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="h-5 w-5"
                    >
                      <path d="M5 12h14" strokeLinecap="round" />
                      <path d="M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Decorative Image - Bottom Right Corner */}
      <div className="absolute bottom-0 right-0 pointer-events-none">
        <img
          src="/NewPage/foot.png"
          alt=""
          className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 object-contain opacity-90"
        />
      </div>
    </section>
  );
}