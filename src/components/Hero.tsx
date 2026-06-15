import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';
import heroSkincare from '../assets/images/hero_skincare_1780901795738.png';
import skincareTreatment from '../assets/images/skincare_treatment_1780901811540.png';


interface HeroProps {
  onOpenBooking: (treatmentId?: string) => void;
  onExploreTreatments: () => void;
}

export default function Hero({ onOpenBooking, onExploreTreatments }: HeroProps) {
  return (
    <section
      id="hero-section"
      className="relative min-h-screen bg-cream flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background soft ambiance blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blush/40 blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[50%] rounded-full bg-blush/30 blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center space-x-2 bg-blush px-4 py-1.5"
              id="hero-badge-tag"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold-muted animate-pulse" />
              <span className="text-[10px] tracking-widest font-sans uppercase text-taupe font-medium">
                Atelier de Soin Parisien
              </span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="font-serif text-3xl xs:text-4xl sm:text-6xl lg:text-[5rem] xl:text-7.5xl text-charcoal leading-[1.12] sm:leading-[1.08] tracking-tight font-light"
                id="hero-main-title"
              >
                Rituels de soin personnalisés, <br />
                <span className="italic font-normal text-gold-muted">façonnés à Paris</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-sans text-sm sm:text-base md:text-lg text-taupe max-w-xl leading-relaxed"
                id="hero-description"
              >
                L'alliance parfaite entre science cutanée rigoureuse et rituels de beauté prestigieux. Découvrez nos soins de cabine sur-mesure, diagnostics numériques avancés et élixirs biologiques de pointe pour révéler votre éclat originel.
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
              id="hero-cta-group"
            >
              <button
                id="hero-cta-primary-book"
                onClick={() => onOpenBooking()}
                className="bg-charcoal text-cream font-sans text-xs tracking-widest uppercase py-4.5 px-8 hover:bg-cream hover:text-charcoal border border-charcoal transition-all duration-300 shadow-md hover:shadow-lg text-center cursor-pointer"
              >
                Réserver un Diagnostic
              </button>
              
              <button
                id="hero-cta-secondary-explore"
                onClick={onExploreTreatments}
                className="bg-transparent text-charcoal font-sans text-xs tracking-widest uppercase py-4.5 px-8 hover:bg-blush border border-charcoal/20 transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Découvrir nos soins</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>

            {/* Quick trust accents */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="grid grid-cols-3 gap-3 sm:gap-6 pt-6 sm:pt-10 border-t border-blush/50"
              id="hero-accents-grid"
            >
              <div id="accent-metric-diagnostics" className="space-y-1">
                <span className="font-serif text-lg xs:text-xl sm:text-2xl text-charcoal block">100%</span>
                <p className="font-sans text-[9px] sm:text-[10px] uppercase tracking-wider sm:tracking-widest text-taupe leading-tight">Sur-Mesure</p>
              </div>
              <div id="accent-metric-aestheticians" className="space-y-1">
                <span className="font-serif text-lg xs:text-xl sm:text-2xl text-charcoal block">Expertes</span>
                <p className="font-sans text-[9px] sm:text-[10px] uppercase tracking-wider sm:tracking-widest text-taupe leading-tight">Facialistes d'État</p>
              </div>
              <div id="accent-metric-formulas" className="space-y-1">
                <span className="font-serif text-lg xs:text-xl sm:text-2xl text-charcoal block">Elite</span>
                <p className="font-sans text-[9px] sm:text-[10px] uppercase tracking-wider sm:tracking-widest text-taupe leading-tight">Botanique Active</p>
              </div>
            </motion.div>
          </div>

          {/* Right Images Column */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg aspect-[4/5] sm:aspect-square lg:aspect-[4/5]">
              {/* Outer frame */}
              <div className="absolute inset-0 border border-gold-muted/20 m-6 pointer-events-none" />
              
              {/* Main Overlapping Image (Spa Atelier) */}
              <motion.div
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2 }}
                className="absolute top-0 right-0 w-4/5 h-4/5 shadow-2xl overflow-hidden border border-blush/30"
                id="hero-image-main-wrapper"
              >
                <img
                  src={heroSkincare}
                  alt="Glow Paris Lab salon de soin intérieur de prestige"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Offset Image (Massage/Treatment) */}
              <motion.div
                initial={{ opacity: 0, x: -30, y: 30 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 1.2, delay: 0.3 }}
                className="absolute bottom-0 left-0 w-3/5 h-3/5 shadow-xl overflow-hidden border-4 border-cream"
                id="hero-image-sub-wrapper"
              >
                <img
                  src={skincareTreatment}
                  alt="Soin de cabine chez Glow Paris Lab"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Little Floating Badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="absolute -top-4 left-1/4 bg-cream/95 backdrop-blur-md shadow-md py-3 px-5 border border-blush font-serif text-sm italic text-taupe flex items-center space-x-2"
                id="hero-floating-seal"
              >
                <span>Conçu à Paris, 75002</span>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
