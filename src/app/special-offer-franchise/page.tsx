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

export default async function Home() {
  return (
    <>
      {/* Add noindex meta tag */}
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      
      <HeroBanner />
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
