import { Metadata } from 'next';
import Hero from '../../components/stories/Main/page';
export const metadata: Metadata = {
  title: 'Inspiring Tabla Franchise Success Stories & Growth Journey | Tabla Franchise',
  description:"Explore real Tabla franchise success stories, thriving locations, and how our proven Indian restaurant franchise model drives growth, support, and lasting success for owners.",
  keywords: ['Tabla franchise success stories, Indian restaurant franchise success, real franchise owner success stories, successful Indian food franchise model, stories'],
  alternates: {
    canonical: 'https://www.tablafranchise.com/stories',
  },
  openGraph: {
    title: 'Inspiring Tabla Franchise Success Stories & Growth Journey | Tabla Franchise',
    description: 'Explore real Tabla franchise success stories, thriving locations, and how our proven Indian restaurant franchise model drives growth, support, and lasting success for owners.',
    url: 'https://www.tablafranchise.com/stories',
    type: 'website',
    images: [{ url: 'https://www.tablafranchise.com/shared/logo-new.svg', width: 800, height: 600, alt: 'Tabla Franchise Logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fine Dining Franchise Opportunity | Tabla Franchise',
    images: ['https://www.tablafranchise.com/shared/logo-new.svg'],
  },
};

export default function Page() {
  return <Hero />;
}

