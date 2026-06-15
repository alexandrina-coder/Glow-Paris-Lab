import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Sparkles, Check, ChevronRight, User, Mail, Phone, FileText } from 'lucide-react';
import { TREATMENTS } from '../data';
import { Booking, Treatment } from '../types';

interface BookingFormProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTreatmentId?: string;
}

const TIME_SLOTS = [
  '09:30', '11:00', '13:00', '14:30', '16:00', '17:30', '19:00'
];

export default function BookingForm({ isOpen, onClose, selectedTreatmentId }: BookingFormProps) {
  const [step, setStep] = useState(1);
  const [treatmentId, setTreatmentId] = useState(selectedTreatmentId || '');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [datesList, setDatesList] = useState<{ dateStr: string; label: string; num: string; day: string }[]>([]);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  // Auto update treatment selection from props when modal is triggered/modified
  useEffect(() => {
    if (selectedTreatmentId) {
      setTreatmentId(selectedTreatmentId);
    }
  }, [selectedTreatmentId]);

  // Generate next 7 days for French calendar selection
  useEffect(() => {
    const list = [];
    const daysArr = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
    const monthsArr = ['Janv', 'Févr', 'Mars', 'Avril', 'Mai', 'Juin', 'Juil', 'Août', 'Sept', 'Oct', 'Nov', 'Déc'];
    
    const start = new Date();
    for (let i = 0; i < 8; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      
      // Store close state for Sundays
      if (d.getDay() === 0) continue;

      const dayName = daysArr[d.getDay()];
      const monthName = monthsArr[d.getMonth()];
      const dateNum = d.getDate().toString();
      const dateStringFormat = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      
      list.push({
        dateStr: dateStringFormat,
        label: `${monthName} ${dateNum}`,
        num: dateNum,
        day: dayName
      });
    }
    setDatesList(list);
    if (list.length > 0) {
      setSelectedDate(list[0].dateStr);
    }
  }, []);

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!treatmentId || !selectedDate || !selectedTime || !clientName || !clientEmail || !clientPhone) {
      alert('Veuillez renseigner toutes vos coordonnées pour planifier votre soin.');
      return;
    }

    const matchedTreatment = TREATMENTS.find((t) => t.id === treatmentId);
    if (!matchedTreatment) return;

    const uniqueId = 'GL-FR' + Math.floor(100000 + Math.random() * 900000);
    const newBooking: Booking = {
      id: uniqueId,
      treatmentId,
      treatmentName: matchedTreatment.name,
      price: matchedTreatment.price,
      date: selectedDate,
      time: selectedTime,
      clientName,
      clientEmail,
      clientPhone,
      notes,
      createdAt: new Date().toISOString()
    };

    const existingRaw = localStorage.getItem('glow_paris_bookings');
    const existingList = existingRaw ? JSON.parse(existingRaw) : [];
    existingList.push(newBooking);
    localStorage.setItem('glow_paris_bookings', JSON.stringify(existingList));

    setConfirmedBooking(newBooking);
    setStep(3); // success view
  };

  const handleClose = () => {
    setTimeout(() => {
      setStep(1);
      setConfirmedBooking(null);
      setNotes('');
    }, 400);
    onClose();
  };

  const selectedTreatment = TREATMENTS.find(t => t.id === treatmentId);

  // Success ticket French date helper
  const getReadableDate = (dateStr: string) => {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const dateObj = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
    return dateObj.toLocaleDateString('fr-FR', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div id="booking-modal-portal" className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden">
        
        {/* Backdrop overlay */}
        <motion.div
          id="booking-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm"
          onClick={handleClose}
        />

        {/* Sliding Panel */}
        <motion.div
          id="booking-modal-drawer"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 180 }}
          className="relative w-full max-w-lg h-full bg-cream shadow-2xl flex flex-col justify-between overflow-hidden border-l border-blush/40"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-blush/30 px-6 py-5 bg-white">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-4 w-4 text-gold-muted animate-pulse" />
              <span className="font-serif text-lg tracking-widest text-charcoal font-medium">
                PLANIFICATEUR DE RITUEL
              </span>
            </div>
            <button
              id="booking-modal-close"
              onClick={handleClose}
              className="text-charcoal hover:text-gold-muted p-1 hover:rotate-90 transition-all duration-300 pointer-events-auto cursor-pointer"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Stepper Indicator */}
          {step < 3 && (
            <div className="bg-blush/40 px-6 py-3 flex justify-between items-center text-[10px] font-sans tracking-widest uppercase text-taupe border-b border-blush/20">
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-0.5 rounded-full text-xs ${step === 1 ? 'bg-charcoal text-cream font-bold' : 'bg-blush text-taupe font-semibold'}`}>1</span>
                <span>Rituel de Soin & Horaire</span>
              </div>
              <ChevronRight className="h-3.5 w-3.5 text-taupe/30" />
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-0.5 rounded-full text-xs ${step === 2 ? 'bg-charcoal text-cream font-bold' : 'bg-blush text-taupe font-semibold'}`}>2</span>
                <span>Coordonnées</span>
              </div>
            </div>
          )}

          {/* Content Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {/* STEP 1: TREATMENT SELECTOR AND DATE/TIME PICKER */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
                id="booking-step-1"
              >
                {/* Select Treatment dropdown */}
                <div className="space-y-2">
                  <label htmlFor="select-treatment" className="text-[10px] uppercase font-sans tracking-widest text-taupe font-bold block">
                    Sélectionner votre rituel :
                  </label>
                  <select
                    id="select-treatment"
                    value={treatmentId}
                    onChange={(e) => setTreatmentId(e.target.value)}
                    className="w-full bg-white border border-blush px-4 py-3.5 text-sm text-charcoal focus:outline-none focus:border-gold-muted/80 rounded-none cursor-pointer"
                  >
                    <option value="" disabled>Choisissez votre soin de cabine...</option>
                    {TREATMENTS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} ({t.price} € – {t.duration} min)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Custom Elegant Date Selector */}
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-sans tracking-widest text-taupe font-bold block">
                    Sélectionner le jour de visite :
                  </label>
                  
                  {/* Horizontal Scroll Calendars */}
                  <div className="flex md:grid md:grid-cols-4 gap-2 overflow-x-auto pb-2 scrollbar-none snap-x" id="date-picker-grid">
                    {datesList.map((dt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        id={`date-button-${dt.dateStr}`}
                        onClick={() => setSelectedDate(dt.dateStr)}
                        className={`p-3 text-center border transition-all duration-300 flex flex-col items-center justify-center cursor-pointer shrink-0 w-[85px] md:w-auto snap-start ${
                          selectedDate === dt.dateStr
                            ? 'bg-charcoal text-cream border-charcoal scale-[1.03] shadow-md'
                            : 'bg-white text-charcoal border-blush hover:border-gold-muted/40'
                        }`}
                      >
                        <span className="text-[10px] uppercase tracking-wider font-sans font-medium">
                          {dt.day}
                        </span>
                        <span className="font-serif text-lg font-light py-0.5">
                          {dt.num}
                        </span>
                        <span className="text-[8px] opacity-75 font-sans tracking-wider uppercase font-semibold">
                          {dt.label.split(' ')[0]}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Elegant Time Slots Selector */}
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-sans tracking-widest text-taupe font-bold block">
                    Sélecteur d’heure de passage :
                  </label>
                  
                  <div className="grid grid-cols-3 gap-1.5 xs:gap-2" id="time-picker-grid">
                    {TIME_SLOTS.map((t, index) => (
                      <button
                        key={index}
                        type="button"
                        id={`time-button-${t}`}
                        onClick={() => setSelectedTime(t)}
                        className={`py-2.5 xs:py-3 text-center text-[11px] xs:text-xs transition-all duration-300 font-sans tracking-normal xs:tracking-widest border cursor-pointer ${
                          selectedTime === t
                            ? 'bg-charcoal text-cream border-charcoal shadow-sm'
                            : 'bg-white text-charcoal/80 border-blush hover:border-gold-muted/40'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Selected Treatment Preview Box */}
                {selectedTreatment && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-blush/40 border border-blush/80 space-y-2 grid grid-cols-1"
                    id="selected-treatment-preview"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-serif text-base text-charcoal font-semibold">
                        {selectedTreatment.name}
                      </span>
                      <span className="font-serif text-sm text-gold-muted font-bold">
                        {selectedTreatment.price} €
                      </span>
                    </div>
                    <p className="font-sans text-xs text-taupe leading-relaxed">
                      {selectedTreatment.description}
                    </p>
                    <div className="flex items-center space-x-4 pt-1 text-[10px] uppercase tracking-wider text-taupe font-semibold">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3.5 w-3.5 text-gold-muted/60" />
                        <span>{selectedTreatment.duration} Min</span>
                      </div>
                      <div>•</div>
                      <div>Salon Privé Cabine L'Opéra</div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* STEP 2: CLIENT DETAILS FORM */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-5"
                id="booking-step-2"
              >
                <form id="details-booking-form" onSubmit={handleBookingSubmit} className="space-y-5">
                  
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="client-name" className="text-[10px] uppercase font-sans tracking-widest text-taupe font-bold block">
                      Nom & Prénom du Client :
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-taupe/50">
                        <User className="h-4 w-4" />
                      </span>
                      <input
                        type="text"
                        id="client-name"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Jean-Luc Dubois"
                        className="w-full bg-white border border-blush pl-10 pr-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold-muted/80 rounded-none animate-none"
                      />
                    </div>
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label htmlFor="client-email" className="text-[10px] uppercase font-sans tracking-widest text-taupe font-bold block">
                      Adresse E-mail :
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-taupe/50">
                        <Mail className="h-4 w-4" />
                      </span>
                      <input
                        type="email"
                        id="client-email"
                        required
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="jeanluc@gmail.com"
                        className="w-full bg-white border border-blush pl-10 pr-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold-muted/80 rounded-none animate-none"
                      />
                    </div>
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1.5">
                    <label htmlFor="client-phone" className="text-[10px] uppercase font-sans tracking-widest text-taupe font-bold block">
                      Numéro de Téléphone :
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-taupe/50">
                        <Phone className="h-4 w-4" />
                      </span>
                      <input
                        type="tel"
                        id="client-phone"
                        required
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="+33 6 12 34 56 78"
                        className="w-full bg-white border border-blush pl-10 pr-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold-muted/80 rounded-none animate-none"
                      />
                    </div>
                  </div>

                  {/* Notes & Sensitivities */}
                  <div className="space-y-1.5">
                    <label htmlFor="client-notes" className="text-[10px] uppercase font-sans tracking-widest text-taupe font-bold block">
                      Demandes particulières, allergies ou sensibilités :
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-3.5 text-taupe/50">
                        <FileText className="h-4 w-4" />
                      </span>
                      <textarea
                        id="client-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Spécifiez vos allergies cutanées, grossesse ou zones d'action prioritaires..."
                        className="w-full bg-white border border-blush pl-10 pr-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold-muted/80 rounded-none resize-none animate-none"
                      />
                    </div>
                  </div>

                  {/* Aesthetic Summary of chosen slot inside Form */}
                  {selectedTreatment && selectedDate && selectedTime && (
                    <div className="p-4 bg-cream border border-blush space-y-1 divide-y divide-blush/50" id="booking-meta-checklist">
                      <div className="flex justify-between items-center text-xs pb-2">
                        <span className="text-taupe font-sans uppercase tracking-wider font-semibold">SOIN SÉLECTIONNÉ :</span>
                        <span className="font-serif text-charcoal font-semibold text-right">{selectedTreatment.name}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs py-2">
                        <span className="text-taupe font-sans uppercase tracking-wider font-semibold">DATE & HEURE :</span>
                        <span className="font-serif text-charcoal font-semibold text-right">{getReadableDate(selectedDate)} à {selectedTime}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs pt-2">
                        <span className="text-taupe font-sans uppercase tracking-wider font-semibold">TARIF TOTAL :</span>
                        <span className="font-serif text-gold-muted font-bold text-right text-sm">{selectedTreatment.price} €</span>
                      </div>
                    </div>
                  )}

                  {/* Hidden button to submit through standard drawer actions */}
                  <button type="submit" id="hidden-booking-submit" className="hidden" />
                </form>
              </motion.div>
            )}

            {/* STEP 3: HIGH-END DIGITAL RECEIPT PASS */}
            {step === 3 && confirmedBooking && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
                id="booking-step-success-ticket"
              >
                {/* Visual success check mark banner */}
                <div className="flex flex-col items-center justify-center text-center py-4 space-y-2">
                  <div className="h-14 w-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center border border-emerald-100 shadow-sm animate-none">
                    <Check className="h-6 w-6 stroke-[3]" />
                  </div>
                  <span className="text-[10px] tracking-widest font-sans uppercase text-emerald-600 font-bold block">
                    RITUEL DE SOIN CONFIRMÉ !
                  </span>
                  <p className="font-sans text-xs text-taupe max-w-xs">
                    Votre réservation est validée. Nous vous avons transmis vos instructions préparatoires numériques par e-mail.
                  </p>
                </div>

                {/* Paris Skincare Ritual Boarding Pass */}
                <div className="bg-white border-2 border-dashed border-blush shadow-xl p-6 relative overflow-hidden" id="luxury-boarding-ticket">
                  {/* Cosmetic aesthetic cutouts */}
                  <div className="absolute top-1/2 left-0 -translate-y-1/2 -ml-3 h-6 w-6 bg-cream border-r border-blush rounded-full" />
                  <div className="absolute top-1/2 right-0 -translate-y-1/2 -mr-3 h-6 w-6 bg-cream border-l border-blush rounded-full" />
                  
                  {/* Boarding Pass Branding */}
                  <div className="border-b border-blush/60 pb-4 mb-4 flex justify-between items-center text-[10px] font-sans tracking-widest uppercase text-taupe font-bold">
                    <span>L’ATELIER GLOW PARIS</span>
                    <span className="text-gold-muted">PASS SÉANCE</span>
                  </div>

                  {/* Pass Body content */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-0.5">
                        <span className="text-[9px] font-sans uppercase text-taupe tracking-wider block font-semibold">NOM DU PATIENT :</span>
                        <p className="font-serif text-base text-charcoal font-medium">{confirmedBooking.clientName}</p>
                      </div>
                      <div className="space-y-0.5 text-right">
                        <span className="text-[9px] font-sans uppercase text-taupe tracking-wider block font-semibold">N° DE RÉSERVATION :</span>
                        <p className="font-mono text-sm uppercase text-gold-muted font-bold">{confirmedBooking.id}</p>
                      </div>
                    </div>

                    <div className="space-y-0.5 border-t border-blush/30 pt-3">
                      <span className="text-[9px] font-sans uppercase text-taupe tracking-wider block font-semibold">EXPÉRIENCE EN CABINE :</span>
                      <p className="font-serif text-lg text-charcoal leading-snug font-light">{confirmedBooking.treatmentName}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-t border-blush/30 pt-3">
                      <div className="space-y-0.5">
                        <span className="text-[9px] font-sans uppercase text-taupe tracking-wider block font-semibold">DATE & JOUR DE VISITE :</span>
                        <p className="font-sans text-xs text-charcoal font-semibold">{getReadableDate(confirmedBooking.date)}</p>
                      </div>
                      <div className="space-y-0.5 text-right">
                        <span className="text-[9px] font-sans uppercase text-taupe tracking-wider block font-semibold">HEURE DE PASSAGE :</span>
                        <p className="font-sans text-xs text-charcoal font-semibold">{confirmedBooking.time}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-t border-dashed border-blush/85 pt-3">
                      <div className="space-y-0.5">
                        <span className="text-[9px] font-sans uppercase text-taupe tracking-wider block font-semibold">CABINE ASSIGNÉE :</span>
                        <p className="font-sans text-xs text-taupe">L’Opéra Cabine Privée</p>
                      </div>
                      <div className="space-y-0.5 text-right">
                        <span className="text-[9px] font-sans uppercase text-taupe tracking-wider block font-semibold">TARIF CABINE :</span>
                        <p className="font-serif text-base text-gold-muted font-bold">{confirmedBooking.price} €</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simulated Success actions */}
                <div className="p-4 bg-blush/30 border border-blush text-center space-y-2">
                  <span className="text-[9px] font-sans uppercase tracking-widest text-taupe font-bold block">
                    CONSIGNES DE PRÉPARATION IMPORTANTES :
                  </span>
                  <p className="font-sans text-xs text-taupe leading-relaxed">
                    Nous vous prions de vous présenter 5 à 10 minutes avant votre heure de passage. Veuillez appliquer une protection solaire douce et éviter tout gommage chimique abrasif 24 heures avant votre séance.
                  </p>
                </div>
              </motion.div>
            )}

          </div>

          {/* Footer Actions */}
          <div className="border-t border-blush/30 px-6 py-5 bg-white flex items-center justify-between">
            {step === 1 && (
              <>
                <button
                  id="booking-back-close"
                  onClick={handleClose}
                  className="font-sans text-xs tracking-widest uppercase text-taupe hover:text-charcoal cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  id="booking-next-to-details"
                  disabled={!treatmentId || !selectedDate || !selectedTime}
                  onClick={() => setStep(2)}
                  className={`font-sans text-xs tracking-widest uppercase py-4 px-8 border cursor-pointer border-charcoal/10 ${
                    (!treatmentId || !selectedDate || !selectedTime)
                      ? 'bg-blush text-taupe/40 cursor-not-allowed'
                      : 'bg-charcoal text-cream hover:bg-cream hover:text-charcoal border-charcoal transition-all'
                  }`}
                >
                  Suivant : Coordonnées
                </button>
              </>
            )}

            {step === 2 && (
              <>
                <button
                  id="booking-back-step-1"
                  onClick={() => setStep(1)}
                  className="font-sans text-xs tracking-widest uppercase text-taupe hover:text-charcoal cursor-pointer"
                >
                  Étape Précédente
                </button>
                <button
                  id="booking-submit-cta"
                  disabled={!clientName || !clientEmail || !clientPhone}
                  onClick={() => {
                    const btn = document.getElementById('hidden-booking-submit');
                    if (btn) btn.click();
                  }}
                  className={`font-sans text-xs tracking-widest uppercase py-4 px-8 border border-charcoal cursor-pointer ${
                    !clientName || !clientEmail || !clientPhone
                      ? 'bg-blush text-taupe/40 cursor-not-allowed border-charcoal/15'
                      : 'bg-charcoal text-cream hover:bg-cream hover:text-charcoal transition-all'
                  }`}
                >
                  Confirmer Ma Séance
                </button>
              </>
            )}

            {step === 3 && (
              <button
                id="booking-success-finish"
                onClick={handleClose}
                className="w-full bg-charcoal text-cream font-sans text-xs tracking-widest uppercase py-4 text-center hover:bg-cream border border-charcoal hover:text-charcoal transition-all duration-300 cursor-pointer font-semibold"
              >
                Fermer & Retourner au Site
              </button>
            )}
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
