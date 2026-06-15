import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data';
import { Testimonial } from '../types';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-12 sm:py-20 lg:py-24 bg-blush/20 relative overflow-hidden">
      {/* Decorative blurred backdrop blob */}
      <div className="absolute top-[30%] left-[80%] w-[30%] h-[30%] rounded-full bg-cream blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
         
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-16 space-y-4">
          <span className="text-[10px] tracking-widest uppercase font-sans text-taupe font-semibold block">
            Avis de nos Initiés
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-charcoal font-light">
            Une Expérience Plébiscitée
          </h2>
          <p className="font-sans text-xs sm:text-sm text-taupe leading-relaxed">
            Découvrez les témoignages de nos clients qui ont confié leur peau à notre technologie de diagnostic biométrique et à nos rituels d’exception.
          </p>
        </div>

        {/* Testimonials Masonry / Grid */}
        <div id="testimonials-grid" className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((review: Testimonial, index: number) => (
            <motion.div
              key={review.name}
              id={`testimonial-card-${index}`}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white border border-blush p-8 sm:p-10 flex flex-col justify-between shadow-sm relative hover:shadow-md transition-shadow duration-300"
            >
              {/* Luxury quote absolute indicator and Gold Stars */}
              <div className="flex justify-between items-start mb-6">
                <div className="flex space-x-1" id={`rating-stars-${index}`}>
                  {[...Array(review.rating)].map((_, sIdx) => (
                    <Star key={sIdx} className="h-4 w-4 fill-gold-muted text-gold-muted" />
                  ))}
                </div>
                <Quote className="h-8 w-8 text-blush stroke-[1.2]" />
              </div>

              {/* Quote Content */}
              <blockquote className="font-serif text-lg italic text-charcoal leading-relaxed mb-6">
                « {review.quote} »
              </blockquote>

              {/* Client Info footer card */}
              <div className="flex items-center justify-between pt-5 border-t border-blush/40 text-xs text-taupe font-sans mt-auto">
                <div className="space-y-0.5" id={`testimonial-meta-${index}`}>
                  <span className="font-serif text-sm font-medium text-charcoal block">
                    {review.name}
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-gold-muted">
                    {review.treatmentName}
                  </span>
                </div>
                
                <span className="text-[10px] font-light italic text-right pl-2 shrink-0">
                  {review.date}
                </span>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Highlight Banner / Seal of confidence */}
        <div
          id="testimonials-excellence-banner"
          className="border-t border-blush/60 mt-10 sm:mt-16 pt-8 sm:pt-12 flex flex-col sm:flex-row items-center justify-around gap-4 sm:gap-6 text-center text-taupe text-[10px] sm:text-xs tracking-wide sm:tracking-widest uppercase font-sans"
        >
          <div className="flex items-center space-x-2">
            <Star className="h-4 w-4 fill-gold-muted text-gold-muted" />
            <span className="font-semibold">Note Google Maps 4.9 / 5</span>
          </div>
          <div className="hidden sm:block">•</div>
          <div>Formulations Testées sous Contrôle Dermatologique</div>
          <div className="hidden sm:block">•</div>
          <div>Plus de 3 000 diagnostics cutanés réalisés</div>
        </div>

      </div>
    </section>
  );
}
