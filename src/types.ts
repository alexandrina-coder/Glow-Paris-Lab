export interface Treatment {
  id: string;
  name: string;
  price: number;
  duration: number; // in minutes
  description: string;
  benefits: string[];
  idealFor: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: {
    label: string;
    value: string;
    recommendations: string[]; // Treatment IDs recommended for this answer
  }[];
}

export interface Booking {
  id: string;
  treatmentId: string;
  treatmentName: string;
  price: number;
  date: string;
  time: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  notes?: string;
  createdAt: string;
}

export interface Testimonial {
  name: string;
  treatmentName: string;
  quote: string;
  rating: number;
  date: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

