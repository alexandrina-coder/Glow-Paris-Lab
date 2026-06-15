import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Sparkles, BookOpen, Clock, Heart } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  id: string;
  title: string;
  icon: ReactNode;
  items: FAQItem[];
}

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState<string>('prep');
  const [openIndexes, setOpenIndexes] = useState<Record<string, number[]>>({
    prep: [0], // Default expand first item of active category
    policies: [],
    aftercare: [],
  });

  const categories: FAQCategory[] = [
    {
      id: 'prep',
      title: 'Préparation aux Soins',
      icon: <BookOpen className="h-4 w-4" />,
      items: [
        {
          question: 'Comment dois-je préparer ma peau avant mon soin chez Glow Paris Lab ?',
          answer: 'Nous conseillons de venir sans maquillage si possible, bien que notre équipe de facialistes effectue un double nettoyage de prestige au début de chaque rituel. Veuillez suspendre l’application d’acides exfoliants puissants (AHA, BHA, acide glycolique) et de rétinol 48 heures avant votre séance.',
        },
        {
          question: 'Puis-je recevoir un soin si j’ai effectué des injections récemment ?',
          answer: 'Absolument, mais nous préconisons de respecter un délai de sécurité. Suite à des injections de toxine botulique (Botox) ou d’acide hyaluronique, nous recommandons de patienter 14 jours minimum afin de permettre aux produits de se stabiliser parfaitement.',
        },
        {
          question: 'Le diagnostic par imagerie clinique est-il systématique ?',
          answer: 'Oui. Chaque premier soin débute obligatoirement par notre analyse de dermo-visio-imagerie numérique haute définition. Cela permet à votre facialiste d’identifier les déficits d’hydratation profonds, l’activité sébacée et la profondeur des ridules pour calibrer vos formules sur-mesure.',
        }
      ]
    },
    {
      id: 'policies',
      title: 'Politiques de notre Studio',
      icon: <Clock className="h-4 w-4" />,
      items: [
        {
          question: 'Quelle est votre politique d’annulation ou de report de rendez-vous ?',
          answer: 'Pour respecter les plannings de nos facialistes d’État, toute annulation ou report doit être formulé au moins 24 heures à l’avance. Passé ce délai, ou en cas de non-présentation, la totalité de la prestation sera facturée ou décomptée de votre forfait.',
        },
        {
          question: 'Que se passe-t-il en cas de retard à mon soin ?',
          answer: 'Afin de ne pas pénaliser les hôtes suivants, votre praticienne commencera votre rituel à l’heure prévue. En cas de retard supérieur à 10 minutes, la durée effective du soin de cabine pourra être écourtée d’autant, sans ajustement tarifaire tarifé.',
        },
        {
          question: 'Proposez-vous des cartes cadeaux ou des abonnements rituels ?',
          answer: 'Oui. Le studio propose d’élégants écrins cadeaux physiques remis sur place ou des invitations digitales instantanées par e-mail. Pour un suivi optimal, nos « Cures Éclat » de 3, 6 ou 12 séances ouvrent l’accès à un compte fidélité privilégié et un pricing préférentiel.',
        }
      ]
    },
    {
      id: 'aftercare',
      title: 'Après-Soin & Recommandations',
      icon: <Heart className="h-4 w-4" />,
      items: [
        {
          question: 'Quelles sont les précautions à prendre immédiatement après la séance ?',
          answer: 'Votre barrière cutanée est hautement réceptive et stimulée. Évitez les saunas, hammams, douches brûlantes ou entraînements sportifs intenses pendant les 24 heures suivant la séance. Appliquez scrupuleusement une haute protection solaire SPF 50+ à large spectre.',
        },
        {
          question: 'Est-il normal d’observer de légères rougeurs cutanées ?',
          answer: 'Tout à fait. La chaleur diffuse de la photomodulation LED de grade clinique combinée au massage profond de nos facialistes réactive intensément la microcirculation sanguine et lymphatique. Ces rougeurs discrètes s’estompent naturellement en 2 à 4 heures, cédant leur place au « Glow Paris ».',
        },
        {
          question: 'Comment prolonger les résultats cellulaires à la maison ?',
          answer: 'La constance est la clé. Votre facialiste vous proposera une ordonnance de soins botaniques actifs personnalisée. Privilégiez de puissants agents hydratants à base d’acide hyaluronique multi-poids moléculaire et d’antioxydants pour sceller l’éclat de vos cellules de retour chez vous.',
        }
      ]
    }
  ];

  const toggleAccordion = (categoryId: string, index: number) => {
    setOpenIndexes((prev) => {
      const current = prev[categoryId] || [];
      const updated = current.includes(index)
        ? current.filter((i) => i !== index)
        : [...current, index];
      return { ...prev, [categoryId]: updated };
    });
  };

  return (
    <section id="faq" className="py-12 sm:py-20 lg:py-24 bg-cream/70 border-t border-blush relative">
      {/* Decorative Brand Flair Lines */}
      <div className="absolute top-0 right-[15%] w-[1px] h-20 bg-gradient-to-b from-blush to-transparent" />
      <div className="absolute top-[30%] left-[-40px] w-60 h-60 rounded-full bg-blush blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-16 space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <Sparkles className="h-4 w-4 text-gold-muted/80" />
            <span className="text-[10px] tracking-widest uppercase font-sans text-taupe font-semibold">
              Renseignements & Doctrines
            </span>
            <Sparkles className="h-4 w-4 text-gold-muted/80" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal font-light leading-tight">
            Foire Aux Questions <span className="italic font-normal text-gold-muted">Rituelles</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-taupe leading-relaxed font-light">
            Préparer votre venue, appréhender nos codes de réservation et adopter la meilleure hygiène après-soin pour magnifier votre épiderme.
          </p>
        </div>

        {/* Categories Tab Selectors & Main Accordions Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-8">
          
          {/* Left Column: Vertical Category Nav - Styling mimicking fine spa directory */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col lg:space-y-3 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 gap-2 lg:gap-0 border-b lg:border-b-0 lg:border-r border-blush/80 pre-scroll-tabs scrollbar-none">
            {categories.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center text-left py-3 px-4 rounded-none transition-all duration-300 font-sans text-xs uppercase tracking-wider relative flex-shrink-0 cursor-pointer min-w-[140px] lg:min-w-0 ${
                    isActive
                      ? 'bg-charcoal text-cream font-medium shadow-md shadow-charcoal/10 border-l-2 border-gold-muted'
                      : 'bg-white border border-blush/60 text-taupe hover:text-charcoal hover:bg-white/90'
                  }`}
                >
                  <span className="mr-3 text-gold-muted">{category.icon}</span>
                  <span className="whitespace-nowrap">{category.title}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryIndicator"
                      className="absolute right-3 top-1/2 -translate-y-1/2 hidden lg:block"
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-muted block" />
                    </motion.div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Dynamic Accordions matching the selected Category */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {categories.map((category) => {
                if (category.id !== activeCategory) return null;

                return (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-blush pb-3 mb-4">
                      <h3 className="font-serif text-lg text-charcoal tracking-wide">
                        {category.title}
                      </h3>
                      <span className="text-[10px] font-mono text-gold-muted">
                        {category.items.length} Questions
                      </span>
                    </div>

                    <div className="space-y-3">
                      {category.items.map((item, idx) => {
                        const isOpen = openIndexes[category.id]?.includes(idx);
                        return (
                          <div
                            key={idx}
                            className="bg-white border border-blush/80 p-4 sm:p-5 transition-all duration-300 hover:border-gold-muted/40"
                          >
                            <button
                              onClick={() => toggleAccordion(category.id, idx)}
                              className="w-full text-left flex items-start justify-between gap-4 cursor-pointer group"
                            >
                              <span className="font-serif text-sm sm:text-base text-charcoal font-medium leading-snug group-hover:text-gold-muted transition-colors duration-300">
                                {item.question}
                              </span>
                              <div className="flex-shrink-0 mt-0.5">
                                <motion.div
                                  animate={{ rotate: isOpen ? 180 : 0 }}
                                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                                  className="h-6 w-6 rounded-full bg-cream border border-blush flex items-center justify-center text-gold-muted"
                                >
                                  <ChevronDown className="h-3 w-3" />
                                </motion.div>
                              </div>
                            </button>

                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                                  className="overflow-hidden"
                                >
                                  <div className="mt-3 pt-3 border-t border-blush/40 font-sans text-xs sm:text-sm text-taupe leading-relaxed font-light">
                                    {item.answer}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
