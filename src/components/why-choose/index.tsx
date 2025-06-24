import Image from 'next/image';

export default function HeritageSection() {
  const benefits = [
    {
      title: 'Strong Marketing & Tech Support',
      description: 'Access professional branding, digital marketing, SEO, and reservation tech tools.'
    },
    {
      title: 'Proven Success Across the U.S.',
      description: 'Join a fast-growing Indian restaurant brand already thriving in prime U.S. cities.'
    },
    {
      title: 'Franchise Support You Can Count On',
      description: 'From training to marketing to menu innovation — we’re with you at every step.'
    }
  ];

  return (
    <section className="relative py-20 px-6 md:px-12 lg:px-20 bg-gray-100 text-black font-serif overflow-hidden">
      {/* Decorative Background Image - Bottom Right */}
      <div className="absolute bottom-0 right-0 w-64 h-64 opacity-40 pointer-events-none">
        <Image
          src="/About/bg-tree.webp"
          alt="Decorative background"
          fill
          className="object-contain"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Left Column */}
        <div className="md:col-span-6 space-y-8">
          <div>
            <p className="text-xs tracking-widest text-gray-600 uppercase font-bold mb-3">Why Choose Us</p>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#7D0C0C] tracking-tight leading-tight relative inline-block after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-16 after:h-1 after:bg-yellow-400">
              Tabla as Your Food Restaurant <br className="hidden sm:block" />
              <span className="text-yellow-500">Franchise Partner</span>
            </h2>
          </div>
          <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/About/tabla.webp"
              alt="Restaurant interior view"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Right Column */}
        <div className="md:col-span-6 flex flex-col gap-8">
          <div className="bg-[#f9f5f2] p-8 rounded-3xl shadow-xl border border-gray-200 text-gray-800">
            <p className="text-lg sm:text-xl leading-relaxed">
              Partnering with <span className="font-semibold text-[#7D0C0C]">Tabla Restaurant Franchise</span> means more than just business — it&apos;s a step into a legacy of modern Indian fine dining excellence. With <span className="font-medium text-[#7D0C0C]">proven systems</span>, ongoing support, and a beloved menu, you&apos;re investing in more than a brand — you&apos;re joining a family of <span className="italic text-[#7D0C0C]">growth, flavor,</span> and <span className="italic text-[#7D0C0C]">success</span>.
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-base sm:text-lg leading-relaxed font-medium text-gray-800 bg-[#FFF3F0] border-l-4 border-[#7D0C0C] px-5 py-4 rounded-md shadow-sm">
              <span className="text-[#7D0C0C] font-semibold">Franchised businesses</span> consistently outperform non-franchise operations. According to <span className="font-bold text-black">Open for Opportunity</span> research, franchise models offer higher success rates, stronger brand loyalty, and greater long-term profitability.
            </p>

            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">
                  <h3 className="text-xl font-bold text-[#7D0C0C] tracking-tight relative pl-4 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-2 before:h-2 before:bg-yellow-400 before:rounded-full">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-lg sm:text-lg md:text-xl lg:text-xl text-gray-700 leading-relaxed border-l-4 font-thin border-yellow-400 pl-4 italic">
                    {benefit.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
