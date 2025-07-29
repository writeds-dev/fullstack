import Image from 'next/image';

// Define the InvestContent interface for type safety
export interface InvestContent {
  heading: string;
  subheading: string;
  paragraph: string;
  ctaText: string;
  ctaHref: string;
  image: {
    src: string; 
    alt: string; 
    width: number; 
    height: number; 
  };
}

const Invest = ({
  heading,
  subheading,
  paragraph,
  ctaText,
  ctaHref,
  image,
}: InvestContent) => {
  return (
    <section
      className="relative py-16 sm:py-20 bg-green-900 text-white overflow-hidden"
      aria-labelledby="invest-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 items-center gap-10 sm:gap-12">
        {/* Left Content */}
        <div className="space-y-8">
          <h2
            id="invest-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight drop-shadow-md text-center md:text-left"
          >
            <span className="block">{heading}</span>
            <span className="block mt-2 text-orange-400">{subheading}</span>
          </h2>

          <div className="bg-white/10 border border-white/20 backdrop-blur-md p-5 sm:p-6 md:p-8 rounded-2xl shadow-lg transition hover:shadow-2xl">
            <p className="text-sm sm:text-base md:text-lg font-medium leading-relaxed tracking-wide text-white text-center md:text-left whitespace-pre-line">
              {paragraph}
            </p>
          </div>

          <div className="text-center md:text-left">
            <a
              href={ctaHref}
              className="inline-block bg-orange-600 hover:bg-orange-700 text-white px-6 sm:px-8 py-3 rounded-full text-base sm:text-lg font-semibold shadow-md hover:shadow-orange-400/30 transition focus:outline-none focus:ring-4 focus:ring-orange-300"
              aria-label={`Learn more about the Tabla investment opportunity: ${ctaText}`} // More descriptive aria-label
            >
              {ctaText}
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full max-w-md sm:max-w-lg mx-auto md:mx-0 rounded-2xl overflow-hidden transform transition duration-500 hover:scale-105">
          <Image
            src={image.src}
            alt={image.alt} // Ensure alt is descriptive enough to explain the context of the image
            width={image.width}
            height={image.height}
            className="object-cover w-full h-full"
            priority
            aria-describedby="invest-image-description" // Provide description for the image if needed
          />
        </div>
      </div>
    </section>
  );
};

export default Invest;
