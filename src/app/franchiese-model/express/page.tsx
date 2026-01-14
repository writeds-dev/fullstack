
import { Metadata } from 'next';
import HeroSection from '@/components/express/Hero/page';
import ChooseUs from '@/components/express/WhyChooseUs/ChooseUs';
import Beliefs from '@/components/express/TrueBeliefs/Beliefs';
import FAQHandbook from '@/components/express/faq';
import Contact from '@/components/finedining-franchise/CTA/page';
import Testimonial from '@/components/express/Testimonial/page';
import DesignSection from '@/components/express/Designed/page';
import FeaturesSection from '@/components/express/Features/Page';
export default function FineDiningPage() {
  return (
    <div className="font-sans text-slate-900 bg-white selection:bg-red-100 selection:text-red-900">
      
      {/* Interactive Hero Section (Client Component) */}
      <HeroSection />

      {/* Static Page Content Stack */}
      <div className="relative z-10 bg-white shadow-[0_-10px_40px_rgba(0,0,0,0.03)]">
        <DesignSection />
        <Beliefs />
        
        {/* Scroll Anchor */}
        <div id="model" className="scroll-mt-24"></div>

        <ChooseUs />
        <Testimonial />
        <FeaturesSection />
        <FAQHandbook />
        <Contact />
      </div>

    </div>
  );
}
export const metadata: Metadata = {
  title: 'Tabla Express: Indian Restaurant Express Opportunity in USA',
  description:
    'Join Tabla Express, a premier Indian restaurant express opportunity in the USA, offering fast service, bold flavors, and a scalable, low-footprint franchise model.',
  keywords: [
    "Indian food takeout franchise, Indian restaurant express model, Tabla Express Franchise, Franchise Model Express, Indian food franchise express model, Takeaway Indian restaurant franchise, Food court Indian franchise, Mall food franchise opportunity"
  ],
  alternates: {
    canonical: 'https://www.tablafranchise.com/franchiese-model/express',
  },
  openGraph: {
    title: 'Tabla Express: Indian Restaurant Express Opportunity in USA',
    description:
      'Join Tabla Express, a premier Indian restaurant express opportunity in the USA, offering fast service, bold flavors, and a scalable, low-footprint franchise model',
    url: 'https://www.tablafranchise.com/franchiese-model/express',
    type: 'website',
    images: [
      {
        url: 'https://www.tablafranchise.com/shared/logo-new.svg',
        width: 800,
        height: 600,
        alt: 'Tabla Franchise Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tabla Express: Indian Restaurant Express Opportunity in USA',
    description:
      'Explore a scalable and modern food business model with Tabla’s Express franchise opportunity.',
    images: ['https://www.tablafranchise.com/shared/logo-new.svg'],
  },
};

