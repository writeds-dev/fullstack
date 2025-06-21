import Mission from "./components/mission";

export const metadata = {
  title: 'Our Mission – Tabla Franchise',
  description:
    'At Tabla Franchise, our mission is to bring authentic Indian cuisine to communities across the USA while empowering entrepreneurs through successful restaurant franchise opportunities.',
  keywords: ['mission tabla franchise'],
  alternates: {
    canonical: 'https://www.tablafranchise.com/about-us/Mission',
  },
  openGraph: {
    title: 'Our Mission – Tabla Franchise',
    description:
      'Discover Tabla Franchise\'s mission to bring rich Indian flavors to the nation and empower restaurateurs.',
    url: 'https://www.tablafranchise.com/about-us/Mission',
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
    title: 'Our Mission – Tabla Franchise',
    description:
      'Bringing authentic Indian food to communities across America with our visionary franchise model.',
    images: ['https://www.tablafranchise.com/shared/logo-new.svg'],
  },
};
export default function Page() {
  return <Mission />;
}