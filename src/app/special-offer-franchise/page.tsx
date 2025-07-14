import HeroBanner from "@/components/Home/home-banner";
import About from "@/components/Home/about";
import WhyChoose from "@/components/Home/why-choose";
import Invest from "@/components/Home/invest";
import ModernIndian from "@/components/Home/modern-indian";
import FineDining from "@/components/Home/fine-dining";
import Awards from "@/components/Home/awards";
import Steps from "@/components/Home/steps";
import Join from "@/components/Home/join";
import Requirements from "@/components/Home/requirements";
import Founders from "@/components/Home/founders";
import Faq from "@/components/Home/faq";
import AccessibilityScript from "@/components/Home/accessibie";
import SocialLinks from "@/components/Home/fixedLinks/page";
import VideoSection from "@/components/Home/Video/page";
import Head from "next/head"; // Import Head component

export default function Home() {
  return (
    <>
      {/* Add noindex meta tag */}
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      
      <HeroBanner  {...heroData} />
      <About />
      <WhyChoose {...whyChooseUs} />
      <Invest {...investContent} />
      <FineDining />
      <ModernIndian />
      <Awards />
      <Steps {...stepsContent} />
      <Join content={joinContent} />
      <Requirements content={financialContent} />
      <Founders />
      <VideoSection content={videoContent} />
      <Faq />
      <SocialLinks />
      <AccessibilityScript />
    </>
  );
}


const heroData = {
  backgroundImage: "/Home/ovideo.webp",
  heading: "Modern",
  highlightedWord: "Indian",
  subtitle: "Looking to start your own Indian dining venture?",
  description: "Tabla offers a proven, profitable franchise model with full support — let's build your success.",
  phoneNumber: "689-698-9212",
  awards: [
    { src: "/shared/image-1.webp", alt: "Award 1" },
    { src: "/shared/image-2.webp", alt: "Award 2" },
    { src: "/shared/image-3.webp", alt: "Award 3" },
    { src: "/shared/image-4.webp", alt: "Award 4" },
    { src: "/shared/image-5.webp", alt: "Award 5" },
    { src: "/shared/image-6.webp", alt: "Award 6" },
  ],
};



export const whyChooseUs = {
  sectionTagline: "Why Choose Us?",
  headingLine1: "Tabla — Your Indian Restaurant",
  headingLine2: "Franchise Partner in the U.S.",
  introHeading: "Why Franchise with Tabla?",
  introText: `Partnering with Tabla Restaurant Franchise means more than just business — it's a step into
a legacy of modern Indian fine dining excellence. With proven systems, ongoing support, and
a beloved menu, you're investing in more than a brand — you're joining a family of growth,
flavor, and success.`,
  benefitsHeading: "Key Benefits",
  benefitsList: [
    {
      title: "Strong Marketing & Tech Support",
      description: "From digital marketing to reservation tech — we've got you covered.",
    },
    {
      title: "Proven Success Across the U.S.",
      description: "A fast-growing Indian brand with locations thriving nationwide.",
    },
    {
      title: "Franchise Support You Can Count On",
      description: "We guide you from setup to growth with ongoing mentorship.",
    },
  ],
  ctaText: "Become a Successful Restaurant Owner",
  ctaHref: "#home-form",
  images: [
    { src: "/Home/fortworth.webp" },
    { src: "/Home/Laknona.webp" },
    { src: "/Home/orlando.webp" },
    { src: "/Home/ovideo.webp" },
    { src: "/Home/Schamburg.webp" },
  ],
};

// investData.ts

export const investContent = {
  heading: "Restaurant Franchise Opportunity",
  subheading: "with Tabla — Invest in a Trusted Brand",
  paragraph: `Ready to invest in a high-growth restaurant franchise? Tabla is a
  leading premium dining brand in Central Florida, now expanding across the U.S.
  
  Franchisees can choose from two flexible ownership models: Full-Service Fine Dining
  or Fast Casual — both offering authentic Indian Fusion Cuisine curated for modern diners.
  
  Join Tabla to bring a top-tier culinary experience to your local market — with full support and brand power.`,
  ctaText: "Own a Profitable Indian Restaurant",
  ctaHref: "#home-form",
  image: {
    src: "/About/coins.png",
    alt: "Restaurant Franchise Investment",
    width: 1200,
    height: 600,
  },
};

import {
  MessageSquare,
  FileText,
  MapPin,
  CheckCircle,
  Rocket,
} from "lucide-react";

