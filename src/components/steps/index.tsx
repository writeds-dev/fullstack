"use client";

import "./index.scss";
import Image from "next/image";

export default function Steps() {
  return (
    <section className="bg-green-900 relative overflow-hidden pt-16 pb-12 text-white">
      {/* Background Image */}
      <Image
        src="/shared/steps-bg.webp"
        width={1920}
        height={400}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Left: Steps */}
          <div className="md:col-span-7 space-y-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight">
              Steps to <span className="text-orange-500">Own a Tabla</span>
            </h2>

            <div className="grid gap-6 sm:grid-cols-2">
              {[
                {
                  step: "1",
                  title: "Chat",
                  desc: "Chat with us to start your franchise journey.",
                },
                {
                  step: "2",
                  title: "Receive",
                  desc: "Complete a confidential questionnaire to receive our Franchise Disclosure Document (FDD).",
                },
                {
                  step: "3",
                  title: "Visit Us",
                  desc: "Meet the Tabla team and explore ownership options at our restaurant.",
                },
                {
                  step: "4",
                  title: "Approval",
                  desc: "Final review with leadership. Qualified candidates will be approved to join Tabla.",
                },
                {
                  step: "5",
                  title: "Onboarding",
                  desc: "Begin onboarding and set up your Tabla franchise location.",
                },
              ].map(({ step, title, desc }) => (
                <div
                  key={step}
                  className="group bg-white/5 border border-white/10 backdrop-blur-md p-5 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Icon Circle */}
                  <div className="w-11 h-11 bg-white text-orange-600 font-bold text-lg rounded-full flex items-center justify-center shadow-xl ring-2 ring-orange-300 mb-4">
                    {step}
                  </div>

                  {/* Text */}
                  <h3 className="text-xl  md:text-xl lg:text-2xl font-semibold text-white mb-2 group-hover:text-orange-400 transition">
                    {title}
                  </h3>
                  <p className="text-white/80 text-sm md:text-base leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href="#apply-now"
                className="inline-block bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg text-base sm:text-lg font-semibold shadow-md transition duration-300"
              >
                Get Started
              </a>
            </div>
          </div>

          {/* Right: Image */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm aspect-[3/4] rounded-xl overflow-hidden">
              <Image
                src="/shared/chef2.webp"
                alt="Top franchise in usa"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
