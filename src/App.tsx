import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TreatmentMenu from './components/TreatmentMenu';
import SkinQuiz from './components/SkinQuiz';
import BookingForm from './components/BookingForm';
import About from './components/About';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import BrandWhatsAppBubble from './components/BrandWhatsAppBubble';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [prefilledTreatmentId, setPrefilledTreatmentId] = useState<string | undefined>(undefined);

  // Trigger booking experience from global CTA or headers
  const handleOpenBooking = (treatmentId?: string) => {
    setPrefilledTreatmentId(treatmentId);
    setIsBookingOpen(true);
  };

  // Helper to scroll to exact section with offsets
  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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
    <div className="bg-cream min-h-screen text-charcoal font-sans antialiased overflow-x-hidden selection:bg-blush selection:text-taupe">
      {/* 1. Transparent-to-cream dynamic header navigation bar */}
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        onOpenQuiz={() => scrollToId('skin-quiz')}
      />

      {/* 2. Hero Section */}
      <Hero
        onOpenBooking={() => handleOpenBooking()}
        onExploreTreatments={() => scrollToId('treatments')}
      />

      {/* 3. About Section / Our Philosophy */}
      <About />

      {/* 4. Skincare Treatment Selection Menu */}
      <TreatmentMenu
        onBookTreatment={(treatmentId) => handleOpenBooking(treatmentId)}
      />

      {/* 5. Custom Skin Diagnostic Quiz */}
      <SkinQuiz
        onBookTreatment={(treatmentId) => handleOpenBooking(treatmentId)}
        onExploreActive={() => scrollToId('treatments')}
      />

      {/* 6. Interactive Studio Gallery */}
      <Gallery />

      {/* 7. Client Reviews / Testimonials */}
      <Testimonials />

      {/* 8. Frequently Asked Questions */}
      <FAQ />

      {/* 9. Unified Contact / Footer including newsletter inscription */}
      <Footer />

      {/* WhatsApp Chat Support Bubble */}
      <BrandWhatsAppBubble />

      {/* 9. Dynamic Booking Form Slider Drawer overlay */}
      <BookingForm
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedTreatmentId={prefilledTreatmentId}
      />
    </div>
  );
}
