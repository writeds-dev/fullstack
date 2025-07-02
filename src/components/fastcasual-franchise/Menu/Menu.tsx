
import Image from "next/image";

const menuFeatures = [
  {
    icon: "🍲",
    title: "Build Your Own Bowl",
    desc: "Chicken Tikka and other fresh ingredients to customize your perfect meal.",
  },
  {
    icon: "🌱",
    title: "Vegan & Gluten-Free Options",
    desc: "Delight in wholesome dishes like Gajar Halwa, catering to all dietary needs.",
  },
];

const MenuHighlightSection =() => {
  return (
    <section className="bg-gradient-to-br from-[#FFF8F3] via-[#FAF5F0] to-[#FFF] py-20 px-6 md:px-20">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-16 md:gap-24">
        {/* Left Text Block */}
        <div className="text-center md:text-left max-w-2xl">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#7D0C0C] leading-tight mb-6">
            What’s on the Menu?
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full mx-auto md:mx-0 mb-8"></div>

          <p className="text-gray-700 text-lg sm:text-xl leading-relaxed mb-10">
            From sizzling Chicken Tikka Kebab to hearty Jeera Rice, Tabla serves Indian classics with a modern twist — fast, fresh, and packed with flavor.
          </p>

          {/* Feature Cards */}
          <div className="grid sm:grid-cols-2 gap-8 text-left">
            {menuFeatures.map(({ title, desc, icon }, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="text-2xl bg-yellow-100 text-[#7D0C0C] w-12 h-12 flex items-center justify-center rounded-full shadow-md">
                  {icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-1">{title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image Visual */}
        <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex-shrink-0 rounded-full bg-[#7A1717] shadow-2xl flex items-center justify-center overflow-visible">
          <div className="absolute inset-0 border-4 border-yellow-300 opacity-40 rounded-full" />

          <Image
            src="/FastCasual/okok.webp"
            alt="Modern Indian restaurant franchise"
            fill
            className="object-contain z-10"
            priority
            sizes="(max-width: 768px) 18rem, 24rem"
          />

          {/* Floating Decoratives */}
          <div className="absolute top-4 left-[-20px] w-10 h-10 rotate-12">
            <Image
              src="/shared/pepper.webp"
              alt="Quick service Indian food franchise"
              fill
              className="object-contain"
            />
          </div>
          <div className="absolute top-12 right-[-15px] w-8 h-8 rotate-6">
            <Image
              src="/shared/2pizza.webp"
              alt="Quick service Indian food franchise"
              fill
              className="object-contain"
            />
          </div>
          <div className="absolute bottom-6 right-[-20px] w-10 h-10 rotate-12">
            <Image
              src="/shared/pepper.webp"
              alt="Quick service Indian food franchise"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuHighlightSection;
