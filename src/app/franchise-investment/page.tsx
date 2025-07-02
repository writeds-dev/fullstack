
import Image from 'next/image';
import Link from 'next/link';
import InvestmentCTASection from '../../components/franchise-investment/CallToAction/CalltoAction';
import Investment from '../../components/franchise-investment/Investment-Breakdown/Investment';
import InvestmentInclusionsSection from '../../components/franchise-investment/Investment-Inclusion/Inclusion';
import InvestmentTags from '../../components/franchise-investment/Tags/InvestmentTags';
import InvestmentData from '../../components/franchise-investment/Investment-Schema/InvestmentSchema';
import { Metadata } from 'next';

export default function FranchiseDetails() {
  return (
    <>
      {/*structured data */}
      <InvestmentData />

      <div className="font-sans text-gray-800 overflow-x-hidden">
        {/* Hero Section */}
        <section
          className="relative bg-black text-white h-screen py-16 sm:py-20 md:py-24 px-6 sm:px-12 md:px-20 lg:px-28 xl:px-36 overflow-hidden"
          aria-labelledby="franchise-heading"
          role="region"
        >
          {/* Background layers */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/Investment/investment-banner.webp"
              alt="Franchise investment background"
              fill
              className="object-cover object-center opacity-40"
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
            <div className="absolute inset-0 bg-pattern opacity-10" aria-hidden="true" />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 py-12 px-4 sm:px-6 md:px-0 max-w-3xl mx-auto md:mx-0 text-center md:text-left">
              <h1
                id="franchise-heading"
                className="text-4xl sm:text-5xl font-extrabold font-serif leading-tight drop-shadow-xl"
              >
                <span className="block text-white text-3xl md:text-5xl tracking-tight transition-all hover:tracking-widest hover:text-yellow-400">
                  Tabla Franchise Investment
                </span>
                <span className="block mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-snug text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 drop-shadow-lg">
                  Be a Part of Tabla’s Growing Legacy
                </span>
              </h1>

              <p className="mt-6 text-lg sm:text-xl font-medium text-white/90 leading-relaxed bg-white/5 backdrop-blur-sm px-6 py-4 rounded-xl shadow-md border border-white/10">
                Join a brand that blends{' '}
                <strong className="text-yellow-300">tradition</strong>,{' '}
                <strong className="text-yellow-300">innovation</strong>, and{' '}
                <strong className="text-yellow-300">community</strong>. Choose your option – a cozy{' '}
                <span className="italic text-yellow-200">Fast Casual</span> place or an elegant{' '}
                <span className="italic text-yellow-200">Fine Dining</span> experience.
              </p>

              <Link
                href="/contact"
                className="relative inline-flex items-center justify-center px-12 py-4 mt-10 text-lg font-semibold text-[#892430] bg-white rounded-full shadow-lg group transition duration-300 hover:text-white hover:bg-gradient-to-r hover:from-[#b54e3c] hover:to-[#892430]"
                aria-label="Contact us to learn more"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#b54e3c] to-[#892430] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
                <span className="relative z-10">Contact Now</span>
                <span
                  className="absolute rounded-full bg-white opacity-20 w-0 h-0 group-hover:w-44 group-hover:h-44 transition-all duration-500 ease-out"
                  style={{
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                  }}
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Investment Tags */}
            <InvestmentTags />
          </div>
        </section>

        {/* Investment Breakdown */}
        <Investment />

        {/* What's Included */}
        <InvestmentInclusionsSection />

        {/* Call to Action */}
        <InvestmentCTASection />
      </div>
    </>
  );
}
export const metadata: Metadata = {
  title: 'Franchise Investment Opportunity | Launch a Profitable Franchise',
  description:
    'Explore franchise investment opportunities with high ROI. Start your own profitable franchise business with full support and proven success.',
  keywords: [
    'Franchise Investment',
    'Franchise Investment Opportunity',
    'Investment for Food Franchise',
  ],
  robots: 'index, follow',
  alternates: {
    canonical: 'https://www.tablafranchise.com/franchise-investment',
  },
  openGraph: {
    title: 'Franchise Investment Opportunity | Launch a Profitable Franchise',
    description:
      'Explore franchise investment opportunities with high ROI. Start your own profitable franchise business with full support and proven success.',
    url: 'https://www.tablafranchise.com/franchise-investment',
    images: [
      {
        url: '/Investment/franchise-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Franchise Investment Banner',
      },
    ],
    type: 'website',
  },
};
