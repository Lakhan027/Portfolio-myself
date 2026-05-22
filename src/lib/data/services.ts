import type { Service } from '@/types/portfolio';

export const services: Service[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Building fast, responsive UIs with React, Next.js and TypeScript. Pixel-perfect designs with Tailwind CSS and smooth UX.',
    icon: 'Monitor',
    items: ['React.js / Next.js', 'TypeScript / JavaScript', 'Redux Toolkit / RTK Query', 'Tailwind CSS / Responsive Design'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Scalable REST APIs with Node.js and Express. Enterprise-grade architecture with authentication, RBAC, and real-time systems.',
    icon: 'Server',
    items: ['Node.js / Express.js', 'RESTful API Design', 'JWT / OAuth / MFA', 'Socket.io / WebSockets'],
  },
  {
    id: 'database',
    title: 'Database Design',
    description: 'Optimized schema design and query tuning for PostgreSQL and MySQL. ORM integration with Prisma for type-safe data access.',
    icon: 'Database',
    items: ['PostgreSQL / MySQL', 'Prisma ORM', 'Query Optimization', 'Firebase / Redis'],
  },
  {
    id: 'payments',
    title: 'Payment Integration',
    description: 'End-to-end payment flow implementation with PhonePe gateway, webhook handling, reconciliation, and secure transaction logging.',
    icon: 'CreditCard',
    items: ['PhonePe Gateway', 'Webhook Handling', 'Payment Reconciliation', 'Twilio SMS / OTP'],
  },
];
