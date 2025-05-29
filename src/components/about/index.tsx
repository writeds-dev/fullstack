import Image from "next/image";

export default function About() {
  const features = [
    {
      icon: "/shared/revenue.svg",
      title: "Higher Revenue",
    },
    {
      icon: "/shared/training.svg",
      title: "Expert Training & Support Structure",
    },
    {
      icon: "/shared/record.svg",
      title: "Proven Track Record",
    },
    {
      icon: "/shared/partners.svg",
      title: "Trusted Vendor Partners",
    },
  ];

  return (
    <section className="relative pt-12 pb-16 bg-gray-50">
      {/* Decorative grass image */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="absolute -top-10 right-0 transform -translate-x-1/2 pointer-events-none select-none">
          <Image
            src="/shared/grass.webp"
            alt="Grass decoration"
            width={80}
            height={42}
            priority
          />
        </div>

        <h2 className="text-center text-4xl font-extrabold text-gray-900 mb-12">
          <span className="text-red-800">Key</span> Features
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {features.map(({ icon, title }) => (
            <div
              key={title}
              className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center hover:shadow-xl transition-shadow duration-300"
            >
              <div className="w-16 h-16 mb-4 flex items-center justify-center rounded-full bg-red-100">
                <Image src={icon} alt={title} width={48} height={48} />
              </div>
              <p className="text-center text-lg font-semibold text-gray-800">
                {title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
