export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  category: 'web' | 'java' | 'security';
  demoType: 'agroconnect' | 'safecampus' | 'frauddetection';
}

export interface Skill {
  name: string;
  iconName: string;
  level: number; // percentage, e.g., 85
  category: 'Language' | 'Core' | 'Platform';
  color: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  badgeColor: string;
}
