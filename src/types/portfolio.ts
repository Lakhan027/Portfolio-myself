export interface Stat {
  id: string;
  value: number;
  decimals: number;
  suffix: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  type: string;
  description: string;
  tech: string[];
  status: 'live' | 'enterprise' | 'personal';
  liveUrl?: string;
  githubUrl?: string;
  icon: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  projectTitle: string;
  projectType: string;
  duration: string;
  startDate: string;
  endDate: string | 'present';
  tech: string[];
  achievements: string[];
}

export interface SkillItem {
  label: string;
  percentage: number;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: SkillItem[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  items: string[];
}

export interface Testimonial {
  id: string;
  text: string;
  authorName: string;
  authorRole: string;
  company: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  whatsapp: string;
  location: string;
  linkedin: string;
  github: string;
  twitter: string;
  nationality: string;
  dob: string;
  languages: string[];
  currentCompany: string;
}

export interface Education {
  degree: string;
  field: string;
  specialization: string;
  institution: string;
  affiliatedUniversity: string;
  cgpa: number;
  startYear: number;
  endYear: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ChatMessage {
  role: 'user' | 'bot';
  text: string;
  timestamp: number;
}
