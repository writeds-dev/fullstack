// app/team/page.tsx
import React from "react";
import Image from "next/image";
import { Mail, Linkedin } from "lucide-react";

/* ──────────────────────────────────────────────────────────────────────────
   Types
────────────────────────────────────────────────────────────────────────── */
type SocialLinks = {
  email?: string;
  linkedin?: string;
};

interface PersonBase extends SocialLinks {
  name: string;
  role?: string;
  image?: string; // string path is fine for next/image here
}

interface Founder extends PersonBase {
  role: string;   // founders must have a role
  image?: string; // optional, Initials avatar will render if missing
}

/* ──────────────────────────────────────────────────────────────────────────
   Data
────────────────────────────────────────────────────────────────────────── */
const founders: Founder[] = [
  {
    name: "Nora Jain",
    role: "Co-Founder & President",
    image: "/location/nora-1.png", // replace when ready
    email: "mailto:nora@yourdomain.com",
    linkedin: "https://www.linkedin.com/in/norajain",
  },
  {
    name: "Anshu Jain",
    role: "CEO & Founder",
    image: "/shared/Anshujain.png", // replace when ready
    email: "mailto:anshu@yourdomain.com",
    linkedin: "https://www.linkedin.com/in/anshujain",
  },
];

const everyoneElse: PersonBase[] = [
  { name: "Naresh Kumar" },
  { name: "Chef Chandra" },
  { name: "Sanyam" },
 { name: "Akash" },
  { name: "Anthony Cardozo" },
  { name: "Raj Meghan", role: "Franchise Support Manager" },
  { name: "Sumit" },
  { name: "Eric" },
  { name: "Anita" },
  { name: "Rajbir" },
  { name: "Ayush Oberoi" },
  { name: "Diego" },
  { name: "Surya kala" },
  { name: "Ravikant" },
 
  { name: "Ayushi Rastogi" },
  { name: "Pooja Bhatt" },
].map((m) => ({
  image: "",   
  email: "",   
  linkedin: "",
  role: m.role ?? "Team Member",
  name: m.name,
}));

/* ──────────────────────────────────────────────────────────────────────────
   Helpers
────────────────────────────────────────────────────────────────────────── */
const Initials: React.FC<{ name?: string }> = ({ name = "" }) => {
  const parts = String(name).trim().split(/\s+/);
  const initials = ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase();
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 text-gray-700">
      <span className="text-3xl font-semibold" aria-hidden="true">
        {initials || "•"}
      </span>
    </div>
  );
};

type AvatarProps = {
  src?: string;
  alt?: string;
  priority?: boolean;
  sizes?: string;
};

const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = "Team member",
  priority = false,
  sizes = "(min-width: 1280px) 300px, (min-width: 1024px) 25vw, 50vw",
}) => {
  if (!src) {
    return (
      <div
        className="w-full aspect-square rounded-xl overflow-hidden ring-1 ring-black/5"
        aria-label={`${alt} avatar`}
      >
        <Initials name={alt} />
      </div>
    );
  }
  return (
    <div className="w-full aspect-square rounded-xl overflow-hidden ring-1 ring-black/5">
      <Image
        src={src}
        alt={alt}
        width={800}
        height={800}
        sizes={sizes}
        className="h-full w-full object-cover"
        priority={priority}
      />
    </div>
  );
};

