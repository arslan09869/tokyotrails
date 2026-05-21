import { useCallback } from 'react';
import { useLenis } from './hooks/useLenis';
import Navigation from './components/Navigation';
import CustomCursor from './components/CustomCursor';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import IncludedSection from './sections/IncludedSection';
import ContactSection from './sections/ContactSection';
import FooterSection from './sections/FooterSection';

export default function App() {
  const lenisRef = useLenis();

  const handleNavigate = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (el && lenisRef.current) {
        lenisRef.current.scrollTo(el, { offset: 0, duration: 1.5 });
      } else if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [lenisRef]
  );

  return (
    <div className="relative bg-[#0A0A0A] min-h-screen">
      <CustomCursor />
      <Navigation onNavigate={handleNavigate} />
      <main>
        <HeroSection onBookClick={() => handleNavigate('contact')} />
        <AboutSection />
        <IncludedSection />
        <ContactSection />
      </main>
      <FooterSection onNavigate={handleNavigate} />
    </div>
  );
}
