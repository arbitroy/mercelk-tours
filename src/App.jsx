import { useMemo } from 'react';
import { X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { AboutSection } from './AboutSection';
import { AfricanBorderBand } from './AfricanBorderBand';
import { COLORS, MENU_ITEMS, SOCIAL_ITEMS } from './COLORS';
import { BookingForm } from './BookingForm';
import { ExcursionsSection } from './ExcursionsSection';
import { Header } from './Header';
import { HeroSection } from './HeroSection';
import { MenuPanel } from './MenuPanel';
import { ToursSection } from './ToursSection';
import { Footer } from './Footer';
import { ServicesSection } from './ServicesSection';

// Larger, calmer East African geometric diamond/chevron woven pattern
const PatternBackground = ({ color = COLORS.darkRed, opacity = 0.1 }) => {
  const [scrollFactor, setScrollFactor] = useState(1);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const windowHeight = window.innerHeight || 1;
        const scrollPosition = window.scrollY % (windowHeight * 1.5);
        const fadePoint = windowHeight * 0.75;
        const calculated = scrollPosition < fadePoint
          ? Math.min(1, 0.7 + (scrollPosition / fadePoint) * 0.3)
          : Math.max(0.7, 1 - ((scrollPosition - fadePoint) / fadePoint) * 0.3);
        setScrollFactor(calculated);
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const svgPattern = useMemo(() => {
    const encoded = encodeURIComponent(color);
    return `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M60 8 L112 60 L60 112 L8 60 Z' fill='none' stroke='${encoded}' stroke-width='1.2' opacity='0.75'/%3E%3Cpath d='M60 28 L92 60 L60 92 L28 60 Z' fill='none' stroke='${encoded}' stroke-width='1' opacity='0.55'/%3E%3Cpath d='M60 44 L76 60 L60 76 L44 60 Z' fill='${encoded}' opacity='0.22'/%3E%3Cpath d='M0 0 L18 18 M120 0 L102 18 M0 120 L18 102 M120 120 L102 102' stroke='${encoded}' stroke-width='1.2' opacity='0.6'/%3E%3Ccircle cx='60' cy='60' r='2.5' fill='${encoded}' opacity='0.8'/%3E%3Ccircle cx='0' cy='60' r='2' fill='${encoded}' opacity='0.55'/%3E%3Ccircle cx='120' cy='60' r='2' fill='${encoded}' opacity='0.55'/%3E%3Ccircle cx='60' cy='0' r='2' fill='${encoded}' opacity='0.55'/%3E%3Ccircle cx='60' cy='120' r='2' fill='${encoded}' opacity='0.55'/%3E%3C/svg%3E")`;
  }, [color]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: svgPattern,
        backgroundSize: '120px 120px',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: opacity * scrollFactor,
        transition: 'opacity 0.25s ease-out',
        maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,1) 8%, rgba(0,0,0,1) 92%, rgba(0,0,0,0.6) 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,1) 8%, rgba(0,0,0,1) 92%, rgba(0,0,0,0.6) 100%)'
      }}
    />
  );
};

// Lightbox Component
const Lightbox = ({ image, onClose }) => {
  if (!image) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.95)',
      zIndex: 10000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }} onClick={onClose}>
      <button onClick={onClose} style={{
        position: 'absolute',
        top: '2rem',
        right: '2rem',
        background: 'transparent',
        border: 'none',
        color: COLORS.sage,
        cursor: 'pointer',
        fontSize: '2rem'
      }}>
        <X size={32} />
      </button>
      <img src={image} alt="Gallery" style={{
        maxWidth: '90%',
        maxHeight: '90vh',
        objectFit: 'contain'
      }} />
    </div>
  );
};

// Contact Section Component
const ContactSection = () => (
  <section id="contact" style={{
    background: COLORS.sage,
    padding: '5rem 2rem 6rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    position: 'relative',
    overflow: 'hidden'
  }}>
    <PatternBackground color={COLORS.darkRed} opacity={0.09} />

    {/* Gradient at the bottom */}
    <div style={{
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: '140px',
      background: 'linear-gradient(to bottom, transparent, rgba(35, 20, 11, 0.16))',
      pointerEvents: 'none',
      zIndex: 0
    }} />

    <div style={{ position: 'relative', zIndex: 1, width: '100%' }}>
      <BookingForm />
    </div>
  </section>
);

// ============= MAIN APP =============
const MercelkTours = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);

  return (
    <div style={{ fontFamily: 'var(--font-body)', color: COLORS.brown, position: 'relative' }}>
      <Header onMenuToggle={() => setIsMenuOpen(!isMenuOpen)} isMenuOpen={isMenuOpen} />
      <MenuPanel
        isOpen={isMenuOpen}
        menuItems={MENU_ITEMS}
        socialItems={SOCIAL_ITEMS}
        onClose={() => setIsMenuOpen(false)}
      />

      <HeroSection PatternBackground={PatternBackground} />
      <AfricanBorderBand variant="crimson" height={22} animated />
      <AboutSection PatternBackground={PatternBackground} />
      <ToursSection PatternBackground={PatternBackground} />
      <AfricanBorderBand variant="gold" height={20} />
      <ExcursionsSection PatternBackground={PatternBackground} />
      <AfricanBorderBand variant="crimson" height={20} />
      <ServicesSection PatternBackground={PatternBackground} />
      <ContactSection />
      <AfricanBorderBand variant="sage" height={22} animated />
      <Footer PatternBackground={PatternBackground} />

      <Lightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </div>
  );
};

export default MercelkTours;
