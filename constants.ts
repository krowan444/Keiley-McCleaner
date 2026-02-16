import { ServiceItem, Testimonial, FaqItem } from './types';
import { Sparkles, Home, Building2, Shirt } from 'lucide-react';

export const SERVICE_AREAS = [
  "Corby", "Kettering", "Desborough", "Dingley", 
  "Market Harborough", "Uppingham", "Oakham", "Nearby Villages"
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'standard',
    title: "Standard House Cleaning",
    shortDesc: "Keep your home sparkling week after week.",
    fullDesc: "Our signature maintenance clean. We tackle the dust, grime, and daily mess so you can relax.",
    features: ["Dusting & polishing surfaces", "Vacuuming & mopping floors", "Kitchen worktops & exteriors", "Bathroom sanitisation", "Bin emptying"],
    useCase: "Perfect for busy households needing weekly or fortnightly help.",
    iconName: 'Home'
  },
  {
    id: 'deep',
    title: "Deep Cleaning",
    shortDesc: "A thorough refresh for every corner.",
    fullDesc: "An intensive, top-to-bottom clean. We move furniture (where safe) and get into the hard-to-reach spots.",
    features: ["Inside cupboards (on request)", "Skirting boards & door frames", "Limescale removal", "Behind appliances", "Deep carpet vacuuming"],
    useCase: "Ideal for spring cleaning, pre-tenancy, or after a party.",
    iconName: 'Sparkles'
  },
  {
    id: 'commercial',
    title: "Commercial Cleaning",
    shortDesc: "Professional spaces for professional people.",
    fullDesc: "Reliable contracting for offices and retail spaces. We ensure your business looks presentable for clients and staff.",
    features: ["Desk & workstation cleaning", "Communal kitchen sanitisation", "Restroom management", "Bin liner replacement", "Out-of-hours service"],
    useCase: "Offices, retail stores, and communal workspaces.",
    iconName: 'Building2'
  },
  {
    id: 'ironing',
    title: "Ironing Services",
    shortDesc: "Crisp clothes without the effort.",
    fullDesc: "Professional ironing service to free up your evenings. Pick-up and drop-off available in select areas.",
    features: ["Shirts & blouses", "Bed linen", "Trousers & delicate items", "Hung or folded to preference"],
    useCase: "Subject to availability - ask us for details.",
    iconName: 'Shirt'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah M.",
    location: "Corby",
    quote: "Honestly the best cleaning team I've had. They actually moved the sofa to clean behind it! Highly recommend.",
    rating: 5
  },
  {
    id: 2,
    name: "James T.",
    location: "Kettering",
    quote: "Reliable and so friendly. I trust them with my keys and coming home to a spotless house is the best feeling.",
    rating: 5
  },
  {
    id: 3,
    name: "Emma W.",
    location: "Market Harborough",
    quote: "Booked a deep clean before moving in. The place looked brand new. Clear communication throughout.",
    rating: 5
  },
  {
    id: 4,
    name: "The Design Studio",
    location: "Oakham",
    quote: "Keiley McCleaner handles our office cleaning. Always professional and the place smells amazing on Monday mornings.",
    rating: 5
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "Do I need to be home?",
    answer: "Not at all. Most of our clients provide a key or lockbox code. We are fully vetted and trustworthy."
  },
  {
    question: "Do you bring your own supplies?",
    answer: "Yes, we bring all professional cleaning products and equipment (vacuums, mops, cloths). If you have specific products you prefer we use, just let us know."
  },
  {
    question: "Are you insured?",
    answer: "Yes, we carry full public liability insurance for your peace of mind."
  },
  {
    question: "How does payment work?",
    answer: "We accept bank transfer or cash. Invoices are sent promptly after the clean is completed."
  },
  {
    question: "What if I'm not happy?",
    answer: "Customer satisfaction is our priority. If we missed something, let us know within 24 hours and we will return to rectify it free of charge."
  }
];

export const ICONS_MAP = {
  Sparkles,
  Home,
  Building2,
  Shirt
};