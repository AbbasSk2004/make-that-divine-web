/**
 * Shape of the content served by the API and edited in the admin dashboard.
 *
 * Types only — the content itself lives in MongoDB and is fetched at runtime.
 */

export type ContentSection =
  | "overview"
  | "hero"
  | "services"
  | "process"
  | "portfolio"
  | "about"
  | "testimonials"
  | "faq"
  | "messages"
  | "settings";

export interface HeroContent {
  eyebrow: string;
  headline: string;
  description: string;
  ctaText: string;
  ctaUrl: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

export interface ProcessItem {
  id: string;
  title: string;
  description: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  result: string;
  image: string;
  imageAlt: string;
  projectUrl: string;
}

export interface AboutContent {
  title: string;
  story: string;
  mission: string;
  image: string;
  imageAlt: string;
  signature: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  company: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GlobalSettings {
  bookingUrl: string;
}

export interface SocialLinks {
  email: string;
  facebook: string;
  instagram: string;
  tiktok: string;
  linkedin: string;
}

export interface SiteContent {
  hero: HeroContent;
  services: ServiceItem[];
  process: ProcessItem[];
  portfolio: PortfolioItem[];
  about: AboutContent;
  testimonials: TestimonialItem[];
  faq: FaqItem[];
  settings: GlobalSettings;
  socialLinks: SocialLinks;
}
