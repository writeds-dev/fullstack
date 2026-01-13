import Image from 'next/image';

const Awards = () => {
  const awardLogos = ["a-1.png", "a-2.png", "a-3.png", "a-4.png", "a-5.jpg"];

  return (
    <section className="py-10 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-16 relative">
          <h2 className="text-sm uppercase tracking-[0.3em] text-red-700 mb-4 block">
            Excellence Certified
          </h2>
          <p className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter">
            Recognized & <span className="font-serif  text-red-800  tracking-normal">Awarded</span>
          </p>
        </div>

        {/* Awards Grid with Connected Wire Logic */}
        <div className="relative">
          {/* Horizontal Wire Line (Desktop Only) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gray-200 to-transparent -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 relative z-10">
            {awardLogos.map((img, i) => (
              <div key={i} className="group relative">
                
                {/* Visual Connector Dot (Desktop) */}
                <div className="hidden lg:flex absolute top-1/2 -left-6 w-3 h-3 rounded-full bg-white border-2 border-red-800 -translate-y-1/2 z-20 group-first:hidden items-center justify-center">
                   <div className="w-1 h-1 bg-red-800 rounded-full animate-ping" />
                </div>

                {/* Award Card */}
                <div
                  className="bg-white border border-gray-100 rounded-3xl p-8 h-48 md:h-56 flex items-center justify-center shadow-sm transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 hover:border-red-100 relative overflow-hidden"
                  role="img"
                  aria-label={`Award logo ${i + 1}`}
                >
                  {/* Subtle Background Number */}
                  <span className="absolute -bottom-1  text-4xl font-black text-gray-500 group-hover:text-red-800 transition-colors pointer-events-none">
                    0{i + 1}
                  </span>

                  <div className="relative z-10 w-full h-full flex items-center justify-center">
                    <Image
                      src={`/award/${img}`}
                      alt={`Award logo for Tabla Restaurant Franchise - ${i + 1}`}
                      width={140}
                      height={80}
                      className="object-contain filter transition-all duration-700"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Vertical Line for Mobile/Tablet */}
                <div className="lg:hidden w-[2px] h-12 bg-gradient-to-b from-gray-200 to-transparent mx-auto group-last:hidden" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Awards;