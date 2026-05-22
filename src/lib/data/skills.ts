import type { SkillCategory } from '@/types/portfolio';

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: 'Monitor',
    skills: [
      { label: 'React.js / Next.js',        percentage: 92 },
      { label: 'TypeScript / JavaScript',    percentage: 88 },
      { label: 'Redux Toolkit / RTK Query',  percentage: 85 },
      { label: 'Tailwind CSS / HTML5',       percentage: 90 },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: 'Server',
    skills: [
      { label: 'Node.js / Express.js',    percentage: 93 },
      { label: 'RESTful API Design',      percentage: 90 },
      { label: 'Python',                  percentage: 70 },
      { label: 'Middleware / Auth Guards', percentage: 88 },
    ],
  },
  {
    id: 'database',
    title: 'Database & ORM',
    icon: 'Database',
    skills: [
      { label: 'PostgreSQL', percentage: 87 },
      { label: 'MySQL',      percentage: 90 },
      { label: 'Prisma ORM', percentage: 88 },
      { label: 'Firebase',   percentage: 75 },
    ],
  },
  {
    id: 'auth',
    title: 'Auth & Security',
    icon: 'Shield',
    skills: [
      { label: 'JWT / OAuth / MFA', percentage: 91 },
      { label: 'RBAC Systems',      percentage: 89 },
      { label: 'Twilio OTP / SMS',  percentage: 85 },
    ],
  },
  {
    id: 'realtime',
    title: 'Real-Time & Payments',
    icon: 'Zap',
    skills: [
      { label: 'Socket.io / WebSockets',  percentage: 83 },
      { label: 'PhonePe Gateway',         percentage: 88 },
      { label: 'FCM / Push Notifications', percentage: 80 },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Tools',
    icon: 'Wrench',
    skills: [
      { label: 'Git / GitHub',       percentage: 92 },
      { label: 'Docker / AWS',       percentage: 72 },
      { label: 'Vercel / Render',    percentage: 85 },
      { label: 'Postman / Winston',  percentage: 88 },
    ],
  },
];
