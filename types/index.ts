export interface NavLink {
  label: string;
  href: string;
}

export interface Office {
  slug: string;
  city: string;
  state: string;
  label: string;
  address: string;
  mapQuery: string;
  timings: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface ProgramStep {
  step: string;
  title: string;
  description: string;
}

export interface ProgramSubject {
  name: string;
  description: string;
  topics: string[];
}

export interface ProgramBatch {
  tag: string;
  title: string;
  description: string;
}

export interface ProgramFaq {
  question: string;
  answer: string;
}

export interface Program {
  slug: string;
  category: string;
  name: string;
  shortName: string;
  tagline: string;
  heroTitle: string;
  heroHighlight: string;
  heroDescription: string;
  heroImage: string;
  summary: string;
  whatIs: string;
  highlights: { title: string; description: string }[];
  batches: ProgramBatch[];
  subjects: ProgramSubject[];
  roadmap: ProgramStep[];
  stats: Stat[];
  faqs: ProgramFaq[];
}

export interface Testimonial {
  name: string;
  role: string;
  program: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  category: string;
  question: string;
  answer: string;
}
