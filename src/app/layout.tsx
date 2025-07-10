import "@/app/globals.scss";
import Layout from "@/components/Home/shared/layout";
import PixelScripts from "@/components/Home/pixelScripts";
import { PostHogProvider } from "@/components/Home/PostHogProvider";
import Script from "next/script";
import { Poppins } from "next/font/google";
import { headers } from "next/headers"; 
import type { Metadata } from "next";
import Head from "next/head";

const Schemas=[
{
  "url": "/about",
  "local_schema": {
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
      "addressCountry": "US"
    },
    "sameAs": [
      "https://www.facebook.com/Tablacuisine",
      "https://www.instagram.com/tablacuisine/#",
      "https://www.youtube.com/@Tablacuisine",
      "https://x.com/tablacuisine"
    ]
  },
  "organization_schema": {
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
      "areaServed": "US"
    },
    "sameAs": [
      "https://www.facebook.com/Tablacuisine",
      "https://x.com/tablacuisine",
      "https://www.instagram.com/tablacuisine/",
      "https://www.youtube.com/@Tablacuisine"
    ]
  }
},
// Mission
{
  "url": "/about/Mission",
  "local_schema": {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Tabla Franchise",
    "image": "https://www.tablafranchise.com/shared/logo-new.svg",
    "@id": "https://www.tablafranchise.com/about-us/Mission/#localbusiness",
    "url": "https://www.tablafranchise.com/about-us/Mission",
    "telephone": "+1 (689) 698-9212",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "5829 Grand National Drive",
      "addressLocality": "Orlando",
      "addressRegion": "FL",
      "postalCode": "32819",
      "addressCountry": "US"
    },
    "sameAs": [
      "https://www.facebook.com/Tablacuisine",
      "https://www.instagram.com/tablacuisine",
      "https://www.youtube.com/@Tablacuisine",
      "https://x.com/tablacuisine"
    ]
  },
  "organization_schema": {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Tabla Franchise",
    "alternateName": "Tabla Franchise",
    "url": "https://www.tablafranchise.com/about-us/Mission",
    "logo": "https://www.tablafranchise.com/shared/logo-new.svg",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1 (689) 698-9212",
      "contactType": "customer service",
      "areaServed": "US"
    },
    "sameAs": [
      "https://www.facebook.com/Tablacuisine",
      "https://x.com/tablacuisine",
      "https://www.instagram.com/tablacuisine",
      "https://www.youtube.com/@Tablacuisine"
    ]
  }
},
// contact
{
  "url": "/contact",
  "local_schema": {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Contact Tabla Franchise | Start Your Journey",
    "@id": "https://www.tablafranchise.com/contactUs/#localbusiness",
    "url": "https://www.tablafranchise.com/contactUs/",
    "telephone": "+1 (689) 698-9212",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "5829 Grand National Drive",
      "addressLocality": "Orlando",
      "addressRegion": "FL",
      "postalCode": "32819",
      "addressCountry": "US"
    },
    "sameAs": [
      "https://www.facebook.com/Tablacuisine",
      "https://www.instagram.com/tablacuisine/",
      "https://www.youtube.com/@Tablacuisine",
      "https://x.com/tablacuisine"
    ]
  },
  "organization_schema": {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Contact Tabla Franchise | Start Your Journey",
    "alternateName": "Tabla Franchise",
    "url": "https://www.tablafranchise.com/contactUs",
    "logo": "https://www.tablafranchise.com/shared/logo-new.svg",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1 (689) 698-9212",
      "contactType": "customer service",
      "areaServed": "US"
    },
    "sameAs": [
      "https://www.facebook.com/Tablacuisine",
      "https://x.com/tablacuisine",
      "https://www.instagram.com/tablacuisine/",
      "https://www.youtube.com/@Tablacuisine"
    ]
  }
},
// fast casual 
{
  "url": "/franchiese-model/fast-casual-franchise",
  "local_schema": {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Fast Casual Restaurant Franchise | Tabla Franchise",
    "image": "",
    "@id": "https://www.tablafranchise.com/franchiese-model/fast-casual-franchise/#localbusiness",
    "url": "https://www.tablafranchise.com/franchiese-model/fast-casual-franchise",
    "telephone": "+1 (689) 698-9212",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "5829 Grand National Drive",
      "addressLocality": "Orlando",
      "addressRegion": "FL",
      "postalCode": "32819",
      "addressCountry": "US"
    },
    "sameAs": [
      "https://www.facebook.com/Tablacuisine",
      "https://www.instagram.com/tablacuisine/#",
      "https://www.youtube.com/@Tablacuisine",
      "https://x.com/tablacuisine"
    ]
  },
  "organization_schema": {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Fast Casual Restaurant Franchise | Tabla Franchise",
    "alternateName": "Tabla Franchise",
    "url": "https://www.tablafranchise.com/franchiese-model/fast-casual-franchise/",
    "logo": "https://www.tablafranchise.com/shared/logo-new.svg",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1 (689) 698-9212",
      "contactType": "customer service",
      "areaServed": "US"
    },
    "sameAs": [
      "https://www.facebook.com/Tablacuisine",
      "https://x.com/tablacuisine",
      "https://www.instagram.com/tablacuisine/",
      "https://www.youtube.com/@Tablacuisine"
    ]
  }
},
// fine dine
{
  "url": "/franchiese-model/fine-dining-franchise",
  "local_schema": {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Fine Dining Franchise Opportunity | Tabla Franchise",
    "image": "",
    "@id": "https://www.tablafranchise.com/franchiese-model/fine-dining-franchise/#localbusiness",
    "url": "https://www.tablafranchise.com/franchiese-model/fine-dining-franchise",
    "telephone": "+1 (689) 698-9212",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "5829 Grand National Drive",
      "addressLocality": "Orlando",
      "addressRegion": "FL",
      "postalCode": "32819",
      "addressCountry": "US"
    },
    "sameAs": [
      "https://www.facebook.com/Tablacuisine",
      "https://www.instagram.com/tablacuisine/#",
      "https://www.youtube.com/@Tablacuisine",
      "https://x.com/tablacuisine"
    ]
  },
  "organization_schema": {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Fine Dining Franchise Opportunity in USA | Tabla Franchise",
    "alternateName": "Tabla Franchise",
    "url": "https://www.tablafranchise.com/franchiese-model/fine-dining-franchise",
    "logo": "https://www.tablafranchise.com/shared/logo-new.svg",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1 (689) 698-9212",
      "contactType": "customer service",
      "areaServed": "US"
    },
    "sameAs": [
      "https://www.facebook.com/Tablacuisine",
      "https://x.com/tablacuisine",
      "https://www.instagram.com/tablacuisine/",
      "https://www.youtube.com/@Tablacuisine"
    ]
  }
},
// investment 
{
  "url": "/franchise-investment",
  "local_schema": {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Franchise Investment Opportunity | Launch a Profitable Franchise",
    "image": "https://www.tablafranchise.com/Investment/franchise-image.jpg",
    "@id": "https://www.tablafranchise.com/franchise-investment/#localbusiness",
    "url": "https://www.tablafranchise.com/franchise-investment",
    "telephone": "+1 (689) 698-9212",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "5829 Grand National Drive",
      "addressLocality": "Orlando",
      "addressRegion": "FL",
      "postalCode": "32819",
      "addressCountry": "US"
    },
    "sameAs": [
      "https://www.facebook.com/Tablacuisine",
      "https://www.instagram.com/tablacuisine/#",
      "https://www.youtube.com/@Tablacuisine",
      "https://x.com/tablacuisine"
    ]
  }
},
// why-choose-us
{
  "url": "/why-choose-us",
  "local_schema": {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Why Choose Tabla Franchise | Proven Restaurant Model",
    "@id": "https://www.tablafranchise.com/why-choose-us/#localbusiness",
    "url": "https://www.tablafranchise.com/why-choose-us/",
    "telephone": "+1 (689) 698-9212",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "5829 Grand National Drive",
      "addressLocality": "Orlando",
      "addressRegion": "FL",
      "postalCode": "32819",
      "addressCountry": "US"
    },
    "sameAs": [
      "https://www.facebook.com/Tablacuisine",
      "https://www.instagram.com/tablacuisine/",
      "https://www.youtube.com/@Tablacuisine",
      "https://x.com/tablacuisine"
    ]
  },
  "organization_schema": {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Why Choose Tabla Franchise | Proven Restaurant Model",
    "alternateName": "Tabla Franchise",
    "url": "https://www.tablafranchise.com/why-choose-us/",
    "logo": "https://www.tablafranchise.com/shared/logo-new.svg",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1 (689) 698-9212",
      "contactType": "customer service",
      "areaServed": "US"
    },
    "sameAs": [
      "https://www.facebook.com/Tablacuisine",
      "https://x.com/tablacuisine",
      "https://www.instagram.com/tablacuisine/",
      "https://www.youtube.com/@Tablacuisine"
    ]
  }
}
]

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.tablafranchise.com"),
  title: {
    default: "Indian Restaurant & Food Franchise Opportunity in USA | Tabla",
    template: "%s | Tabla Franchise",
  },
  description:
    "Start your journey with Tabla Franchise – a leading Indian restaurant franchise in the USA. Explore profitable food franchise opportunities today!",
  keywords: [
    "restaurant franchise",
    "indian restaurant franchise in usa",
    "indian restaurant franchise",
    "indian food franchise in usa",
    "food franchises",
    "food franchise opportunities",
    "best food franchises to own",
    "indian franchise in usa",
    "best restaurant franchises to own",
    "tabla restaurant franchise",
    "tabla franchise",
    "buy a franchise",
  ],
  openGraph: {
    title: "Indian Restaurant Franchise in USA | Tabla Franchise Opportunity",
    description:
      "Own a Tabla Indian Restaurant Franchise in USA. Explore the best food franchise opportunities with a proven brand. Buy a franchise & start your success today!",
    url: "https://www.tablafranchise.com",
    siteName: "Tabla Franchise",
    images: [
      {
        url: "https://www.tablafranchise.com/shared/logo-new.svg",
        width: 1200,
        height: 630,
        alt: "Tabla Franchise Logo",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Indian Restaurant Franchise in USA | Tabla Franchise Opportunity",
    description:
      "Own a Tabla Indian Restaurant Franchise in USA. Explore the best food franchise opportunities with a proven brand.",
    images: ["https://www.tablafranchise.com/shared/logo-new.svg"],
  },
  robots: "index, follow",
  alternates: {
    canonical: "https://www.tablafranchise.com",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headersList = await headers();
  const currentUrl = headersList.get("x-original-uri") || "/";  


  console.log(currentUrl,"This is match ur l...");

  //current URL
  const matchedSchema = Schemas.find((schema) => schema.url === currentUrl);


  // console.log(headersList, "This is url ...");

  console.log(matchedSchema, "This is match");

  return (
    <html lang="en" className={poppins.variable}>
      <head>
        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-5PKJ6K37');
            `,
          }}
        />

                {/* Insert Schema JSON-LD only if a match is found */
              
                
                }
                {matchedSchema ? (
          <>
            {matchedSchema.local_schema && (
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify(matchedSchema.local_schema),
                }}
              />
            )}
            {matchedSchema.organization_schema && (
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify(matchedSchema.organization_schema),
                }}
              />
            )}
          </>
        ) : (
          // Optional: Add default schema or handle missing schema gracefully
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Organization",
                "name": "Default Organization",
                "url": "https://www.tablafranchise.com",
                "logo": "https://www.tablafranchise.com/shared/logo-new.svg",
              }),
            }}
          />
        )}
      </head>
      <body
        className="font-sans"
        style={{ fontFamily: "var(--font-poppins), sans-serif" }}
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5PKJ6K37"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        {/* Meta Pixel */}
        <Script id="fb-pixel-base" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)}; 
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0'; 
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1381085842889541');
            fbq('track', 'PageView');
          `} 
        </Script>

        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-3WH3RV9Q65"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-3WH3RV9Q65');
          `}
        </Script>
        
          <Script id="tawk-to-chatbot" strategy="afterInteractive">
          {`
    var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
    (function() {
      var s1 = document.createElement("script"), s0 = document.getElementsByTagName("script")[0];
      s1.async = true;
      s1.src = 'https://embed.tawk.to/682f8d5c669d85190ea028a5/1irss0csv';
      s1.charset = 'UTF-8';
      s1.setAttribute('crossorigin', '*');
      s0.parentNode.insertBefore(s1, s0);
    })();
  `}
        </Script>

        <PixelScripts />
        <PostHogProvider>
          <Layout>{children}</Layout>
        </PostHogProvider>
      </body>
    </html>
  );
}
