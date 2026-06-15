import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, Instagram } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="py-12 sm:py-20 lg:py-24 bg-cream border-t border-b border-blush/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-baseline justify-between mb-8 sm:mb-16 gap-4 sm:gap-6">
          <div className="space-y-3 max-w-xl text-left">
            <span className="text-[10px] tracking-widest uppercase font-sans text-taupe font-semibold block">
              Atmosphère de l’Atelier
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-charcoal font-light leading-tight">
              Dans les Coulisses de l’Atelier
            </h2>
            <p className="font-sans text-sm text-taupe leading-relaxed">
              Entrez dans notre laboratoire de beauté. Du marbre de Carrare de nos cabines privées aux flacons apothicaires en verre ambré, explorez l'écrin où naissent vos rituels de soin.
            </p>
          </div>

          <a
            href="https://instagram.com/glowparislab"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-xs uppercase tracking-widest text-taupe hover:text-charcoal border-b border-taupe/30 hover:border-charcoal pb-1 transition-colors leading-none"
            id="gallery-insta-link"
          >
            <Instagram className="h-4 w-4" />
            <span>Suivre @GlowParisLab</span>
          </a>
        </div>

        {/* Gallery Interactive Grid */}
        <div id="gallery-interactive-grid" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {GALLERY_ITEMS.map((item: GalleryItem, idx: number) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group cursor-pointer aspect-square bg-blush relative overflow-hidden shadow-sm"
              onClick={() => setActiveItem(item)}
              id={`gallery-card-${item.id}`}
            >
              {/* Image object */}
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover transform scale-102 group-hover:scale-110 group-hover:filter blur-[1px] group-hover:blur-0 transition-all duration-700 ease-out"
                referrerPolicy="no-referrer"
              />

              {/* Sophisticated Hover overlay */}
              <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-between p-6" id="gallery-hover-overlay">
                
                {/* Maximize icon */}
                <div className="self-end bg-white/95 p-2 border border-cream hover:bg-white scale-90 group-hover:scale-100 transition-transform duration-500">
                  <Maximize2 className="h-3.5 w-3.5 text-charcoal" />
                </div>

                {/* Text attributes */}
                <div className="space-y-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-[9px] uppercase tracking-widest text-cream z-10 block font-semibold">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-lg text-cream leading-tight">
                    {item.title}
                  </h4>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Lighthouse Modal Zoom */}
        <AnimatePresence>
          {activeItem && (
            <div id="gallery-zoomed-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Overlay Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-charcoal/80 backdrop-blur-md"
                onClick={() => setActiveItem(null)}
              />

              {/* Card Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', damping: 25, stiffness: 210 }}
                className="relative bg-white max-w-3xl w-full flex flex-col border border-blush overflow-hidden shadow-2xl z-10"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button top-right */}
                <button
                  id="gallery-zoom-close"
                  onClick={() => setActiveItem(null)}
                  className="absolute top-4 right-4 bg-charcoal/80 text-cream hover:bg-charcoal p-2 border border-charcoal rounded-full hover:rotate-90 transition-transform duration-300 z-20 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Aspect Layout Column */}
                <div className="grid grid-cols-1 md:grid-cols-12">
                  
                  {/* Left Imagery Column */}
                  <div className="md:col-span-8 bg-cream aspect-4/3 md:aspect-square">
                    <img
                      src={activeItem.imageUrl}
                      alt={activeItem.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Right Copywriting Column */}
                  <div className="md:col-span-4 p-8 flex flex-col justify-center bg-cream relative">
                    <div className="space-y-4">
                      <div>
                        <span className="text-[9px] font-sans tracking-widest uppercase text-gold-muted font-bold block mb-1">
                          {activeItem.category}
                        </span>
                        <h3 className="font-serif text-2xl text-charcoal font-light leading-snug">
                          {activeItem.title}
                        </h3>
                      </div>
                      <div className="w-8 h-[1px] bg-gold-muted/50" />
                      <p className="font-sans text-xs text-taupe leading-relaxed font-light">
                        Ce plan illustre l'excellence de nos installations : esthétique minimaliste, normes d'hygiène apothicaire absolue et cabines privées nimbées d'une lumière douce.
                      </p>
                    </div>

                    <p className="font-sans text-[10px] uppercase text-taupe tracking-wider border-t border-blush pt-6 mt-8 font-semibold">
                      L'ATELIER GLOW PARIS
                    </p>
                  </div>

                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
