import HeroSection from "./components/HeroSection";
import ProjectsSection from "./components/ProjectsSection";
import WhyMeSection from "./components/WhyMeSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import PageTransition from "./components/PageTransition";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <PageTransition>
      <main>
        <HeroSection />
        <ProjectsSection />
        <WhyMeSection />
        <TestimonialsSection />
        <ContactSection />
        <FloatingWhatsApp />
        <Footer />
      </main>
    </PageTransition>
  );
}
