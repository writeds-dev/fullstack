
import Image from "next/image";
import Head from "next/head";

const images = [
  "/About/Lake-Nona.webp",
  "/Investment/finedine.webp",
  "/Investment/investment-banner.webp",
  "/About/Winter-Park.webp",
  "/FineDine/Crousel/05.webp",
  "/FineDine/Crousel/03.webp"
];
const founders = [
  {
    name: "Anshu Jain",
    role: "Founder & CEO",
    title: "grow the Tabla franchise with bold vision",
    image: "shared/Anshujain.png",
    bio: `Anshu Jain has been learning, innovating, and leading for over 25 years. 
          As a co-founder of Stealth Management Group, Anshu owns and manages multiple hotels and businesses all over the country.
          Envisioning a nationwide presence for Tabla, Nora began working with franchise development companies and regulators in 2023 to register as a nationwide franchisor.`,
  },
  {
    name: "Nora Jain",
    role: "Co-Founder & President",
    title: "shape the future of Tabla’s identity",
    image: "shared/Norajain.png",
    bio: `Nora Jain is the Co-Founder and COO of Gourmet Chefs, LLC and Tabla Franchise LLC., 
          and the visionary behind the Tabla Restaurant Brand. With a master's degree in Structural Engineering 
          from Arizona State University, Nora combines her technical expertise with a deep passion for the culinary arts.`,
  },
];



export default function TablaFranchisePage() {
  return (
    <>
      <Head>
        {/* Meta Tags */}
        <meta
          name="description"
          content="Learn how Tabla Franchise is redefining Indian dining with innovation, quality, and proven success. Discover our story today."
        />
        <meta
          name="keywords"
          content="Tabla restaurant franchise, Tabla Indian food franchise, Invest in Tabla franchise USA, Tabla fine dining franchise opportunity"
        />
        <meta
          name="title"
          content="About Us | Get to Know Tabla Franchise"
        />
        
        {/* Canonical Link */}
        <link
          rel="canonical"
          href="https://www.tablafranchise.com/about-us"
        />

        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "About Us | Get to Know Tabla Franchise",
              "alternateName": "Tabla Franchise",
              "url": "https://www.tablafranchise.com/about-us/",
              "logo": "https://www.tablafranchise.com/shared/logo-new.svg",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+1 (689) 698-9212",
                "contactType": "customer service",
                "areaServed": "US",
              },
              "sameAs": [
                "https://www.facebook.com/Tablacuisine",
                "https://x.com/tablacuisine",
                "https://www.instagram.com/tablacuisine/",
                "https://www.youtube.com/@Tablacuisine",
              ],
            }),
          }}
        />

        {/* Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "About Us | Get to Know Tabla Franchise",
              "image": "",
              "@id": "https://www.tablafranchise.com/about-us/#localbusiness",
              "url": "https://www.tablafranchise.com/about-us",
              "telephone": "+1 (689) 698-9212",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "5829 Grand National Drive",
                "addressLocality": "Orlando",
                "addressRegion": "FL",
                "postalCode": "32819",
                "addressCountry": "US",
              },
              "sameAs": [
                "https://www.facebook.com/Tablacuisine",
                "https://www.instagram.com/tablacuisine/#",
                "https://www.youtube.com/@Tablacuisine",
                "https://x.com/tablacuisine",
              ],
            }),
          }}
        />
      </Head>

      <main className="bg-white text-black overflow-x-hidden font-sans">
        {/* Hero Section */}
     <section className="relative bg-gradient-to-br from-[#0e0e0e] via-[#1a1a1a] to-[#111] text-white py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 overflow-hidden shadow-2xl min-h-screen max-w-full">
  <div className="absolute inset-0">
    <Image
      src="/About/orlando.webp"
      alt="Tabla Ambience"
      className="w-full h-full object-cover opacity-10"
      fill
      priority={false}
    />
    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
  </div>

  <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center xl:mt-10">
    {/* Text Content */}
    <div className="max-w-xl mx-auto md:mx-0 px-4 sm:px-0">
      <h1 className="text-4xl sm:text-5xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-6 sm:mb-8 max-w-4xl mx-auto text-center md:text-left">
        Let’s Know <span className="text-[#7D0C0C]">Tabla</span>
        <span className="block mt-2 w-24 h-1 bg-[#7D0C0C] rounded-full mx-auto md:mx-0"></span>
      </h1>

     <p className="text-gray-400 text-base sm:text-lg md:text-lg mb-8 leading-relaxed max-w-3xl mx-auto md:mx-0 text-center md:text-left font-light tracking-wide">
  Tabla Indian Restaurant isn’t just about food — it’s about bringing people together over the rich, vibrant flavors of India.
  
  <ul className="space-y-6 mt-8 text-gray-300 max-w-3xl mx-auto">
  <li className="flex items-start space-x-4">
    <div className="w-2 h-2 bg-[white] rounded-full mt-2"></div>
    <p className="text-lg sm:text-xl md:text-lg font-medium leading-relaxed">
      What started in 2008 as a family-run restaurant in Orlando by Anshu and Nora Jain has grown into a beloved name across the U.S. Known for its flavorful Indian, Indo-Chinese, and Thai dishes.
    </p>
  </li>
  <li className="flex items-start space-x-4">
    <div className="w-2 h-2 bg-[white] rounded-full mt-2"></div>
    <p className="text-lg sm:text-xl md:text-lg font-medium leading-relaxed">
      Tabla mixes tradition with creativity in every bite. From comforting curries to fusion street food, Tabla serves up something for everyone.
    </p>
  </li>
