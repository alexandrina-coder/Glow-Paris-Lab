import { motion } from 'motion/react';
import { Award, Zap, ShieldCheck } from 'lucide-react';
import spaAtmosphere from '../assets/images/spa_atmosphere_1780901827232.png';


export default function About() {
  return (
    <section id="about" className="py-12 sm:py-20 lg:py-24 bg-cream relative overflow-hidden">
      {/* Decorative fine-line border accents */}
      <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blush to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column - Custom Atmospheric overlapping imagery */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full max-w-md mx-auto aspect-[3/4] bg-blush">
              {/* Outer delicate frame */}
              <div className="absolute inset-[15px] border border-gold-muted/40 pointer-events-none" />
              
              <img
                src={spaAtmosphere}
                alt="Cabinet de soin parisien de prestige"
                className="w-full h-full object-cover shadow-2xl relative z-10 filter grayscale-[10%] hover:grayscale-0 transition-all duration-700 hover:scale-[1.02]"
                referrerPolicy="no-referrer"
              />
              
            </div>
          </div>

          {/* Right Column - Deep Editorial Text Copy (French) */}
          <div className="lg:col-span-7 space-y-8" id="about-philosophy-text">
            <div className="space-y-4">
              <span className="text-[10px] tracking-widest uppercase font-sans text-taupe font-semibold block">
                La Science de l’Éclat Cutané
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-charcoal leading-[1.12] font-light">
                L’alliance de la haute botanique scientifique et des <span className="italic font-normal text-gold-muted">rituels précieux de Paris</span>
              </h2>
            </div>

            <p className="font-sans text-sm sm:text-base text-taupe leading-relaxed font-light">
              Fondé au cœur du 2e arrondissement de Paris, Glow Paris Lab repose sur une intime conviction : le comportement biologique de votre peau évolue chaque jour. Les soins standardisés ne suffisent plus. Nous abordons la thérapie faciale au niveau cellulaire, en concevant des protocoles sur-mesure calibrés directement par imagerie numérique.
            </p>

            <p className="font-sans text-sm text-taupe leading-relaxed font-light">
              En mariant la photomodulation LED de grade clinique, l’infusion de vapeur oxygénée et le traditionnel modelage musculaire lymphatique français, nos facialistes d'État stimulent en profondeur le tonus dermique et réveillent la lumière naturelle des cellules.
            </p>

            {/* Core Pillars Icon Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-blush/60" id="philosophy-core-pillars">
              
              <div className="space-y-3" id="pillar-expert">
                <div className="h-10 w-10 bg-blush rounded-none flex items-center justify-center border border-blush text-gold-muted">
                  <Award className="h-5 w-5" />
                </div>
                <h4 className="font-serif text-lg text-charcoal font-medium">Savoir-Faire d'État</h4>
                <p className="font-sans text-xs text-taupe leading-relaxed font-light">
                  Nos facialistes expertes sont formées continuellement aux technologies d'analyse biométrique et aux thérapies de modelage manuel.
                </p>
              </div>

              <div className="space-y-3" id="pillar-active">
                <div className="h-10 w-10 bg-blush rounded-none flex items-center justify-center border border-blush text-gold-muted">
                  <Zap className="h-5 w-5" />
                </div>
                <h4 className="font-serif text-lg text-charcoal font-medium">Formules Élite</h4>
                <p className="font-sans text-xs text-taupe leading-relaxed font-light">
                  Aucun solvant toxique ou huile de remplissage. Nous utilisons exclusivement des complexes éco-certifiés, du bio-rétinol et des essences végétales rares.
                </p>
              </div>

              <div className="space-y-3" id="pillar-personalized">
                <div className="h-10 w-10 bg-blush rounded-none flex items-center justify-center border border-blush text-gold-muted">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h4 className="font-serif text-lg text-charcoal font-medium">100% Sur-Mesure</h4>
                <p className="font-sans text-xs text-taupe leading-relaxed font-light">
                  Chaque concentration d'actifs moléculaires, intensité de massage et longueur d'onde LED est personnalisée en direct dans nos cabines.
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
