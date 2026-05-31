export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  tags: string[];
  features: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imagePlaceholder: string;
  tags: string[];
  featuresString: string[];
  demoUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
  avatarPlaceholder: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  details: string[];
  iconName: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'websites' | 'whatsapp' | 'pricing';
}

export interface Lead {
  id: string;
  name: string;
  businessName: string;
  phone: string;
  email?: string;
  service: string;
  message: string;
  timestamp: string;
  status: 'new' | 'contacted' | 'completed';
}
