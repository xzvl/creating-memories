import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ValueProps from "@/components/ValueProps";
import PortfolioSection from "@/components/PortfolioSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import TestimonialSection from "@/components/TestimonialSection";
import GallerySection from "@/components/GallerySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-24">
        <HeroSection />
        <ValueProps />
        <PortfolioSection />
        <ServicesSection />
        <AboutSection />
        <TestimonialSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
