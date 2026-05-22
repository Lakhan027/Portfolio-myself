import { useTranslations } from 'next-intl';
import { experiences } from '@/lib/data/experience';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { TechTag } from '@/components/ui/TechTag';
import type { ExperienceItem } from '@/types/portfolio';

function ExperienceCard({ item }: { item: ExperienceItem }) {
  return (
    <SectionWrapper>
      <div className="relative pl-8 before:absolute before:left-3 before:top-0 before:bottom-0 before:w-px before:bg-slate-200 dark:before:bg-slate-700">
        {/* Timeline dot */}
        <div className="absolute left-0.5 top-1.5 w-5 h-5 rounded-full bg-blue-600 border-2 border-white dark:border-slate-900 shadow-sm" />

        <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 mb-6 hover:shadow-md transition-shadow">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100">{item.company}, {item.location}</h3>
              <p className="text-blue-600 dark:text-blue-400 text-sm font-semibold mt-0.5">
                {item.projectTitle} — {item.projectType}
              </p>
            </div>
            <span className="shrink-0 px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-semibold border border-blue-100 dark:border-blue-800/50 whitespace-nowrap">
              {item.duration}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {item.tech.map((t) => <TechTag key={t} label={t} />)}
          </div>

          <ul className="space-y-2">
            {item.achievements.map((a, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <span className="text-blue-600 dark:text-blue-400 mt-0.5 shrink-0 font-bold">▸</span>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionWrapper>
  );
}

export function ExperienceSection() {
  const t = useTranslations('experience');
  return (
    <section id="experience" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionWrapper>
          <SectionHeader title={t('title')} subtitle={t('subtitle')} />
        </SectionWrapper>
        <div className="max-w-3xl mx-auto">
          {experiences.map((exp) => <ExperienceCard key={exp.id} item={exp} />)}
        </div>
      </div>
    </section>
  );
}
