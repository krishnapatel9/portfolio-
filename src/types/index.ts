export interface SiteConfig {
  name: string;
  tagline: string;
  email: string;
  phone?: string;
  github: string;
  linkedin: string;
  url: string;
  cpi: string;
  gradYear: string;
  currentRole: string;
  internships: string;
  shippedSystems: string;
}

export interface Experience {
  id: string;
  date: string;
  role: string;
  company: string;
  location: string;
  bullets: string[];
  links?: StackLink[];
}

export interface Project {
  id: string;
  title: string;
  status: string;
  github: string;
  live: string;
  notebook?: string;
  description: string;
  tags: string[];
}

export interface StackLink {
  name: string;
  url: string;
}

export type StackItemContent = string | StackLink;

export interface StackCategory {
  title: string;
  icon: string;
  items: StackItemContent[];
}
