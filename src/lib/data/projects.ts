import type { Project } from '@/types/portfolio';

export const projects: Project[] = [
  {
    id: 'arthtattva',
    title: 'Arthtattva',
    type: 'CA Firm Management Platform',
    description:
      'Enterprise-grade CA firm management platform with multi-role access control, ticket lifecycle engine with 7 status transitions, Tally Prime sync module via TCP bridge, real-time dashboards, client-facing portal, and an in-ticket chat system.',
    tech: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma ORM', 'RTK Query', 'Tailwind CSS', 'Tally API'],
    status: 'enterprise',
    icon: 'FileText',
  },
  {
    id: 'planlelo',
    title: 'PlanLeLo',
    type: 'Building Plan Marketplace',
    description:
      'SaaS platform serving 3,500+ users with secure authentication, plan management, PhonePe payment gateway, admin analytics dashboard, and subscription-based access control.',
    tech: ['React.js', 'Node.js', 'MySQL', 'Prisma', 'PhonePe', 'JWT'],
    status: 'live',
    liveUrl: 'https://planlelo.com',
    icon: 'Building2',
  },
  {
    id: 'pernaue',
    title: 'Pernaue',
    type: 'Online Matrimonial Platform',
    description:
      'Social networking platform with intelligent matchmaking, real-time messaging, privacy controls, RBAC admin dashboard, and comprehensive user management.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'JWT', 'Prisma'],
    status: 'personal',
    githubUrl: 'https://github.com/Lakhan027',
    icon: 'Users',
  },
];
