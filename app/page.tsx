import AboutSection from "@/components/common/AboutSection";
import Footer from "@/components/common/Footer";
import Header from "@/components/common/Header";
import ContactSection from "@/components/sections/ContactSection";
import EmbassiesSection from "@/components/sections/EmbassiesSection";
import FAQSection from "@/components/sections/FaqSection";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import TestimonialsSection from "@/components/sections/TestimonialsSections";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";

export default function Home() {
  return (
    <>
      <Header />
      <main id="home" className="flex min-h-screen scroll-mt-24 flex-col gap-4 bg-white sm:gap-6 lg:gap-8">

        <HeroSection />

        <AboutSection />

        <ServicesSection />

        <EmbassiesSection />

        <WhyChooseUsSection />

        <TestimonialsSection />

        <FAQSection />

        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
