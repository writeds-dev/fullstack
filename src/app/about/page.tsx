import Aboutus from "./components/Aboutus";

export const metadata = {
  title: 'About Us | Get to Know Tabla Franchise',
  description:
    'Learn how Tabla Franchise is redefining Indian dining with innovation, quality, and proven success. Discover our story today.',
  keywords: [
    'Tabla restaurant franchise',
    'Tabla Indian food franchise',
    'Invest in Tabla franchise USA',
    'Tabla fine dining franchise opportunity',
  ],
  alternates: {
    canonical: 'https://www.tablafranchise.com/about-us',
  },
  openGraph: {
    title: 'About Us | Get to Know Tabla Franchise',
    description:
      'Learn how Tabla Franchise is redefining Indian dining with innovation, quality, and proven success. Discover our story today.',
    url: 'https://www.tablafranchise.com/about-us',
    type: 'website',
    images: [
      {
        url: 'https://www.tablafranchise.com/shared/logo-new.svg',
        width: 1200,
        height: 630,
        alt: 'Tabla Franchise Logo',
      },
    ],
  },
  robots: 'index, follow',
};
  
export default function Page() {
  return <Aboutus />;
}
