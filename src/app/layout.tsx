import "@/app/globals.scss";
import Layout from "@/components/Home/shared/layout";
import PixelScripts from "@/components/Home/pixelScripts";
import { PostHogProvider } from "@/components/Home/PostHogProvider";
import Script from "next/script";
import { Poppins } from "next/font/google";
import type { Metadata } from "next";
import Image from "next/image";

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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
        <noscript>
          <Image
            height={1}
            width={1}
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1381085842889541&ev=PageView&noscript=1"
            alt="Fb pixel"
          />
        </noscript>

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

        {/* Tawk.to Chatbot */}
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

        {/* Your Pixel Scripts and Layout */}
        <PixelScripts />
        <PostHogProvider>
          <Layout>{children}</Layout>
        </PostHogProvider>
      </body>
    </html>
  );
}
