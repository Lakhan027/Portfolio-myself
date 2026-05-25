export const dynamic = "force-dynamic";

import { prisma } from '@/lib/prisma';
import { FolderKanban, Briefcase, MessageSquareQuote } from 'lucide-react';

export default async function AdminDashboard() {
  const [projects, experience, testimonials] = await Promise.all([
    prisma.project.count(),
    prisma.experience.count(),
    prisma.testimonial.count(),
  ]);

  const stats = [
    { label: 'Projects', count: projects, icon: FolderKanban, gradient: 'from-blue-500 to-blue-600', href: '/admin/projects' },
    { label: 'Experience', count: experience, icon: Briefcase, gradient: 'from-indigo-500 to-violet-600', href: '/admin/experience' },
    { label: 'Testimonials', count: testimonials, icon: MessageSquareQuote, gradient: 'from-violet-500 to-violet-700', href: '/admin/testimonials' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100">Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your portfolio content</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {stats.map(({ label, count, icon: Icon, gradient, href }) => (
          <a
            key={label}
            href={href}
            className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 hover:-translate-y-1 hover:shadow-lg transition-all"
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 shadow-md`}>
              <Icon size={22} className="text-white" />
            </div>
            <p className="text-3xl font-black text-slate-900 dark:text-slate-100">{count}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{label}</p>
          </a>
        ))}
      </div>
    </div>
  );
}