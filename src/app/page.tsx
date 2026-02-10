import HeroBanner from "@/components/Home/home-banner";
import About from "@/components/Home/about";
import WhyChoose from "@/components/Home/why-choose";
import Invest from "@/components/Home/invest";
import ModernIndian from "@/components/Home/modern-indian";
import FineDining from "@/components/Home/fine-dining";
import Awards from "@/components/Home/awards";
import Steps from "@/components/Home/steps";
import Join from "@/components/Home/join";
import Requirement from "@/components/Home/requirements";
import Founders from "@/components/Home/founders";
import Faq from "@/components/Home/faq";
import SocialLinks from "@/components/Home/fixedLinks/page";
import VideoSection from "@/components/Home/Video/page";
import Testimonial from "@/components/Home/Testimonial/page";
import Marquee from "@/components/chooseus/Marquee/page";
import InfiniteMarquee from "@/components/Home/Marquee/page";
import SimpleTablaExpress from "@/components/Home/Express/page";

export default async function Home() {
  return (
    <>
      <HeroBanner {...heroData} />
      <InfiniteMarquee/>
      <WhyChoose {...dynamicData} />
      <About />
      <Testimonial/>
      <Invest {...investmentData} />
      <FineDining />
      <SimpleTablaExpress/>
      <ModernIndian />
      <Awards />
      <Join content={joinContent} />
      <Marquee/>
      <Steps {...stepsData} />
      <Requirement content={pageContent} />
      <Founders />
      <VideoSection content={videoContent} />
      <Faq />
      <SocialLinks />
    </>
  );
}

const heroData = {
  backgroundImage: "/Home/ovideo.webp",
  heading: "Modern",
  highlightedWord: "Indian",
  subtitle: "Looking to start your own Indian dining venture?",
  description:
    "Tabla offers a proven, profitable franchise model with full support — let's build your success.",
  phoneNumber: "689-698-9212",
  awards: [
    { src: "/shared/image-1.webp", alt: "franchise-1" },
    { src: "/shared/image-2.webp", alt: "franchise-2" },
    { src: "/shared/image-3.webp", alt: "franchise-3" },
    { src: "/shared/image-4.webp", alt: "franchise-4" },
    { src: "/shared/image-5.webp", alt: "franchise-5" },
    { src: "/shared/image-6.webp", alt: "franchise-6" },
  ],
   
};

// ----------------------------------------------------------------------------------------------
interface ImageItem {
  src: string;
  alt: string;
}
interface WhyChooseUsProps {
  sectionTagline: string;
  headingLine1: string;
  headingLine2: string;
  introHeading: string;
  introText: string;
  benefitsHeading: string;
  benefitsList: { title: string; description: string }[];
  ctaText: string;
  ctaHref: string;
  images: ImageItem[];
}

