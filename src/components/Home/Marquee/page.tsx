"use client";

import Image from "next/image";

const images = [
  "/award/a-1.png",
  "/award/a-2.png",
  "/award/a-3.png",
  "/award/a-4.png",
  "/award/a-5.jpg",
];

export default function StaticLogos() {
  return (
    <section className="bg-stone-50 py-10 ">
      <div className="w-full max-w-6xl mx-auto px-4 md:px-8">
        
        {/* Header Label */}
        <div className="text-center mb-8">
          <p className="text-xl font-medium text-slate-800 uppercase tracking-widest">
            Recognized and Awarded By
          </p>
        </div>

        {/* Static Logo Grid */}
        {/* flex-wrap ensures they stack on small screens, justify-center centers them */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {images.map((src, index) => (
            <div
              key={index}
              className="relative h-10 w-32 shrink-0 "
            >
              <Image
                src={src}
                alt={`Award ${index}`}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}