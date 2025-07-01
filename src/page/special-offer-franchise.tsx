
import Head from "next/head";
import HeroBanner from "@/components/home-banner";  
import About from "@/components/about";
import WhyChoose from "@/components/why-choose";
import Invest from "@/components/invest";
import ModernIndian from "@/components/modern-indian";
import FineDining from "@/components/fine-dining";
import Awards from "@/components/awards";
import Steps from "@/components/steps";
import Join from "@/components/join";
import Requirements from "@/components/requirements";
import Founders from "@/components/founders";
import Faq from "@/components/faq";
import SocialLinks from "@/components/fixedLinks/page";
import AccessibilityScript from "@/components/accessibie";

export default function SpecialOfferFranchise() {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex, nofollow" />
        <title>Special Offer Franchise - Tablafranchise</title>
      </Head>

      {/* Add your homepage components here */}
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
      <Faq />
      <SocialLinks />
      <AccessibilityScript />
    </>
  );
}
