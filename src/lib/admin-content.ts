export type ContentSection =
  | "overview"
  | "hero"
  | "services"
  | "process"
  | "portfolio"
  | "about"
  | "testimonials"
  | "faq"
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

export interface SiteContent {
  hero: HeroContent;
  services: ServiceItem[];
  process: ProcessItem[];
  portfolio: PortfolioItem[];
  about: AboutContent;
  testimonials: TestimonialItem[];
  faq: FaqItem[];
  settings: GlobalSettings;
}

export const initialSiteContent: SiteContent = {
  hero: {
    eyebrow: "MAKE THAT DIVINE",
    headline: "Your Go-to Podcasting Help",
    description:
      "Helping podcasters, coaches, and creators produce high-quality podcasts. We turn every episode into real business growth.",
    ctaText: "Book a Discovery Call",
    ctaUrl: "",
  },
  services: [
    {
      id: "service-1",
      title: "Podcast Management",
      description:
        "Full lifecycle support — from strategy and guest booking to distribution and growth analytics.",
    },
    {
      id: "service-2",
      title: "Podcast Production",
      description:
        "Professional audio engineering, mixing, and mastering that makes every episode broadcast-ready.",
    },
    {
      id: "service-3",
      title: "Video Podcast Editing",
      description:
        "Multi-camera editing, motion graphics, and YouTube optimization for video-first platforms.",
    },
    {
      id: "service-4",
      title: "Content Repurposing",
      description:
        "Turn one episode into weeks of social content — clips, audiograms, blog posts, and newsletters.",
    },
  ],
  process: [
    { id: "process-1", title: "Discovery", description: "We learn your voice, audience, and goals." },
    { id: "process-2", title: "Receive Files", description: "Secure upload via our client portal." },
    { id: "process-3", title: "Edit", description: "Professional editing, mixing, and mastering." },
    { id: "process-4", title: "Review", description: "You approve or request revisions." },
    { id: "process-5", title: "Publish", description: "We distribute to all major platforms." },
    { id: "process-6", title: "Repurpose", description: "Content clips and social assets delivered." },
  ],
  portfolio: [
    {
      id: "portfolio-1",
      title: "The Growth Mindset",
      result: "Top 100 Apple Podcasts",
      image: "https://picsum.photos/seed/podcast1/600/800",
      imageAlt: "The Growth Mindset podcast cover",
      projectUrl: "https://open.spotify.com",
    },
    {
      id: "portfolio-2",
      title: "Business Breakthroughs",
      result: "500K+ downloads in 6 months",
      image: "https://picsum.photos/seed/podcast2/600/800",
      imageAlt: "Business Breakthroughs podcast cover",
      projectUrl: "",
    },
    {
      id: "portfolio-3",
      title: "Creative Conversations",
      result: "Featured in Spotify Editorial",
      image: "https://picsum.photos/seed/podcast3/600/800",
      imageAlt: "Creative Conversations podcast cover",
      projectUrl: "",
    },
    {
      id: "portfolio-4",
      title: "The Authority Show",
      result: "30% month-over-month growth",
      image: "https://picsum.photos/seed/podcast4/600/800",
      imageAlt: "The Authority Show podcast cover",
      projectUrl: "",
    },
  ],
  about: {
    title: "Our Story & Mission",
    story:
      "Make That Divine was born from a simple belief: every great idea deserves to be heard clearly. We partner with podcasters, coaches, and personal brands to take the weight of production off their shoulders, so they can focus on what they do best — showing up and sharing their voice.",
    mission:
      "From raw files to polished episodes, we handle the details that turn a conversation into a growth engine. Our mission is to help you transform every episode into real business growth, building an audience that trusts you and a brand that lasts.",
    image: "https://picsum.photos/seed/founder/800/1000",
    imageAlt: "Founder of Make That Divine",
    signature: "Make That Divine",
  },
  testimonials: [
    {
      id: "testimonial-1",
      quote:
        "They took our messy recordings and turned them into a show we're genuinely proud of. The quality speaks for itself.",
      clientName: "Sarah Mitchell",
      company: "The Growth Mindset",
    },
    {
      id: "testimonial-2",
      quote:
        "Working with Make That Divine gave me back ten hours a week. My download numbers have never been higher.",
      clientName: "James Carter",
      company: "Business Breakthroughs",
    },
    {
      id: "testimonial-3",
      quote:
        "Every episode now feels like a premium production. Our audience noticed the difference immediately.",
      clientName: "Elena Rodriguez",
      company: "Creative Conversations",
    },
  ],
  faq: [
    {
      id: "faq-1",
      question: "How long does it take to produce an episode?",
      answer:
        "Most episodes are edited, mixed, and delivered within 3–5 business days. Rush delivery is available for an additional fee.",
    },
    {
      id: "faq-2",
      question: "What file formats do you accept?",
      answer:
        "We accept MP3, WAV, M4A, and most common audio formats. Upload securely through our client portal after booking.",
    },
    {
      id: "faq-3",
      question: "Do you offer content strategy or just editing?",
      answer:
        "We offer full-service support: editing, mixing, show notes, audiograms, and optional content repurposing for social media.",
    },
    {
      id: "faq-4",
      question: "Can I request revisions?",
      answer:
        "Yes. Every project includes one round of revisions. Additional revisions can be added as needed.",
    },
    {
      id: "faq-5",
      question: "What makes your service premium?",
      answer:
        "We combine technical excellence with editorial instinct. Every episode is treated like a broadcast-quality production, not a commodity.",
    },
  ],
  settings: {
    bookingUrl: "https://calendly.com/make-that-divine/discovery-call",
  },
};
