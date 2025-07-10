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
      <WhyChoose />
      <Invest />
      <FineDining />
      <ModernIndian />
      <Awards />
      <Steps />
      <Join />
      <Requirements />
      <Founders />
      <VideoSection />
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