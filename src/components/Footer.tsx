import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Clock, Instagram, Sparkles, Send, Check } from 'lucide-react';
import { CONTACT_INFO } from '../data';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    // Simulate luxury newsletter subscription
    setIsSubscribed(true);
    setEmail('');
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-charcoal text-cream pt-12 sm:pt-20 pb-8 relative overflow-hidden">
      {/* Absolute stylistic visual highlights */}
      <div className="absolute top-0 left-1/4 w-[1px] h-20 bg-gradient-to-b from-gold-muted/40 to-transparent" />
      <div className="absolute top-[20%] right-[10%] w-60 h-60 rounded-full bg-taupe/15 blur-3xl opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 sm:pb-16 border-b border-white/5">
          
          {/* Column 1 - Brand Summary & Newsletter */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-5 w-5 text-gold-muted/80" />
              <span className="font-serif text-2xl tracking-widest text-white font-medium">
                GLOW PARIS LAB
              </span>
            </div>
            
            <p className="font-sans text-xs sm:text-sm text-cream/70 leading-relaxed font-light max-w-sm">
              Un atelier de soin prestigieux combinant haute botanique d'origine biologique parisienne et techniques de modelage musculaire lymphatique manuel. Inscrivez-vous ci-dessous pour recevoir nos invitations exclusives, actualités diagnostiques et masterclasses.
            </p>

            {/* Interactive Newsletter Subscription */}
            <div className="space-y-3 max-w-sm" id="newsletter-subscription-box">
              <span className="text-[10px] font-sans tracking-widest uppercase text-gold-muted font-bold block">
                Lettre d'Information
              </span>

              {isSubscribed ? (
                <div className="flex items-center space-x-3 bg-white/5 border border-gold-muted/30 p-4 text-xs font-sans text-cream/90" id="newsletter-success">
                  <div className="h-6 w-6 bg-gold-muted text-charcoal rounded-full flex items-center justify-center flex-shrink-0 animate-none">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </div>
                  <div>
                    <span className="font-semibold block text-white">Merci pour votre inscription !</span>
                    <span className="opacity-80 font-light">Bienvenue au cœur de notre rituel parisien.</span>
                  </div>
                </div>
              ) : (
                <form id="newsletter-sub-form" onSubmit={handleSubscribe} className="flex border border-white/10 focus-within:border-gold-muted bg-white/5 hover:bg-white/10 transition-colors">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Saisissez votre e-mail pour nos masterclasses..."
                    className="w-full bg-transparent px-4 py-3.5 text-xs text-white placeholder-cream/40 focus:outline-none"
                  />
                  <button
                    type="submit"
                    id="newsletter-submit-btn"
                    className="bg-cream hover:bg-gold-muted text-charcoal hover:text-white px-5 flex items-center justify-center transition-all duration-300 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Column 2 - Contacts Details */}
          <div className="lg:col-span-4 space-y-6 text-left" id="footer-contact-details">
            <span className="text-[10px] font-sans tracking-widest uppercase text-gold-muted font-bold block">
              L’ADRESSE DE L’ATELIER
            </span>

            <div className="space-y-4 font-sans text-xs sm:text-sm text-cream/80">
              {/* Address */}
              <div className="flex items-start space-x-3" id="address-block">
                <MapPin className="h-5 w-5 text-gold-muted mt-0.5 flex-shrink-0" />
                <div className="space-y-1">
                  <span className="font-serif text-sm font-medium text-white block">Adresse de l’Atelier :</span>
                  <p className="font-light leading-snug">{CONTACT_INFO.address}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center space-x-3" id="phone-block">
                <Phone className="h-5 w-5 text-gold-muted flex-shrink-0" />
                <div className="space-y-0.5">
                  <span className="text-[10px] font-sans uppercase font-semibold text-white/50 block">Ligne Directe Réservations</span>
                  <a href={`tel:${CONTACT_INFO.phone}`} className="font-light hover:text-white transition-colors">
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center space-x-3" id="email-block">
                <Mail className="h-5 w-5 text-gold-muted flex-shrink-0" />
                <div className="space-y-0.5">
                  <span className="text-[10px] font-sans uppercase font-semibold text-white/50 block">Secrétariat Privé</span>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="font-light hover:text-white transition-colors">
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3 - Salon Opening Hours */}
          <div className="lg:col-span-3 space-y-6 text-left" id="footer-hours-block">
            <span className="text-[10px] font-sans tracking-widest uppercase text-gold-muted font-bold block">
              HORAIRES DES SÉANCES
            </span>

            <div className="space-y-3.5 text-xs text-cream/80 font-sans" id="salon-hours-grid">
              {CONTACT_INFO.hours.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-2 border-b border-white/5">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-3.5 w-3.5 text-gold-muted" />
                    <span className="font-light">{item.days}</span>
                  </div>
                  <span className="font-medium text-white">{item.hours}</span>
                </div>
              ))}
            </div>

            {/* Social channels bottom-left */}
            <div className="flex items-center space-x-4 pt-2">
              <span className="text-[10px] uppercase font-sans tracking-widest text-gold-muted/60 font-semibold">Rejoignez-nous :</span>
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-muted text-cream/70 transition-colors p-1"
                id="footer-ig-link"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Credits & Legal Footer row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] font-sans tracking-wider text-cream/40 uppercase gap-4 col-span-1">
          <div id="footer-text-copyright">
            © {currentYear} GLOW PARIS LAB. Tous droits réservés. S.A.S L'Atelier Organique.
          </div>
          
          <div className="flex space-x-6" id="footer-text-legal">
            <span className="hover:text-white transition-colors cursor-pointer text-none">Mentions Légales</span>
            <span className="hover:text-white transition-colors cursor-pointer text-none">Charte de Confidentialité</span>
            <span className="hover:text-white transition-colors cursor-pointer text-none">C.G.V</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
