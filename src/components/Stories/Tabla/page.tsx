import React from "react";

interface Feature {
  title: string;
  desc: string;
  icon: React.ReactNode;
}

const features: Feature[] = [
  {
    title: "Proven Business Model",
    desc: "Join a franchise with a successful and sustainable track record, minimizing risk while maximizing your return on investment.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Comprehensive Training",
    desc: "From operations to marketing, we provide end-to-end training to ensure every franchise partner is set up for success.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M2 8a10 10 0 0120 0" />
        <path d="M4 12a8 8 0 0116 0" />
        <path d="M8 16a4 4 0 018 0" />
        <circle cx="12" cy="20" r="1.5" />
      </svg>
    ),
  },
  {
    title: "Brand Recognition",
    desc: "Leverage the strong reputation and loyal customer base of Tabla to attract more business and scale faster.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
      </svg>
    ),
  },
  {
    title: "High Profit Potential",
    desc: "Benefit from optimized operations, low wastage, and a menu designed to maximize revenue opportunities.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <circle cx="6.5" cy="17.5" r="3.5" />
        <circle cx="17.5" cy="17.5" r="3.5" />
        <path d="M6.5 17.5l5-9 3 3 3.5-.5M12 8l-2-2" />
      </svg>
    ),
  },
  {
    title: "Marketing Support",
    desc: "Access national and regional marketing campaigns, plus digital promotions, to boost visibility and attract more customers.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M3 15s2-2 5-2 5 2 8 2 5-2 5-2" />
        <path d="M12 5c2 0 3 1.5 3 3s-1 3-3 3-3-1.5-3-3 1-3 3-3z" />
        <path d="M5 9l-2 2M21 9l-2 2" />
      </svg>
    ),
  },
  {
    title: "Ongoing Guidance",
    desc: "Our dedicated franchise support team works with you every step of the way to ensure long-term business growth.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M3 10h3v4H3zM18 10h3v4h-3z" />
        <path d="M6 12h12" />
        <path d="M9 9v6M15 9v6" />
      </svg>
    ),
  },
];

interface CardProps {
  title: string;
  desc: string;
  icon: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, desc, icon }) => (
  <div className="flex items-start gap-4  border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg">
    <div className="flex h-12 w-12  shrink-0 items-center justify-center rounded-full bg-red-800 text-white">
      {icon}
    </div>
    <div>
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-md leading-relaxed text-slate-600">{desc}</p>
    </div>
  </div>
);

const WhySuccessWithTabla: React.FC = () => {
  return (
    <section className="px-4 py-16 md:py-20 bg-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-10 text-center text-3xl lg:text-5xl font-bold tracking-tight text-slate-900 md:text-4xl">
          Why Success with <span className="text-red-800">Tabla Franchise</span>
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((f, i) => (
            <Card key={i} title={f.title} desc={f.desc} icon={f.icon} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySuccessWithTabla;
