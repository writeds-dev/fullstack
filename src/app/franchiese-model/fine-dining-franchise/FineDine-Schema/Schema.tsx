import Head from "next/head";

const FineDiningData = () => {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Fine Dining Franchise Opportunity in USA | Tabla Franchise",
    alternateName: "Tabla Franchise",
    url: "https://www.tablafranchise.com/franchiese-model/fine-dining-franchise",
    logo: "https://www.tablafranchise.com/shared/logo-new.svg",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1 (689) 698-9212",
      contactType: "customer service",
      areaServed: "US",
    },
    sameAs: [
      "https://www.facebook.com/Tablacuisine",
      "https://x.com/tablacuisine",
      "https://www.instagram.com/tablacuisine/",
      "https://www.youtube.com/@Tablacuisine",
    ],
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Fine Dining Franchise Opportunity | Tabla Franchise",
    image: "",
    "@id":
      "https://www.tablafranchise.com/franchiese-model/fine-dining-franchise/#localbusiness",
    url: "https://www.tablafranchise.com/franchiese-model/fine-dining-franchise",
    telephone: "+1 (689) 698-9212",
    address: {
      "@type": "PostalAddress",
      streetAddress: "5829 Grand National Drive",
      addressLocality: "Orlando",
      addressRegion: "FL",
      postalCode: "32819",
      addressCountry: "US",
    },
    sameAs: [
      "https://www.facebook.com/Tablacuisine",
      "https://www.instagram.com/tablacuisine/#",
      "https://www.youtube.com/@Tablacuisine",
      "https://x.com/tablacuisine",
    ],
  };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
    </Head>
  );
};

export default FineDiningData;
