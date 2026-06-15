import { Treatment, QuizQuestion, Testimonial, GalleryItem } from './types';

import heroSkincareImg from './assets/images/hero_skincare_1780901795738.png';
import skincareTreatmentImg from './assets/images/skincare_treatment_1780901811540.png';
import spaAtmosphereImg from './assets/images/spa_atmosphere_1780901827232.png';
import skincareDroppersImg from './assets/images/skincare_droppers_1780901844378.png';


export const TREATMENTS: Treatment[] = [
  {
    id: 'skin-diagnosis',
    name: 'Diagnostic Cutané Avancé',
    price: 80,
    duration: 45,
    description: 'Une analyse numérique complète du visage couplée à l’expertise de nos facialistes pour mesurer l’hydratation, le taux de sébum, et définir votre schéma cellulaire unique.',
    benefits: ['Analyse biométrique faciale complète', 'Cartographie de soin sur-mesure', 'Score d’hydratation & de texture'],
    idealFor: 'Pour celles et ceux qui recherchent une approche scientifique et ultra-personnalisée.'
  },
  {
    id: 'glow-facial',
    name: 'Le Signature Éclat Parisien',
    price: 120,
    duration: 60,
    description: 'Le soin culte de renouvellement cellulaire. Associe un micro-peeling enzymatique doux, une infusion de Vitamine C pure et notre massage liftant facial exclusif.',
    benefits: ['Restaure l’éclat de surface instantané', 'Lisse le grain de peau irrégulier', 'Relance la microcirculation lymphatique'],
    idealFor: 'Peaux ternes, fatiguées ou stressées par la pollution urbaine.'
  },
  {
    id: 'anti-aging-ritual',
    name: 'L’Atelier Sculptant Anti-Âge',
    price: 160,
    duration: 75,
    description: 'Une redéfinition globale des contours du visage combinant modelage manuel profond, micro-courants de stimulation et complexes hautement concentrés en rétinol végétal.',
    benefits: ['Scupltage profond de la mâchoire et des pommettes', 'Repulpe les ridules et rides superficielles', 'Boost l’élasticité et la fermeté naturelle'],
    idealFor: 'Peaux matures ou en prévention pour un maintien structurel optimal.'
  },
  {
    id: 'hydration-lab',
    name: 'Infusion Hydratation Absolue',
    price: 130,
    duration: 60,
    description: 'Bain d’hydratation thermique à l’acide hyaluronique de deux poids moléculaires, propulsé par de l’oxygène hyperbare pour gorger et repulper chaque cellule.',
    benefits: ['Restaure l’élasticité et le rebondi cutané', 'Scelle l’eau dans les couches épidermiques', 'Apaise instantanément les tiraillements'],
    idealFor: 'Peaux déshydratées, sèches ou sensibilisées par les agressions extérieures.'
  },
  {
    id: 'led-therapy',
    name: 'Photomodulation LED Thérapeutique',
    price: 95,
    duration: 45,
    description: 'Thérapie par la lumière de grade médical calibrée sur-mesure (Rouge, Bleue ou Proche Infrarouge) pour accélérer la cicatrisation et calmer les rougeurs.',
    benefits: ['Calme les inflammations et rougeurs', 'Stimule la régénération dermique profonde', 'Cible les imperfections et purifie'],
    idealFor: 'Peaux réactives, sensibles ou sujettes aux imperfections.'
  },
  {
    id: 'paris-bridal-glow',
    name: 'Le Grand Rituel de la Mariée',
    price: 210,
    duration: 90,
    description: 'Notre soin le plus luxueux associant drainage lymphatique, brume d’oxygène pure et masque d’exception au collagène marin pour une peau parfaite le grand jour.',
    benefits: ['Dégonfle et galbe les traits du visage', 'Base de peau idéale pour un maquillage parfait', 'Moment d’évasion et de détente absolue'],
    idealFor: 'Futures mariées, événements marquants ou envie de perfection absolue.'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'skin-type',
    question: 'Comment décririez-vous la texture de votre peau au cours de la journée ?',
    options: [
      {
        label: 'Tiraille, pèle ou présente des zones de rugosité confortables',
        value: 'dry',
        recommendations: ['hydration-lab', 'paris-bridal-glow']
      },
      {
        label: 'Brille sur l’ensemble du visage, pores dilatés et imperfections',
        value: 'oily',
        recommendations: ['led-therapy', 'skin-diagnosis']
      },
      {
        label: 'Brille sur la zone T mais tiraille ou reste sèche sur les joues',
        value: 'combination',
        recommendations: ['glow-facial', 'skin-diagnosis']
      },
      {
        label: 'Plutôt équilibrée, confortable, réagit peu aux cosmétiques',
        value: 'normal',
        recommendations: ['glow-facial', 'paris-bridal-glow']
      }
    ]
  },
  {
    id: 'skin-concern',
    question: 'Quelle est votre préoccupation cutanée majeure actuellement ?',
    options: [
      {
        label: 'Perte de fermeté, ridules naissantes ou relâchement des contours',
        value: 'aging',
        recommendations: ['anti-aging-ritual', 'skin-diagnosis']
      },
      {
        label: 'Manque de sommeil, teint terne, grisâtre ou cernes marqués',
        value: 'dullness',
        recommendations: ['glow-facial', 'paris-bridal-glow']
      },
      {
        label: 'Déshydratation intense, ridules de déshydratation ou tiraillements',
        value: 'dehydration',
        recommendations: ['hydration-lab', 'paris-bridal-glow']
      },
      {
        label: 'Peau fragilisée, échauffements, rougeurs ou poussées d’acné',
        value: 'sensitivity',
        recommendations: ['led-therapy', 'skin-diagnosis']
      }
    ]
  },
  {
    id: 'skin-routine-goal',
    question: 'Quel objectif ultime recherchez-vous pour votre peau ?',
    options: [
      {
        label: 'Un coup d’éclat spectaculaire et immédiat avant un événement',
        value: 'instant-radiance',
        recommendations: ['glow-facial', 'paris-bridal-glow']
      },
      {
        label: 'Un raffermissement structurel et un lissage sur le long terme',
        value: 'sculpting',
        recommendations: ['anti-aging-ritual', 'skin-diagnosis']
      },
      {
        label: 'Une barrière cutanée résiliente, saine et hydratée en profondeur',
        value: 'hydration',
        recommendations: ['hydration-lab', 'glow-facial']
      },
      {
        label: 'Une peau apaisée, uniforme, purifiée et sans rougeurs',
        value: 'healing',
        recommendations: ['led-therapy', 'skin-diagnosis']
      }
    ]
  },
  {
    id: 'skin-sensitivity',
    question: 'Comment réagit votre peau au vent, à l’eau calcaire ou aux gommages ?',
    options: [
      {
        label: 'Très réactive : elle rougit, chauffe ou pique immédiatement',
        value: 'sensitive',
        recommendations: ['led-therapy', 'skin-diagnosis']
      },
      {
        label: 'Modérément réactive : s’échauffe parfois puis s’apaise rapidement',
        value: 'moderate',
        recommendations: ['hydration-lab', 'glow-facial']
      },
      {
        label: 'Résistante : supporte très bien les actifs forts et le climat changeant',
        value: 'resilient',
        recommendations: ['glow-facial', 'anti-aging-ritual', 'paris-bridal-glow']
      }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Eléonore Dubois',
    treatmentName: 'Le Signature Éclat Parisien',
    quote: 'Le soin Signature a effacé des mois de fatigue parisienne en une heure à peine. Ma peau est incroyablement pulpée, lisse et lumineuse. Un miracle parisien.',
    rating: 5,
    date: '12 Mai 2026'
  },
  {
    name: 'Sarah Montgomery',
    treatmentName: 'Le Grand Rituel de la Mariée',
    quote: 'J’ai réservé le Rituel de la Mariée pour mon union à Paris. L’équipe m’a accueillie avec un soin royal et ma peau n’a jamais été aussi rayonnante sous mon maquillage.',
    rating: 5,
    date: '2 Juin 2026'
  },
  {
    name: 'Mathieu Laurent',
    treatmentName: 'Diagnostic Cutané Avancé',
    quote: 'Une vision scientifique fascinante de la peau. Les recommandations de soins personnalisées m’ont permis de rééquilibrer ma zone T en seulement trois semaines.',
    rating: 5,
    date: '28 Avril 2026'
  },
  {
    name: 'Geneviève Vance',
    treatmentName: 'L’Atelier Sculptant Anti-Âge',
    quote: 'Le modelage liftant manuel est incomparable. J’ai constaté un effet tenseur immédiat sur mes pommettes et mes sourcils. L’alliance parfaite du luxe et de la technique.',
    rating: 5,
    date: '30 Mai 2026'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Notre Écrin de Beauté',
    category: 'L’Atelier Parisien',
    imageUrl: heroSkincareImg
  },
  {
    id: 'gal-2',
    title: 'Modelage Sculptant Précision',
    category: 'Rituels Faciaux',
    imageUrl: skincareTreatmentImg
  },
  {
    id: 'gal-3',
    title: 'Atmosphère Serene & Minimaliste',
    category: 'Le Salon de Soin',
    imageUrl: spaAtmosphereImg
  },
  {
    id: 'gal-4',
    title: 'Formulations Actives Botaniques',
    category: 'Nos Secrets de Soin',
    imageUrl: skincareDroppersImg
  }
];

export const CONTACT_INFO = {
  address: '42 Avenue de l’Opéra, 75002 Paris, France',
  hours: [
    { days: 'Lundi – Vendredi', hours: '09h00 – 20h00' },
    { days: 'Samedi', hours: '10h00 – 19h30' },
    { days: 'Dimanche', hours: 'Fermé (Séances privées exclusives)' }
  ],
  phone: '+33 1 45 89 22 10',
  email: 'atelier@glowparislab.com',
  instagram: 'https://instagram.com/glowparislab'
};
