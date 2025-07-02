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
    <section className="relative py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <h2
          id="key-features-heading"
          className="text-center text-3xl sm:text-4xl xl:text-5xl font-extrabold text-gray-900 mb-16"
        >
          <span className="text-red-700">Key</span> Features
        </h2>

        {/* Feature Grid */}
        <ul
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          role="list"
        >
          {features.map(({ icon, title }) => (
            <li
              key={title}
              className="bg-white/70 backdrop-blur-md border border-gray-200 rounded-2xl p-6 text-center shadow-md hover:shadow-xl hover:border-red-400 transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-red-100 shadow-sm">
                <Image
                  src={icon}
                  alt={title + ' icon'}
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
              <p className="text-lg font-semibold text-gray-800">{title}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
