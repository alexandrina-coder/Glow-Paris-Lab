import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';

export default function BrandWhatsAppBubble() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [hasPrompted, setHasPrompted] = useState(false);

  // Phone number of the institute (French format placeholder)
  const WHATSAPP_PHONE = '33612345678'; 
  const DEFAULT_MESSAGE = "Bonjour, je me prépare à réserver un soin et j'aurais besoin d'un conseil personnalisé...";

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    const textToSend = message.trim() || DEFAULT_MESSAGE;
    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(textToSend)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setMessage('');
    setIsOpen(false);
  };

  // Toggle state
  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (!hasPrompted) {
      setHasPrompted(true);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="brand-whatsapp-widget">
      {/* Interactive Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: 'spring', damping: 20, stiffness: 260 }}
            className="absolute bottom-16 right-0 w-[330px] sm:w-[360px] bg-white border border-blush/80 shadow-2xl overflow-hidden rounded-none flex flex-col"
            id="whatsapp-chat-window"
          >
            {/* Header section in elegant French spa branding */}
            <div className="bg-charcoal text-cream p-4 border-b border-gold-muted/30 flex items-center justify-between" id="whatsapp-header">
              <div className="flex items-center space-x-3">
                {/* Brand monogram avatar */}
                <div className="h-10 w-10 bg-cream/10 border border-gold-muted/40 flex items-center justify-center font-serif text-gold-muted text-sm tracking-wider">
                  GP
                </div>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <span className="font-serif text-sm tracking-wider font-light text-cream">Conciergerie Privée</span>
                    <Sparkles className="h-3 w-3 text-gold-muted" />
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[10px] text-zinc-400 font-light tracking-wide uppercase">En ligne à l'Atelier</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => setIsOpen(false)}
                className="text-zinc-400 hover:text-cream transition-colors duration-200 cursor-pointer p-1"
                id="close-whatsapp-window"
                aria-label="Fermer la discussion"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Dialog / Message flow area - styled and colored based on brand palette */}
            <div className="p-4 bg-cream/40 min-h-[220px] max-h-[300px] overflow-y-auto space-y-3 flex flex-col justify-end" id="whatsapp-message-box">
              {/* Automated initial introduction block */}
              <div className="bg-white border border-blush/60 p-3 shadow-sm text-left max-w-[85%] self-start" id="msg-intro-bot">
                <span className="font-serif text-[10px] text-gold-muted uppercase tracking-wider block mb-1">
                  Glow Paris Lab
                </span>
                <p className="text-xs sm:text-sm text-charcoal leading-relaxed font-light">
                  Chère Invitée, cher Invité, bienvenue. Notre équipe de facialistes d'État est à votre entière disposition. 
                </p>
              </div>

              {/* Second subtle question instruction call */}
              <div className="bg-white border border-blush/60 p-3 shadow-sm text-left max-w-[85%] self-start" id="msg-instruction">
                <p className="text-xs sm:text-sm text-charcoal leading-relaxed font-light">
                  Entrez votre souhait ci-dessous : nous serons ravis de vous conseiller en direct sur WhatsApp.
                </p>
                <span className="text-[9px] text-taupe block text-right mt-1 font-mono">
                  Instantané
                </span>
              </div>
            </div>

            {/* Form actions for typing messages */}
            <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-blush flex items-center gap-2" id="whatsapp-input-form">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Votre question (ex: soin idéal, horaires...)"
                className="flex-grow bg-cream border border-blush px-3 py-2 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-gold-muted/60 placeholder:text-taupe/50"
                id="whatsapp-text-input"
              />
              <button
                type="submit"
                className="bg-charcoal hover:bg-gold-muted text-cream hover:text-charcoal p-2.5 transition-all duration-300 flex items-center justify-center cursor-pointer flex-shrink-0"
                id="submit-whatsapp-message"
                aria-label="Envoyer sur WhatsApp"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button (The Sparkle/WhatsApp Bubble) */}
      <div className="relative">
        {/* Subtle decorative pulsing halo ring to attract visitor gaze if unopened */}
        {!hasPrompted && (
          <span className="absolute -inset-1.5 rounded-full bg-gold-muted/20 animate-ping pointer-events-none" />
        )}
        
        <button
          onClick={handleToggle}
          className={`h-14 w-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 outline-none select-none relative cursor-pointer ${
            isOpen 
              ? 'bg-gold-muted text-charcoal rotate-90 scale-90' 
              : 'bg-charcoal hover:bg-gold-muted text-cream hover:text-charcoal hover:scale-105'
          }`}
          id="whatsapp-toggle-bubble"
          aria-label="Ouvrir la discussion de la conciergerie"
        >
          {isOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <div className="relative">
              <MessageCircle className="h-6 w-6" />
              {/* Breathing Online Dot indicator */}
              <span className="absolute -top-1 -right-1 h-3 w-3 bg-emerald-500 border-2 border-charcoal rounded-full" />
            </div>
          )}
        </button>
      </div>
    </div>
  );
}