</ul>

</p>


      <a href="#founders" className="inline-flex items-center gap-3 bg-[#7D0C0C] hover:bg-red-700 text-white px-6 py-3 rounded-full font-semibold transition-all shadow-lg text-lg sm:text-base mx-auto md:mx-0">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
        Get Started
      </a>
    </div>

    {/* Image Collage with Text Overlays */}
    <div className="hidden md:grid grid-cols-2 sm:grid-cols-3 gap-6 lg:gap-8 relative">
      {images.map((src, i) => {
        const gridClasses = i % 2 === 0
          ? "col-span-1 row-span-1 transform transition-transform duration-300 ease-in-out hover:scale-105"
          : "col-span-1 row-span-1 transform transition-transform duration-300 ease-in-out hover:scale-110";

        return (
          <div key={i} className={`relative rounded-2xl overflow-hidden shadow-xl ${gridClasses}`}>
            <Image
              src={src}
              alt={`Image ${i + 1}`}
              className="w-full h-full object-cover rounded-2xl"
              width={300}
              height={300}
              priority={false}
            />
          </div>
        );
      })}
    </div>
  </div>
</section>



        {/* Our Story Section */}

        
 <section className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-r from-[#f9f6f2] to-[#ffffff] overflow-hidden">
  <div
    className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')]"
    aria-hidden="true"
  />
  <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col md:flex-row items-center gap-12 md:gap-20">

    {/* Text Content */}
    <div className="flex-1 bg-white rounded-3xl shadow-xl p-8 sm:p-12 md:p-16 border-2 border-[#f1d8c0] max-w-full min-w-0 transition-all transform hover:scale-105 hover:shadow-2xl hover:border-[#7D0C0C] relative overflow-hidden">
  {/* Card Background Effect */}
  <div className="absolute inset-0 bg-gradient-to-r from-[#f9f6f2] to-[#ffffff] opacity-30 pointer-events-none rounded-3xl"></div>

  {/* Content */}
  <div className="relative z-10">
    {/* Heading */}
    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 sm:mb-8 border-l-8 border-[#7D0C0C] pl-6 sm:pl-8 text-[#7D0C0C] drop-shadow-lg">
      Our Story
    </h2>

    {/* Paragraph Content */}
    <div className="text-gray-700 text-sm sm:text-base md:text-lg lg:text-xl space-y-6 sm:space-y-8 leading-relaxed tracking-wide mb-8">
      <p>
        We started Tabla in 2008 with a vision to bring authentic and high-quality Indian food to our hometown, Orlando.
      </p>
      <p>
        What began as a local restaurant quickly became a community favorite. Later, we added a ballroom to allow guests a welcoming space to meet, celebrate, and create memories over delicious food.
      </p>
    </div>
  </div>
</div>


  {/* Video Content */}
<div className="flex-1 w-full h-[350px] sm:h-[450px] md:h-[500px] lg:h-[600px] relative rounded-3xl shadow-2xl overflow-hidden transform transition-transform duration-300 ease-in-out hover:scale-105 sm:h-screen md:h-[500px]">
  <div className="relative w-full h-full">
    <iframe
      title="Tabla Story Video"
      src="https://res.cloudinary.com/dv1bullaf/video/upload/v1750096864/xeeivtvypgnxua1ekpgy.mp4?autoplay=1&controls=0&mute=1"
      className="w-full h-full sm:h-screen sm:object-cover object-fill rounded-3xl md:rounded-none sm:rounded-3xl md:h-full"
      frameBorder="0"
      allow="autoplay; fullscreen; picture-in-picture"
      allowFullScreen
      loading="lazy"
    />
  </div>
</div>

  </div>
  <blockquote className="mt-8 sm:mt-10 bg-[#ffe6d1] border-l-8 border-[#d35400] p-4 sm:p-6 rounded-xl shadow-lg italic text-[#b94800] text-sm sm:text-lg font-semibold relative select-text mx-auto max-w-[80%] sm:max-w-[60%] transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
  {/* Quote Icon */}
  <svg
    className="absolute top-3 sm:top-4 left-3 sm:left-4 w-8 sm:w-9 h-8 sm:h-9 text-[#d35400] opacity-70"
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M7.17 6A5.994 5.994 0 0 0 2 12c0 3.31 2.69 6 6 6v-2a4 4 0 0 1 0-8h1V6H7.17zm10 0A5.994 5.994 0 0 0 12 12c0 3.31 2.69 6 6 6v-2a4 4 0 0 1 0-8h1V6h-1.83z" />
  </svg>

  {/* Quote Text */}
  <p className="pl-8 sm:pl-10 relative z-10 text-base sm:text-lg leading-relaxed">
    “The passion and drive to take <span className="font-bold text-[#b94800]">Tabla</span> to the next step—closer to the dream of becoming a franchise and evolving as a company. What started as a way to serve a city is now a mission to serve the nation.”
  </p>

  {/* Bottom Gradient Effect */}
  <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-[#d35400] to-[#f7bc4b] rounded-b-xl"></div>
</blockquote>

</section>




        {/* Founders Section */}
        <section
          id="founders"
          className="max-w-8xl mx-auto px-6 sm:px-10 lg:px-32 py-20 bg-gray-50 text-gray-900 font-sans"
        >
         <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-center text-[#7D0C0C] mb-12 sm:mb-16 tracking-tight leading-tight relative">
  <span className="relative z-10">Our Founders</span>
  <span className="absolute left-1/2 transform -translate-x-1/2 bottom-0 w-16 h-1 bg-[#7D0C0C] rounded-full mb-1"></span>
</h2>

          <div className="flex flex-col gap-20">
            {founders.map((founder) => (
              <article
                key={founder.name}
                className="flex flex-col md:flex-row items-center bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-10 md:p-16"
              >
                {/* Portrait */}
                <div className="flex-shrink-0 w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden border-4 border-[#7D0C0C] shadow-lg mb-8 md:mb-0 md:mr-16">
                  <Image
                    src={`/${founder.image}`}
                    alt={founder.name}
                    width={208}
                    height={208}
                    className="object-cover w-full h-full"
                    priority={false}
                  />
                </div>

                {/* Text */}
                <div className="flex flex-col justify-center max-w-4xl">
                  <span className="inline-block bg-[#7D0C0C] text-white uppercase text-xs md:text-sm font-semibold tracking-widest rounded-full px-6 py-2 mb-6 shadow-sm select-none max-w-max">
                    {founder.role}
                  </span>

                  <h3 className="text-3xl md:text-5xl font-extrabold mb-4 text-[#4b0404] leading-tight">
                    I’m{" "}
                    <span className="underline decoration-red-600">{founder.name}</span>
                  </h3>

                  <p className="text-lg md:text-xl font-semibold text-[#7D0C0C] mb-8">
                    Here to {founder.title}
                  </p>

                  <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                    {founder.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        
         <section className="w-full bg-white py-10 relative overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 relative z-10">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-center text-black mb-8 relative max-w-3xl mx-auto">
            Our Journey & Milestones
            <span className="block w-24 h-1 bg-[#7D0C0C] rounded-full mt-4 mx-auto"></span>
          </h2>

          <p className="max-w-3xl mx-auto text-center text-gray-600 mb-12 text-lg sm:text-xl font-light tracking-wide leading-relaxed">
            Explore the story behind Tabla’s rise and commitment to authentic flavors.
          </p>
        </div>
        <div
          className="hidden md:block relative w-full overflow-hidden"
          style={{ aspectRatio: "5 / 1" }}
        >
          <Image
            src="/About/journey2.jpg"
            alt="Franchise timeline desktop"
            fill
            className="object-contain"
            priority
            sizes="100vw"
          />
        </div>
      </section>

      {/* Our Vision Section */}
      <section className="bg-gradient-to-b from-[#fff9ec] via-[#fffdfa] to-white py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 px-6 sm:px-10 md:px-16 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <div className="relative border-l-8 border-[#F4D58D] pl-8 sm:pl-10 md:pl-12 space-y-8 bg-white rounded-3xl shadow-2xl p-8 sm:p-10 md:p-12 max-w-full min-w-0">
            <div className="absolute -top-6 sm:-top-7 left-8 bg-[#F4D58D] text-white w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 sm:w-7 sm:h-7 text-[#7f1d1d]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path d="M12 4v16m8-8H4" />
              </svg>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900">
              Our Vision
            </h2>
            <div className="h-1 w-20 sm:w-24 md:w-28 bg-gradient-to-r from-[#F4D58D] via-[#f0c254] to-[#cba02e] rounded-full" />
            <p className="max-w-3xl mx-auto text-center text-gray-600 text-lg sm:text-xl md:text-2xl leading-relaxed font-light tracking-wide">
              To be the catalyst that propels the revolution of Indian food and provide a profitable enterprise for our franchises where they can maximize their ROI.
            </p>
          </div>
        </div>
      </section>

      </main>
    </>
  );
}
