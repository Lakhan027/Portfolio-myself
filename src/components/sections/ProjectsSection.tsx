import { ExternalLink, Github, Lock, FileText, Building2, Users } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { projects } from '@/lib/data/projects';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { TechTag } from '@/components/ui/TechTag';
import type { Project } from '@/types/portfolio';

const iconMap: Record<string, React.ReactNode> = {
  FileText:  <FileText  size={36} />,
  Building2: <Building2 size={36} />,
  Users:     <Users     size={36} />,
};

function ProjectCard({ project, t }: { project: Project; t: ReturnType<typeof useTranslations> }) {
  const statusLabel: Record<string, string> = {
    enterprise: t('status_enterprise'),
    live:       t('status_live'),
    personal:   t('status_personal'),
  };

  return (
    <SectionWrapper>
      <div className="group bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 h-full flex flex-col">
        {/* Icon banner */}
        <div className="relative bg-gradient-to-br from-blue-600 to-violet-700 h-36 flex items-center justify-center text-white overflow-hidden">
          {iconMap[project.icon]}

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-slate-900/85 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300">
            <span className="text-white/60 text-xs uppercase tracking-widest">{statusLabel[project.status]}</span>
            <div className="flex gap-2">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 text-white rounded-full text-xs font-semibold hover:bg-blue-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
                  <ExternalLink size={12} /> {t('view_live')}
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 text-white rounded-full text-xs font-semibold hover:bg-blue-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
                  <Github size={12} /> {t('view_github')}
                </a>
              )}
              {project.status === 'enterprise' && (
                <span className="flex items-center gap-1.5 px-4 py-1.5 bg-white/20 text-white rounded-full text-xs font-semibold">
                  <Lock size={12} /> {t('confidential')}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100">{project.title}</h3>
          <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold mt-0.5 mb-3">{project.type}</p>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4 flex-1">{project.description}</p>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => <TechTag key={t} label={t} />)}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

export function ProjectsSection() {
  const t = useTranslations('projects');
  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-6">
        <SectionWrapper>
          <SectionHeader title={t('title')} subtitle={t('subtitle')} />
        </SectionWrapper>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p) => <ProjectCard key={p.id} project={p} t={t} />)}
        </div>
      </div>
    </section>
  );
}