const Social: React.FC<SocialLinks> = ({ email, linkedin }) => (
  <div className="mt-4 flex items-center gap-3">
    {Boolean(email) && (
      <a
        href={email}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-white hover:bg-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-900"
        aria-label="Email"
        rel="noopener noreferrer"
      >
        <Mail size={18} />
      </a>
    )}
    {Boolean(linkedin) && (
      <a
        href={linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600"
        aria-label="LinkedIn"
      >
        <Linkedin size={18} />
      </a>
    )}
  </div>
);

/* ──────────────────────────────────────────────────────────────────────────
   Page
────────────────────────────────────────────────────────────────────────── */
export default function TeamPage() {
  return (
    <div className="bg-white text-gray-900">
      {/* Header / Banner */}
   <section className="relative bg-[#1c2421] overflow-hidden">
  {/* soft glow */}
  <div className="absolute inset-0 -z-10 pointer-events-none bg-[radial-gradient(90rem_60rem_at_50%_-20%,#dbeafe_12%,transparent_60%)]" />
  {/* subtle grid pattern */}
  <div className="absolute inset-0 -z-20 pointer-events-none [background:linear-gradient(#0000_0,rgba(0,0,0,.03)_1px),linear-gradient(90deg,#0000_0,rgba(0,0,0,.03)_1px)] bg-[length:20px_20px]" />

  <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 relative">
    <div className="mx-auto max-w-4xl text-center">
      {/* eyebrow */}
      <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/80 px-4 py-1.5 text-[11px] sm:text-xs font-medium uppercase tracking-wide shadow-sm">
        <span className="h-2 w-2 rounded-full bg-rose-700" />
        Our Franchise Solutions
      </span>

      {/* heading */}
      <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-white">
        Your Trusted Partner in{" "}
        <span className="text-white bg-clip-text bg-gradient-to-r from-gray-900 via-gray-900 to-gray-700">
          Franchise Growth &amp; Technology
        </span>
      </h1>

      {/* subcopy */}
      <p className="mt-5 text-gray-700 text-sm sm:text-base md:text-lg lg:text-xl mx-auto max-w-3xl px-5 py-5 rounded-2xl bg-white/70 ring-1 ring-black/5 shadow-sm">
        Tabla Franchise provides top-tier technology solutions to help you grow, scale, and
        optimize your franchise operations. We build scalable mobile apps, web platforms, and
        software tailored for multi-unit franchises—secure, efficient, and built for growth.
      </p>

      {/* CTAs */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href="/Stories"
          className="inline-flex items-center justify-center rounded-full bg-red-800 px-6 py-3 text-white text-md font-medium hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-900"
        >
          See our Sucessfull Stories
        </a>
        <a
          href="/franchiese-model/fine-dining-franchise/#testimonial"
          className="inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-6 py-3 text-gray-900 text-md font-medium hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-300"
        >
          See Testimonials
        </a>
      </div>

  </div>
  </div>
</section>


      {/* Founders Spotlight */}
      <section className="mx-auto max-w-7xl py-10 px-6 pb-6">
        <h2 className="sr-only">Founders</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {founders.map((f) => (
            <article
              key={f.name}
              className="group relative overflow-hidden  bg-white ring-1 ring-black/5 "
            >
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-0">
                <div className="sm:col-span-2">
                  <div className="h-full">
                    <Avatar
                      src={f.image}
                      alt={f.name}
                      priority
                      sizes="(min-width: 640px) 40vw, 100vw"
                    />
                  </div>
                </div>
                <div className="sm:col-span-3 p-6">
                  <span className="inline-flex items-center rounded-full bg-red-800/90 px-3 py-1 text-xs font-medium text-white">
                    Founder
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold">{f.name}</h3>
                  <p className="text-gray-600">{f.role}</p>
                  <Social email={f.email} linkedin={f.linkedin} />
                </div>
              </div>

              {/* subtle gradient accent */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-red-800" />
            </article>
          ))}
        </div>
      </section>

      {/* Team Header */}
      <section className="mx-auto max-w-7xl px-6 pt-10">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Team</h2>
            <p className="text-gray-600 mt-1">The people who power our franchises every day.</p>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-md  px-3 py-2 rounded-full bg-red-800 ring-1 ring-black/5 text-white">
              All Members
            </span>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {everyoneElse.map((m) => (
            <article
              key={m.name}
              className="group rounded-2xl bg-white ring-1 ring-black/5 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition overflow-hidden"
            >
              <div className="p-5">
                <Avatar src={m.image} alt={m.name} />
                <div className="mt-5">
                  <h3 className="text-lg font-semibold">{m.name}</h3>
                  <p className="text-sm text-gray-600">{m.role ?? "Team Member"}</p>
                  {(m.email || m.linkedin) && (
                    <Social email={m.email} linkedin={m.linkedin} />
                  )}
                </div>
              </div>

              {/* bottom accent */}
              <div className="h-1 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100" />
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-50 border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-6 py-16 text-center">
          <h3 className="text-2xl font-semibold text-black">Want to Join Our Team?</h3>
          <p className="mt-2 text-black max-w-2xl mx-auto">
            We’re always looking for talented people who love building, serving, and scaling.
            Explore open roles and be part of our journey.
          </p>
          <a
            href="/careers"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-red-800 px-6 py-3 text-white text-sm font-medium hover:bg-red-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-900"
          >
            View Open Positions
          </a>
        </div>
      </section>
    </div>
  );
}
