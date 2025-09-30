// src/components/TablaFranchiseCTAs.jsx
import React from "react";

const items = [
  {
    id: 1,
    title: "Need Any Support For",
    subtitle: "Tabla Franchise?",
    href: "/contact", // <- replace or remove if not needed
    icon: (
      // Headset / support
      <svg viewBox="0 0 64 64" className="w-12 h-12">
        <path fill="currentColor" d="M32 8a20 20 0 0 0-20 20v6a6 6 0 0 0 6 6h2v-16h-2a6 6 0 0 0-6 6v-2c0-13.255 10.745-24 24-24s24 10.745 24 24v2a6 6 0 0 0-6-6h-2v16h2a6 6 0 0 0 6-6v-6A20 20 0 0 0 32 8z"/>
        <rect x="18" y="28" width="8" height="16" rx="3" fill="currentColor"/>
        <rect x="38" y="28" width="8" height="16" rx="3" fill="currentColor"/>
        <rect x="29" y="48" width="6" height="6" rx="2" fill="currentColor"/>
      </svg>
    ),
  },
  {
    id: 2,
    title: "Ready to Get Started",
    subtitle: "With Tabla Franchise!",
    href: "/contact", // <- replace or remove if not needed
    icon: (
      // Storefront icon
      <svg viewBox="0 0 64 64" className="w-12 h-12">
        <path fill="currentColor" d="M8 22h48l-3-10H11l-3 10zm3 4v26h42V26H11zm7 6h10v12H18V32zm18 0h10v12H36V32z"/>
      </svg>
    ),
  },
];

const ArrowButton = () => (
  <span
    className="
      relative grid place-items-center w-12 h-12 rounded-full
      bg-red-800
      text-white
      transition-transform duration-200
      group-hover:scale-105 active:scale-95
    "
  >
    <svg viewBox="0 0 24 24" className="w-5 h-5">
      <path fill="currentColor" d="M7 17 17 7v7h2V5H10v2h7L7 17z" />
    </svg>
  </span>
);

export default function FranchiseCTA() {
  return (
    <section className="w-full bg-[#141a17] py-6 mb-5">
      <div className="mx-auto w-full max-w-6xl grid gap-6 md:grid-cols-2 px-4">
        {items.map((item) => {
          const CardInner = (
            <div
              className="
                group relative flex items-center justify-between
                rounded-xl px-5 py-6
                bg-transparent text-white
              "
            >
              <div className="flex items-center gap-4">
                <div className="text-white/90 grid place-items-center w-14 h-14 rounded-xl bg-white/5 ring-1 ring-white/10">
                  {item.icon}
                </div>
                <div>
                  <div className="text-lg font-semibold leading-tight">
                    {item.title}
                  </div>
                  <div className="text-lg font-semibold leading-tight">
                    {item.subtitle}
                  </div>
                </div>
              </div>
              <ArrowButton />
            </div>
          );

          return item.href ? (
            <a key={item.id} href={item.href} className="block">{CardInner}</a>
          ) : (
            <div key={item.id}>{CardInner}</div>
          );
        })}
      </div>

      {/* thin baseline */}
      <div className="mx-auto mt-6 h-px w-[96%] max-w-6xl bg-white/10" />
    </section>
  );
}
