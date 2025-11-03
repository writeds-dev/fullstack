import { Mail } from 'lucide-react';
import Link from 'next/link';
import InvestmentCTASection from '../../components/franchise-investment/CallToAction/CalltoAction';
import Investment from '../../components/franchise-investment/Investment-Breakdown/Investment';
import InvestmentInclusionsSection from '../../components/franchise-investment/Investment-Inclusion/Inclusion';
import ImageSlider from '../../components/franchise-investment/ImageSlider/pages';
import { Metadata } from 'next';

const imageUrls = [
  '/Investment/signage.webp',
  '/Investment/intialcapital.webp',
];
export default function FranchiseDetails() {
  return (
    <div className="font-sans text-gray-800 overflow-x-hidden">
      {/* Hero Section */}
        <div className="py-24 px-4 sm:px-6 lg:px-8 bg-black">
                <div className="max-w-7xl min-h-[500px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  {/* Left Section: Text Content */}
                  <div className="space-y-6 z-10">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
                      Tabla Franchise Investment
                    </h1>
                    <p className="text-lg sm:text-xl text-white">
                     Be a Part of Tabla&apos;s Growing Legacy Join a brand that blends tradition, innovation, and community. Choose your option – a cozy Fast Casual place or an elegant Fine Dining experience.
                    </p>
      
                    {/* Contact Us Link */}
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-3 bg-white text-red-800 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-red-200 hover:text-red-700 transition-all duration-300 ease-in-out"
                    >
                      <Mail className="text-red-800 transition-all duration-300 ease-in-out hover:text-red-700" />
                      Contact Us
                    </Link>
                  </div>
      
                  {/* Image Slider */}
                  <ImageSlider imageUrls={imageUrls} />
                </div>
              </div>
      
     
      {/* Investment Breakdown */}
      <Investment />
      {/* What's Included */}
      <InvestmentInclusionsSection />
      {/* Call to Action */}
      <InvestmentCTASection />
    </div>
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
        alt: 'Franchise Investment Banner with logo and professional design',
      },
    ],
    type: 'website',
  },
};
