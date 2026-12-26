import Hero from "./home-sections/Hero";
import About from "./home-sections/About";
import Process from "./home-sections/Process";
import WhyChooseUs from "./home-sections/WhyChooseUs";
import TokenEcosystem from "./home-sections/TokenEcosystem";
import Pricing from "./home-sections/Pricing";
import Testimonials from "./home-sections/Testimonials";
import FAQ from "./home-sections/FAQ";
import ContactUs from "./home-sections/ContactUs";
import CTA from "./home-sections/CTA";
import Roadmap from "./home-sections/Roadmap";
import Banner from "../../components/common/Banner";
import Popup from "../../components/common/Popup";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Process />
      <Roadmap/>
      <WhyChooseUs />
      {/* <TokenEcosystem /> */}
      {/* <Pricing /> */}
      <Testimonials />
      <FAQ />
      <ContactUs />
      <CTA />
      <Banner/>
      {/* <Popup/> */}
    </>
  );
}
