import { getTranslations } from 'next-intl/server';
import { experiences as staticExperiences } from '@/lib/data/experience';
import { prisma } from '@/lib/prisma';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { TechTag } from '@/components/ui/TechTag';
import type { ExperienceItem } from '@/types/portfolio';

// ── Static card (existing design) ────────────────────────────────────────────
function StaticExperienceCard({ item }: { item: ExperienceItem }) {
  return (
    <SectionWrapper>
      <div className="relative pl-8 before:absolute before:left-3 before:top-0 before:bottom-0 before:w-px before:bg-slate-200 dark:before:bg-slate-700">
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

// ── DB card ───────────────────────────────────────────────────────────────────
type DbExperience = {
  id: number;
  company: string;
  role: string;
  location: string;
  period: string;
  current: boolean;
  description: string;
  stack: string[];
  highlights: string[];
};

function DbExperienceCard({ item }: { item: DbExperience }) {
  return (
    <SectionWrapper>
      <div className="relative pl-8 before:absolute before:left-3 before:top-0 before:bottom-0 before:w-px before:bg-slate-200 dark:before:bg-slate-700">
        <div className={`absolute left-0.5 top-1.5 w-5 h-5 rounded-full border-2 border-white dark:border-slate-900 shadow-sm ${item.current ? 'bg-blue-600' : 'bg-slate-400'}`} />
        <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 mb-6 hover:shadow-md transition-shadow">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100">
                {item.company}{item.location ? `, ${item.location}` : ''}
              </h3>
              <p className="text-blue-600 dark:text-blue-400 text-sm font-semibold mt-0.5">{item.role}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {item.current && (
                <span className="px-2.5 py-1 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-full text-xs font-semibold border border-green-100 dark:border-green-800/50">
                  Current
                </span>
              )}
              <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-semibold border border-blue-100 dark:border-blue-800/50 whitespace-nowrap">
                {item.period}
              </span>
            </div>
          </div>

          {item.stack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {item.stack.map((s) => <TechTag key={s} label={s} />)}
            </div>
          )}

          {item.highlights.length > 0 && (
            <ul className="space-y-2">
              {item.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  <span className="text-blue-600 dark:text-blue-400 mt-0.5 shrink-0 font-bold">▸</span>
                  {h}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
}

// ── Main section ─────────────────────────────────────────────────────────────
export async function ExperienceSection() {
  const t = await getTranslations('experience');

  let dbExperiences: DbExperience[] = [];
  try {
    dbExperiences = await prisma.experience.findMany({ orderBy: { order: 'asc' } });
  } catch {
    // DB unavailable — static fallback
  }

  const useDb = dbExperiences.length > 0;

  return (
    <section id="experience" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionWrapper>
          <SectionHeader title={t('title')} subtitle={t('subtitle')} />
        </SectionWrapper>
        <div className="max-w-3xl mx-auto">
          {useDb
            ? dbExperiences.map((e) => <DbExperienceCard key={e.id} item={e} />)
            : staticExperiences.map((e) => <StaticExperienceCard key={e.id} item={e} />)
          }
        </div>
      </div>
    </section>
  );
}
