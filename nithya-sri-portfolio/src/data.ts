import { Project, Skill, Certification } from './types';

export const SKILLS: Skill[] = [
  {
    name: 'Java',
    iconName: 'Code',
    level: 90,
    category: 'Language',
    color: 'from-orange-500 to-red-600',
  },
  {
    name: 'Python',
    iconName: 'FileCode',
    level: 80,
    category: 'Language',
    color: 'from-blue-500 to-yellow-500',
  },
  {
    name: 'HTML5',
    iconName: 'Html5',
    level: 95,
    category: 'Core',
    color: 'from-orange-400 to-orange-600',
  },
  {
    name: 'CSS3',
    iconName: 'Css3',
    level: 90,
    category: 'Core',
    color: 'from-blue-400 to-blue-600',
  },
  {
    name: 'JavaScript',
    iconName: 'Braces',
    level: 85,
    category: 'Language',
    color: 'from-yellow-400 to-amber-500',
  },
  {
    name: 'SQL',
    iconName: 'Database',
    level: 85,
    category: 'Core',
    color: 'from-indigo-500 to-blue-600',
  },
  {
    name: 'GitHub & Git',
    iconName: 'GitBranch',
    level: 85,
    category: 'Core',
    color: 'from-slate-700 to-slate-900',
  },
  {
    name: 'Salesforce',
    iconName: 'Cloud',
    level: 75,
    category: 'Platform',
    color: 'from-sky-400 to-blue-500',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'agroconnect',
    title: 'AgroConnect',
    description: 'A Farmer-to-Customer platform that eliminates middlemen, supports transparent pricing, and helps farmers sell directly.',
    longDescription: 'AgroConnect is a Java-backed web solution designed to bridge the gap between rural farmers and city consumers. By implementing direct sales, transparent logistics tracing, and real-time fair market value updates, the platform secures higher profits for agricultural producers while delivering fresher goods at lower costs to end-buyers.',
    technologies: ['HTML5', 'CSS3', 'Java', 'SQL', 'JDBC'],
    category: 'web',
    demoType: 'agroconnect',
  },
  {
    id: 'safecampus',
    title: 'SafeCampus',
    description: 'A disaster monitoring system providing real-time emergency alerts, notifications, and communication for schools and colleges.',
    longDescription: 'SafeCampus is an emergency response orchestration dashboard developed for educational institutions. In critical scenarios (weather, fire, safety emergencies), administrators can dispatch push alerts, broadcast evacuation routes, and initiate automated check-ins to monitor student and staff safety status dynamically.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'WebSockets', 'LocalNotification'],
    category: 'web',
    demoType: 'safecampus',
  },
  {
    id: 'frauddetection',
    title: 'Digital Banking Fraud Detection',
    description: 'A banking security application that detects fraudulent financial transactions using Java, Spring Boot and MySQL.',
    longDescription: 'A secure financial middleware application analyzing banking transactions in real-time. Driven by a deterministic rules engine (checking location discrepancies, velocity parameters, and transaction size thresholds), the software blocks suspicious attempts and issues instant secondary verification prompts to prevent credit-card and transfer fraud.',
    technologies: ['Java', 'Spring Boot', 'MySQL', 'Spring Security', 'REST APIs'],
    category: 'security',
    demoType: 'frauddetection',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: 'Java Programming',
    issuer: 'Oracle / Authorized Training',
    year: '2024',
    badgeColor: 'bg-orange-50 text-orange-700 border-orange-200',
  },
  {
    name: 'Programming in Java (NPTEL)',
    issuer: 'Swayam / IIT Kharagpur',
    year: '2024',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    name: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    year: '2025',
    badgeColor: 'bg-red-50 text-red-700 border-red-200',
  },
  {
    name: 'UiPath Developer Professional',
    issuer: 'UiPath Academic Alliance',
    year: '2025',
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    name: 'Generative AI Fluency',
    issuer: 'Google Cloud Training',
    year: '2025',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    name: 'Salesforce Certified Administrator',
    issuer: 'Salesforce Trailhead',
    year: '2025',
    badgeColor: 'bg-sky-50 text-sky-700 border-sky-200',
  },
];