export const stepsContent = {
  sectionTagline: "Steps",
  heading: "Steps to Own a Tabla Franchise",
  description: `Owning a Tabla franchise is more than a business decision — it is an opportunity to bring
bold, modern Indian and Asian cuisine to your community. We have designed a streamlined,
transparent, and supportive process to help you go from inquiry to grand opening with clarity
and confidence.`,
  steps: [
    {
      title: "Chat",
      desc: "Chat with our franchise team to get started.",
      icon: MessageSquare,
    },
    {
      title: "Receive",
      desc: "Get detailed documentation and the Franchise Kit.",
      icon: FileText,
    },
    {
      title: "Visit Us",
      desc: "Explore our concept and meet the Tabla team.",
      icon: MapPin,
    },
    {
      title: "Approval",
      desc: "Get reviewed and approved by our leadership team.",
      icon: CheckCircle,
    },
    {
      title: "Onboarding",
      desc: "Begin onboarding and launch planning.",
      icon: Rocket,
    },
  ],
  cta: {
    text: "Become a Tabla Restaurant Owner",
    href: "#home-form",
  },
  image: {
    src: "/Home/orlando.webp",
    alt: "Tabla Fine Dining Franchise",
    width: 1200,
    height: 800,
  },
};

// joinData.ts

export const joinContent = {
  title: "We're Growing Quickly",
  subtitle: "Ready to Join Us?",
  description: "Fabulous opportunities available! We are aggressively expanding into the USA.",
  ctaText: "Bring Authentic Indian Flavors to Your City",
  ctaHref: "#home-form",
  mapImage: {
    src: "/About/map.png",
    alt: "Fine Dining Franchise",
    width: 600,
    height: 200,
  },
  markers: [
    { id: 1, top: "65%", left: "45%", label: "FORT WORTH" },
    { id: 2, top: "45%", left: "62%", label: "Schaumburg" },
    { id: 3, top: "70%", left: "78%", label: "WinterPark, Ovideo, LakeNona, Orlando Cafe" },
    { id: 4, top: "45%", left: "82%", label: "Coming Soon: Claremont, FL" },
    { id: 5, top: "35%", left: "90%", label: "Coming Soon: Richmond, FL" },
  ],
};


// invest

// /data/financialData.ts
import {  Leaf, User, Crown } from "lucide-react";
import { ReactNode } from "react";

export interface FinancialFeature {
  icon: () => ReactNode;
  bg: string;
  wrapperBg?: string;
  title: string;
  description: string | (() => ReactNode);
}

export interface FinancialData {
  heading: string;
  subheadingIcon?: () => ReactNode;
  description: string;
  image: {
    src: string;
    alt: string;
  };
  features: FinancialFeature[];
  ctaText: string;
  ctaHref: string;
}

export const financialContent: FinancialData = {
  heading: "Financial Requirement",
  subheadingIcon: () => <Leaf className="w-9 h-9 text-green-700" />,
  description:
    "To successfully launch and operate a Tabla Restaurant Franchise, it's essential to understand the financial commitment involved. Your investment not only secures the brand, systems, and support but also sets the foundation for long-term success.",
  image: {
    src: "/SVG/r-2.webp",
    alt: "Tabla Financial Investment",
  },
  features: [
    {
      icon: () => <Leaf className="w-7 h-7 text-green-700" />,
      bg: "bg-green-100",
      title: "Startup Investment",
      description: () => (
        <>
          $185K to $400K for Fast Casual <br />
          $324K to $629K for Fine Dining
        </>
      ),
    },
    {
      icon: () => <CheckCircle className="w-7 h-7 text-emerald-800" />,
      bg: "bg-white",
      wrapperBg: "bg-white text-white",
      title: "Initial Franchise Fee",
      description: () => (
        <>
          $36K for Fast Casual <br />
          $45K for Fine Dining
        </>
      ),
    },
    {
      icon: () => <User className="w-7 h-7 text-yellow-700" />,
      bg: "bg-yellow-100",
      title: "Brand Development Fund",
      description: "Contributing 2% of Gross Sales",
    },
    {
      icon: () => <Crown className="w-7 h-7 text-red-700" />,
      bg: "bg-red-100",
      title: "Ongoing Royalty",
      description: "6% of Gross Sales for continued support and training",
    },
  ],
  ctaText: "Own Your Profitable Tabla Franchise",
  ctaHref: "#home-form",
};

// data/videoData.ts

export interface VideoContent {
  heading: string;
  highlight: string;
  description: string;
  videoUrl: string;
  ctaText: string;
  ctaHref: string;
}

export const videoContent: VideoContent = {
  heading: "Discover the Tabla Franchise Opportunity",
  highlight: "Tabla Franchise",
  description:
    "Watch our short video to learn how Tabla is redefining Indian dining across the U.S. — and how you can be part of this exciting journey.",
  videoUrl: "https://player.vimeo.com/video/951267091?h=a3aa651a1a",
  ctaText: "Become Your Area's Indian Food Destination",
  ctaHref: "#home-form",
};
