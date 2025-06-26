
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
import AccessibilityScript from "@/components/accessibie";
import SocialLinks from "@/components/fixedLinks/page";
import VideoSection from "@/components/Video/page";
export default async function Home() {
  return (
    <>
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
      <VideoSection/>
      <Faq />
<SocialLinks/>
 <AccessibilityScript />
        </>
  );
}
