import { motion } from 'motion/react';
import { Clock, Euro, CheckCircle2 } from 'lucide-react';
import { TREATMENTS } from '../data';
import { Treatment } from '../types';

interface TreatmentMenuProps {
  onBookTreatment: (treatmentId: string) => void;
}

export default function TreatmentMenu({ onBookTreatment }: TreatmentMenuProps) {
  return (
    <section id="treatments" className="py-12 sm:py-20 lg:py-24 bg-cream relative">
      {/* Visual separators / brand flair */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-16 bg-gradient-to-b from-transparent to-blush/80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16 space-y-4">
          <span className="text-[10px] tracking-widest uppercase font-sans text-taupe font-medium block">
            Atelier des Rituels Cutanés
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-charcoal font-light">
            Carte des Soins d'Exception
          </h2>
          <p className="font-sans text-sm text-taupe leading-relaxed">
            Chaque soin de cabine est personnalisé en temps réel, fusionnant des formules botaniques pures avec le traditionnel drainage lymphatique français. Choisissez votre soin ou laissez notre diagnostic décider.
          </p>
        </div>

        {/* Treatment Cards Grid */}
        <div id="treatments-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TREATMENTS.map((treatment: Treatment, index: number) => (
            <motion.div
              key={treatment.id}
              id={`treatment-card-${treatment.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white border border-blush hover:border-gold-muted/30 p-5 xs:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-lg group shadow-sm relative overflow-hidden"
            >
              {/* Subtle top ambient gold shimmer on hover */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gold-muted/40 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />

              <div>
                {/* Title & Price */}
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-serif text-2xl text-charcoal font-light group-hover:text-gold-muted transition-colors duration-300 pr-2">
                    {treatment.name}
                  </h3>
                  <div className="flex items-center text-charcoal/90 font-serif text-xl font-medium whitespace-nowrap">
                    <Euro className="h-4 w-4 mr-0.5 text-gold-muted" />
                    <span>{treatment.price}</span>
                  </div>
                </div>

                {/* Duration */}
                <div className="flex items-center text-taupe text-[11px] uppercase tracking-widest font-sans mb-5 space-x-1.5">
                  <Clock className="h-3.5 w-3.5 text-gold-muted/60" />
                  <span>{treatment.duration} Minutes</span>
                </div>

                {/* Description */}
                <p className="font-sans text-sm text-charcoal/70 mb-6 leading-relaxed">
                  {treatment.description}
                </p>

                {/* Key Benefits */}
                <div className="space-y-2 mb-6" id={`benefits-${treatment.id}`}>
                  <span className="text-[10px] font-sans tracking-widest text-taupe uppercase font-semibold block">
                    Bénéfices Clés :
                  </span>
                  {treatment.benefits.map((benefit, bIndex) => (
                    <div key={bIndex} className="flex items-center text-xs text-charcoal/80 space-x-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-gold-muted/70 flex-shrink-0" />
                      <span className="font-sans font-light">{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* Skin Alignment Note */}
                <div className="pt-4 border-t border-blush/30 mb-8" id={`ideal-for-${treatment.id}`}>
                  <span className="text-[10px] font-sans uppercase tracking-widest text-taupe font-semibold block mb-1">
                    Idéal Pour :
                  </span>
                  <p className="font-sans text-xs italic text-taupe leading-relaxed font-light">
                    {treatment.idealFor}
                  </p>
                </div>
              </div>

              {/* Book Button */}
              <button
                id={`book-btn-${treatment.id}`}
                onClick={() => onBookTreatment(treatment.id)}
                className="w-full bg-cream text-charcoal font-sans text-xs tracking-widest uppercase py-3 px-4 group-hover:bg-charcoal group-hover:text-cream border border-charcoal/20 group-hover:border-charcoal transition-all duration-300 text-center cursor-pointer font-medium"
              >
                Réserver ce soin
              </button>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
