export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  useCase: string;
  iconName: 'Sparkles' | 'Home' | 'Building2' | 'Shirt';
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface QuoteFormData {
  serviceType: string;
  postcode: string;
  bedrooms: number;
  bathrooms: number;
  frequency: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
}

export type PageView = 'HOME' | 'SERVICES' | 'GALLERY' | 'QUOTE' | 'CONTACT';