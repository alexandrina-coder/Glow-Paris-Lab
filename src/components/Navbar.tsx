import { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Calendar } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: (treatmentId?: string) => void;
  onOpenQuiz: () => void;
}

export default function Navbar({ onOpenBooking, onOpenQuiz }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isScrolled
          ? 'bg-cream/90 backdrop-blur-md shadow-sm border-b border-blush/30 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <div
            id="brand-logo"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="cursor-pointer group flex items-center space-x-1.5 xs:space-x-2"
          >
            <Sparkles className="h-4 w-4 xs:h-5 xs:w-5 text-gold-muted/80 group-hover:rotate-12 transition-transform duration-500" />
            <span className="font-serif text-sm xs:text-base sm:text-xl lg:text-2xl tracking-widest text-charcoal font-medium whitespace-nowrap">
              GLOW PARIS LAB
            </span>
          </div>

          {/* Desktop Navigation Links (French) */}
          <div id="desktop-nav-links" className="hidden lg:flex items-center space-x-8">
            <button
              id="nav-link-treatments"
              onClick={() => scrollToSection('treatments')}
              className="text-xs tracking-widest uppercase hover:text-gold-muted text-charcoal/80 transition-colors duration-300 font-sans"
            >
              Nos Soins
            </button>
            <button
              id="nav-link-quiz"
              onClick={onOpenQuiz}
              className="text-xs tracking-widest uppercase hover:text-gold-muted text-charcoal/80 transition-colors duration-300 font-sans"
            >
              Diagnostic
            </button>
            <button
              id="nav-link-about"
              onClick={() => scrollToSection('about')}
              className="text-xs tracking-widest uppercase hover:text-gold-muted text-charcoal/80 transition-colors duration-300 font-sans"
            >
              Notre Philosophie
            </button>
            <button
              id="nav-link-contact"
              onClick={() => scrollToSection('contact')}
              className="text-xs tracking-widest uppercase hover:text-gold-muted text-charcoal/80 transition-colors duration-300 font-sans"
            >
              Contact
            </button>
          </div>

          {/* Desktop Booking CTA */}
          <div className="hidden lg:flex items-center">
            <button
              id="navbar-cta-book"
              onClick={() => onOpenBooking()}
              className="bg-charcoal text-cream font-sans text-xs tracking-widest uppercase py-3 px-6 hover:bg-cream hover:text-charcoal border border-charcoal transition-all duration-300 flex items-center space-x-2 shadow-sm cursor-pointer"
            >
              <Calendar className="h-4 w-4" />
              <span>Réserver un Soin</span>
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="lg:hidden flex items-center">
            <button
              id="mobile-menu-trigger"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-charcoal p-1 hover:text-gold-muted transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-drawer-overlay"
        className={`fixed inset-0 bg-charcoal/10 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div
          id="mobile-drawer-content"
          className={`absolute top-0 right-0 w-4/5 max-w-sm h-screen bg-cream shadow-2xl p-6 transition-transform duration-300 transform flex flex-col justify-between ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            <div className="flex items-center justify-between border-b border-blush/30 pb-4 mb-8">
              <span className="font-serif text-lg tracking-widest text-charcoal font-medium">
                GLOW PARIS LAB
              </span>
              <button
                id="mobile-drawer-close"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-charcoal p-1 hover:text-gold-muted"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="flex flex-col space-y-6">
              <button
                id="mobile-nav-treatments"
                onClick={() => scrollToSection('treatments')}
                className="text-left font-serif text-xl tracking-wide text-charcoal hover:translate-x-2 transition-transform duration-300"
              >
                Nos Soins
              </button>
              <button
                id="mobile-nav-quiz"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenQuiz();
                }}
                className="text-left font-serif text-xl tracking-wide text-charcoal hover:translate-x-2 transition-transform duration-300"
              >
                Diagnostic Cutané
              </button>
              <button
                id="mobile-nav-about"
                onClick={() => scrollToSection('about')}
                className="text-left font-serif text-xl tracking-wide text-charcoal hover:translate-x-2 transition-transform duration-300"
              >
                Notre Philosophie
              </button>
              <button
                id="mobile-nav-gallery"
                onClick={() => scrollToSection('gallery')}
                className="text-left font-serif text-xl tracking-wide text-charcoal hover:translate-x-2 transition-transform duration-300"
              >
                L’Atelier
              </button>
              <button
                id="mobile-nav-testimonials"
                onClick={() => scrollToSection('testimonials')}
                className="text-left font-serif text-xl tracking-wide text-charcoal hover:translate-x-2 transition-transform duration-300"
              >
                Avis Clients
              </button>
              <button
                id="mobile-nav-contact"
                onClick={() => scrollToSection('contact')}
                className="text-left font-serif text-xl tracking-wide text-charcoal hover:translate-x-2 transition-transform duration-300"
              >
                Contact
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <button
              id="mobile-drawer-quick-quiz"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenQuiz();
              }}
              className="w-full text-center py-3 px-4 border border-charcoal/20 hover:border-charcoal text-charcoal/80 font-sans text-xs tracking-widest uppercase transition-colors"
            >
              Analyser Ma Peau
            </button>
            <button
              id="mobile-drawer-cta-book"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full bg-charcoal text-cream py-3 px-4 font-sans text-xs tracking-widest uppercase hover:bg-cream hover:text-charcoal border border-charcoal transition-all"
            >
              Réserver une Consultation
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
