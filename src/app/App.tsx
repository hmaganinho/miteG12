import Header from './components/modern/Header';
import HeroSection from './components/modern/HeroSection';
import ServicesSection from './components/modern/ServicesSection';
import GallerySection from './components/modern/GallerySection';
import TestimonialsSection from './components/modern/TestimonialsSection';
import AboutSection from './components/modern/AboutSection';
import FAQSection from './components/modern/FAQSection';
import ContactSection from './components/modern/ContactSection';
import CTASection from './components/modern/CTASection';
import Footer from './components/modern/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <GallerySection />
        <TestimonialsSection />
        <AboutSection />
        <FAQSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
