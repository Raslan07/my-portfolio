export interface Language {
  name: string;
  level: string;
  type: "primary" | "secondary";
}

export interface ProfileFact {
  value: string;
  label: string;
}

export interface PersonalInfo {
  name: string;
  handle: string;
  title: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  facebook: string;
  age: number;
  education: string;
  bio: string[];
  languages: Language[];
  facts: ProfileFact[];
}

export interface CompetencyGroup {
  area: string;
  items: string[];
  context: string;
}

export interface Project {
  slug: string;
  name: string;
  status: string;
  summary: string;
  mechanism: string;
  outcome: string;
  stack: string[];
  github: string;
  live: string | null;
  featured: boolean;
}

export interface TimelineItem {
  date: string;
  title: string;
  institution?: string;
  detail: string;
}

export interface ResumeData {
  summary: string;
  education: TimelineItem[];
  experience: TimelineItem[];
  languages: Language[];
  coreStack: CompetencyGroup[];
}

export interface NavLink {
  href: string;
  label: string;
}
