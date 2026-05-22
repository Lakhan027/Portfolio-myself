import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { education } from '@/lib/data/personal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SectionWrapper } from '@/components/ui/SectionWrapper';

export function EducationSection() {
  const t = useTranslations('education');

  return (
    <section id="education" className="py-24 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900/60 dark:to-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <SectionWrapper>
          <SectionHeader title={t('title')} subtitle={t('subtitle')} />
        </SectionWrapper>

        <SectionWrapper delay={0.15}>
          <div className="max-w-4xl mx-auto">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-500/10 dark:shadow-blue-500/5 border border-slate-200/80 dark:border-slate-700/60">

              {/* Card layout: colored left panel + white right panel */}
              <div className="flex flex-col lg:flex-row">

                {/* ── Left gradient panel ── */}
                <div className="relative lg:w-64 bg-gradient-to-br from-blue-600 via-blue-700 to-violet-700 p-8 flex flex-col items-center justify-center text-white shrink-0">
                  {/* decorative circle */}
                  <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10" />
                  <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-white/10" />

                  <div className="relative z-10 flex flex-col items-center gap-4">
                    <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg border border-white/30">
                      <GraduationCap size={38} className="text-white" />
                    </div>

                    <div className="text-center">
                      <p className="text-blue-100 text-xs font-semibold uppercase tracking-widest mb-1">CGPA</p>
                      <p className="text-4xl font-black text-white">{education.cgpa}</p>
                      <p className="text-blue-200 text-sm font-medium">out of 10</p>
                    </div>

                    <div className="flex items-center gap-1.5 bg-white/20 rounded-full px-3 py-1 text-xs font-semibold text-white border border-white/30">
                      <Award size={11} />
                      Distinction
                    </div>
                  </div>
                </div>

                {/* ── Right content panel ── */}
                <div className="flex-1 bg-white dark:bg-slate-800/80 p-8 lg:p-10">
                  {/* Header row */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 leading-tight">
                        {education.degree}
                      </h3>
                      <p className="text-blue-600 dark:text-blue-400 font-bold text-lg mt-0.5">
                        {education.field}
                      </p>
                    </div>
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700/60 rounded-full px-3 py-1 shrink-0">
                      <Calendar size={13} />
                      {education.startYear} – {education.endYear}
                    </span>
                  </div>

                  {/* Specialization badge */}
                  <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800/50 rounded-full px-4 py-1.5 mb-6">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                    <span className="text-sm font-semibold text-blue-700 dark:text-blue-300">
                      {t('specialization_label')}: {education.specialization}
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-slate-100 dark:border-slate-700/60 mb-6" />

                  {/* Institution info */}
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-violet-50 dark:bg-violet-900/30 flex items-center justify-center shrink-0 mt-0.5">
                        <MapPin size={14} className="text-violet-600 dark:text-violet-400" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Institution</p>
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{education.institution}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center shrink-0 mt-0.5">
                        <GraduationCap size={14} className="text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Affiliated University</p>
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{education.affiliatedUniversity}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SectionWrapper>
      </div>
    </section>
  );
}
