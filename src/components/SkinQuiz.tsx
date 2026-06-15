import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, RefreshCw, CheckCircle2, ShoppingBag } from 'lucide-react';
import { QUIZ_QUESTIONS, TREATMENTS } from '../data';
import { Treatment } from '../types';

interface SkinQuizProps {
  onBookTreatment: (treatmentId: string) => void;
  onExploreActive: () => void;
}

export default function SkinQuiz({ onBookTreatment, onExploreActive }: SkinQuizProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isDiagnosticRunning, setIsDiagnosticRunning] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [recommendedTreatment, setRecommendedTreatment] = useState<Treatment | null>(null);

  const handleOptionSelect = (optionRecommendations: string[]) => {
    // Record current answer selections
    const newAnswers = [...answers, ...optionRecommendations];
    setAnswers(newAnswers);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      runSkinDiagnostics(newAnswers);
    }
  };

  const runSkinDiagnostics = (allRecommendations: string[]) => {
    setIsDiagnosticRunning(true);

    // Dynamic Scoring: Calculate treatment with highest recommendation frequency
    setTimeout(() => {
      const frequencyMap: Record<string, number> = {};
      let maxCount = 0;
      let topTreatmentId = '';

      allRecommendations.forEach((tid) => {
        frequencyMap[tid] = (frequencyMap[tid] || 0) + 1;
        if (frequencyMap[tid] > maxCount) {
          maxCount = frequencyMap[tid];
          topTreatmentId = tid;
        }
      });

      // Default to "glow-facial" if no clear winner was recorded
      const chosenId = topTreatmentId || 'glow-facial';
      const actualTreatment = TREATMENTS.find((t) => t.id === chosenId) || TREATMENTS[0];

      setRecommendedTreatment(actualTreatment);
      setIsDiagnosticRunning(false);
      setShowResult(true);
    }, 1500); // Elegant luxury feel delay for "processing skin data"
  };

  const restartQuiz = () => {
    setCurrentStep(0);
    setAnswers([]);
    setShowResult(false);
    setRecommendedTreatment(null);
  };

  const progressPercentage = ((currentStep) / QUIZ_QUESTIONS.length) * 100;

  return (
    <section id="skin-quiz" className="py-12 sm:py-20 lg:py-24 bg-blush/30 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-12 space-y-3">
          <span className="text-[10px] tracking-widest uppercase font-sans text-taupe font-semibold block">
            Analyses Digitales
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal font-light">
            Le Diagnostic Cutané Intuitif
          </h2>
          <p className="font-sans text-xs sm:text-sm text-taupe leading-relaxed">
            Répondez à nos quatre questions cliniques pour révéler votre profil épidermique biologique et obtenir votre recommandation de soin idéale.
          </p>
        </div>
 
        {/* Card Frame */}
        <div
          id="skin-quiz-card-frame"
          className="bg-white border border-blush shadow-xl p-4 xs:p-6 sm:p-12 md:p-16 relative min-h-auto sm:min-h-[420px] flex flex-col justify-between"
        >
          <AnimatePresence mode="wait">
            
            {/* 1. Loader while Calculating */}
            {isDiagnosticRunning && (
              <motion.div
                key="loading-diagnostics"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-12 space-y-6 text-center my-auto"
                id="diagnostic-loading-screen"
              >
                <div className="relative">
                  <div className="h-16 w-16 rounded-full border-2 border-blush/80 animate-ping absolute inset-0" />
                  <div className="h-16 w-16 rounded-full border-t-2 border-r-2 border-gold-muted animate-spin relative flex items-center justify-center">
                    <Sparkles className="h-6 w-6 text-gold-muted" />
                  </div>
                </div>
                <div className="space-y-2">
                  <span className="font-serif text-xl text-charcoal italic">Analyse de votre profil cutané...</span>
                  <p className="font-sans text-xs tracking-widest text-taupe uppercase">
                    Calcul de l’hydratation, sensibilité & solutions thérapeutiques
                  </p>
                </div>
              </motion.div>
            )}

            {/* 2. Questions Step */}
            {!isDiagnosticRunning && !showResult && (
              <motion.div
                key={`diagnostic-step-${currentStep}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
                id="diagnostic-quiz-step"
              >
                {/* Progress Indicators */}
                <div className="flex items-center justify-between text-[10px] tracking-widest font-sans uppercase text-taupe">
                  <span>Diagnostic Cutané</span>
                  <span>Étape {currentStep + 1} de {QUIZ_QUESTIONS.length}</span>
                </div>
                <div className="w-full bg-blush h-[2px]">
                  <div
                    className="bg-gold-muted h-[2px] transition-all duration-500 ease-out"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>

                {/* Question */}
                <div className="space-y-4">
                  <h3 className="font-serif text-2xl sm:text-3xl text-charcoal font-light leading-snug">
                    {QUIZ_QUESTIONS[currentStep].question}
                  </h3>
                </div>

                 {/* Options List */}
                <div className="grid grid-cols-1 gap-3 sm:gap-4 pt-2">
                  {QUIZ_QUESTIONS[currentStep].options.map((option, index) => (
                    <button
                      key={index}
                      id={`quiz-option-${currentStep}-${index}`}
                      onClick={() => handleOptionSelect(option.recommendations)}
                      className="w-full text-left p-3.5 xs:p-4.5 sm:p-5 border border-blush/60 hover:border-gold-muted/50 bg-cream/30 hover:bg-cream/70 rounded-none transition-all duration-300 font-sans text-xs sm:text-sm text-charcoal hover:translate-x-1 flex justify-between items-center group cursor-pointer"
                    >
                      <span className="font-light pr-3 sm:pr-4">{option.label}</span>
                      <ArrowRight className="h-4 w-4 text-gold-muted opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300 flex-shrink-0" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 3. Results Step */}
            {!isDiagnosticRunning && showResult && recommendedTreatment && (
              <motion.div
                key="diagnostic-results"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
                id="digital-quiz-results-screen"
              >
                <div className="flex flex-col items-center text-center pb-4 border-b border-blush">
                  <div className="h-12 w-12 bg-blush flex items-center justify-center rounded-full mb-4">
                    <Sparkles className="h-5 w-5 text-gold-muted" />
                  </div>
                  <span className="text-[10px] tracking-widest font-sans uppercase text-taupe font-semibold">
                    Analyse Terminée avec Succès
                  </span>
                  <h3 className="font-serif text-3xl text-charcoal font-light mt-1">
                    Votre Recommandation de Soin Sur-Mesure
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center bg-cream/30 p-4 sm:p-6 border border-blush/50">
                  {/* Result Detail columns */}
                  <div className="md:col-span-7 space-y-4">
                    <div>
                      <span className="text-[10px] tracking-widest font-sans uppercase text-gold-muted font-bold">
                        SOIN RECOMMANDÉ
                      </span>
                      <h4 className="font-serif text-2xl sm:text-3xl text-charcoal font-light">
                        {recommendedTreatment.name}
                      </h4>
                    </div>
                    <p className="font-sans text-sm text-taupe leading-relaxed">
                      {recommendedTreatment.description}
                    </p>
                    <div className="flex flex-wrap gap-y-2 gap-x-4 text-xs text-charcoal font-light pt-2">
                      <div className="flex items-center space-x-1.5">
                        <span className="font-bold text-gold-muted font-sans">Durée :</span>
                        <span>{recommendedTreatment.duration} Min</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <span className="font-bold text-gold-muted font-sans">Tarif Cabine :</span>
                        <span>{recommendedTreatment.price} €</span>
                      </div>
                    </div>
                  </div>

                  {/* Recommendation Box Benefits */}
                  <div className="md:col-span-5 space-y-3 p-4 bg-white border border-blush">
                    <span className="text-[10px] tracking-widest font-sans uppercase text-taupe font-bold block">
                      Actions Ciblées :
                    </span>
                    {recommendedTreatment.benefits.map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-start text-xs text-charcoal/80 space-x-2">
                        <CheckCircle2 className="h-4 w-4 text-gold-muted/60 mt-0.5 flex-shrink-0" />
                        <span className="font-sans font-light leading-tight">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions Footer */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-blush/30">
                  <button
                    id="quiz-result-btn-restart"
                    onClick={restartQuiz}
                    className="text-xs uppercase tracking-widest text-taupe hover:text-charcoal font-sans flex items-center space-x-2 border-b border-transparent hover:border-taupe pb-1 font-semibold transition-all cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Recommencer le Diagnostic</span>
                  </button>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                    <button
                      id="quiz-result-btn-explore"
                      onClick={onExploreActive}
                      className="text-center font-sans text-xs tracking-widest uppercase border border-charcoal/20 py-4.5 px-6 text-charcoal hover:bg-blush transition-all duration-300 cursor-pointer"
                    >
                      Découvrir la Carte
                    </button>
                    
                    <button
                      id="quiz-result-btn-book"
                      onClick={() => onBookTreatment(recommendedTreatment.id)}
                      className="bg-charcoal text-cream font-sans text-xs tracking-widest uppercase py-4.5 px-8 hover:bg-cream hover:text-charcoal border border-charcoal transition-all duration-300 text-center flex items-center justify-center space-x-2 shadow-md cursor-pointer font-medium"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      <span>Réserver ce soin de suite</span>
                    </button>
                  </div>
                </div>

              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