const dynamicData: WhyChooseUsProps = {
  sectionTagline: "Discover Why Our Service is the Best",
  headingLine1: "Your Trusted Partner",
  headingLine2: "In Every Step of the Way",
  introHeading: "Why Franchise with Tabla?",
  introText: `Partnering with Tabla Restaurant Franchise means more than just business — it's a step into a legacy of <a href="https://www.tablafranchise.com/franchiese-model/fine-dining-franchise" target="_blank">modern Indian fine dining</a> excellence. With proven systems, ongoing support, and a beloved menu, you're investing in more than a brand — you're joining a family of growth, flavor, and success.`,
  benefitsHeading: "The Benefits of Franchise with Us",
  benefitsList: [
    { title: "Strong Marketing & Tech Support", description: "From digital marketing to reservation tech — we've got you covered." },
    { title: "Proven Success Across the U.S.", description: "A fast-growing Indian brand with locations thriving nationwide." },
    { title: "Franchise Support You Can Count On", description: "We guide you from setup to growth with ongoing mentorship." },
  ],
  ctaText: "Get Started Today",
  ctaHref: "#home-form",
  images: [
    { src: "/Home/fortworth.webp", alt: "Restaurant Franchise USA" },
    { src: "/Home/Laknona.webp", alt: "Restaurant Franchise USA" },
    { src: "/Home/orlando.webp", alt: "Restaurant Franchise USA" },
    { src: "/Home/ovideo.webp", alt: "Restaurant Franchise USA" },
    { src: "/Home/Schamburg.webp", alt: "Restaurant Franchise USA" },
  ] as ImageItem[]
};
// ----------------------------------------------------------------------------------------------
import { InvestContent } from '@/components/Home/invest';
const investmentData: InvestContent = {
  heading: "Restaurant Franchise Opportunity",
  subheading: "with Tabla — Invest in a Trusted Brand",
  paragraph: `Ready to invest in a high-growth restaurant franchise? Tabla is a leading premium dining brand in Central Florida, now expanding across the U.S. Franchisees can choose from two flexible ownership models: Full-Service Fine Dining or Fast Casual — both offering authentic Indian Fusion Cuisine curated for modern diners. Join Tabla to bring a top-tier culinary experience to your local market — with full support and brand power.`,
  ctaText: "Get Started",
  ctaHref: "#home-form",
  image: {
    src: "/About/coins.webp",
    alt: "Restaurant Franchise Investment",
    width: 1024,
    height: 652,
  },
};
// ----------------------------------------------------------------------------------------------
import { LucideHome, LucideMapPin, LucideCheckCircle, LucideUserCheck } from "lucide-react";
const stepsData = {
  sectionTagline: "How it Works",
  heading: "Steps to Own a Tabla Franchise",
  description: "Owning a Tabla franchise is more than a business decision — it is an opportunity to bring bold, modern Indian and Asian cuisine to your community. We have designed a streamlined, transparent, and supportive process to help you go from inquiry to grand opening with clarity and confidence.",
  steps: [
    {
      title: " Chat",
      desc: "Chat with our franchise team to get started.",
      icon: LucideHome, 
    },
    {
      title: " Visit Us",
      desc: "Explore our concept and meet the Tabla team.",
      icon: LucideMapPin,
    },

    {
      title: " Receive",
      desc: "Get detailed documentation and the Franchise Kit.",
      icon: LucideUserCheck, 
    },
    {
      title: " Onboarding",
      desc: "Begin onboarding and launch planning.",
      icon: LucideUserCheck, 
    },
    {
      title: " Approval",
      desc: "Get reviewed and approved by our leadership team.",
      icon: LucideCheckCircle, 
    },
  ],
  cta: {
    text: "Get Started Now",
    href: "#home-form",
  },
  image: {
    src: "/Home/ovideo.webp",
    alt: "Investment Process",
    width: 1200,
    height: 600,
  },
};
// ----------------------------------------------------------------------------------------------
import { JoinContent } from "@/components/Home/join";
export const joinContent: JoinContent = {
  title: "Join the Growth Movement",
  subtitle: "We are expanding rapidly across the country",
  description: "Join us and become a part of our fast-growing network of franchises.",
  ctaText: "Get Started",
  ctaHref: "#home-form",
  mapImage: {
    src: "/About/newmap.webp",
    alt: "Map showing growth locations",
    width: 1200,
    height: 800,
  },
  markers: [
   
    {
      id: 1,
      top: "76%",
      left: "78%",
      label: "Central Florida",
      storeList: [
        "Orlando", 
        "Winter Park", 
        "Lake Nona", 
        "Oviedo", 
        "Clermont", 
        "St. Petersburg (Coming soon)"
      ],
    },
    {
      id: 2,
      top: "65%",
      left: "45%",
      label: "Texas Area",
      storeList: [
        "Fort Worth", 
        "The Colony", 
        "Grapevine (Coming Soon)"
      ],
    },
    {
      id: 3,
      top: "45%",
      left: "62%",
      label: "Schaumburg, IL",
      storeList: [] 
    },
    {
      id: 5,
      top: "28%",
      left: "90%",
      label: "Boston, MA",
      storeList: ["Coming Soon"]
    },
    {
      id: 6,
      top: "50%",
      left: "70%",
      label: " Kentucky",
      storeList: [
        "Richmond", 
        "Lexington (Coming soon)"
      ],
    },
    {
      id: 7,
      top: "30%",
      left: "53%",
      label: "Eden Prairie, MN",
      storeList: []
    },
  ],
};
// ----------------------------------------------------------------------------------------------
// financialData.ts
const pageContent = {
  heading: "Franchise Financial Requirements",
  description:
    "To successfully launch and operate a Tabla Restaurant Franchise, it's essential to understand the financial commitment involved. Your investment not only secures the brand, systems, and support but also sets the foundation for long-term success.",
  image: {
    src: "/Investment/intialcapital.webp",
    alt: "best food franchise to own",
    width: 600,
    height: 400,
  },
  features: [
    {
      title: "Startup Investment",
      description: "Ranges from $185K to $400K for Fast Casual, and $324K to $629K for Fine Dining.",
      bg: "bg-blue-500", 
    },
    {
      title: "Initial Franchise Fee",
      description: "A one-time fee of $36K for Fast Casual and $45K for Fine Dining.",
      bg: "bg-green-500",
    },
    {
      title: "Brand Development Fund",
      description: "Contributing 2% of Gross Sales.",
      bg: "bg-yellow-500",
    },
    {
      title: "Ongoing Royalty",
      description: "6% of Gross Sales for continued support and training.",
      bg: "bg-red-500",
    },
  ], 
   ctaText: "Apply Now",
  ctaHref: "#home-form",
};

import  { VideoContent } from '@/components/Home/Video/page';
import { Metadata } from "next";
const videoContent: VideoContent = {
  heading: "Discover the Tabla Franchise Opportunity",
  highlight: "Tabla Franchise",
  description:
    "Watch our short video to learn how Tabla is redefining Indian dining across the U.S. — and how you can be part of this exciting journey.",
  videoUrl: "https://tabla-static.s3.us-east-2.amazonaws.com/home%2Bvedio_update+2.mp4", 
  ctaText: "Get Started",
  ctaHref: "#home-form",
};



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
