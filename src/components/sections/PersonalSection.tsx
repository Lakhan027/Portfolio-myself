import { Languages, Flag, CalendarDays, Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { personalInfo } from '@/lib/data/personal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SectionWrapper } from '@/components/ui/SectionWrapper';

const cards = [
  { key: 'languages',   icon: Languages,    gradient: 'from-blue-500 to-blue-600' },
  { key: 'nationality', icon: Flag,          gradient: 'from-blue-600 to-indigo-600' },
  { key: 'dob',         icon: CalendarDays,  gradient: 'from-indigo-500 to-violet-600' },
  { key: 'phone',       icon: Phone,         gradient: 'from-violet-600 to-violet-700' },
];

export function PersonalSection() {
  const t = useTranslations('personal');

  const values: Record<string, string> = {
    languages:   personalInfo.languages.join(', '),
    nationality: personalInfo.nationality,
    dob:         personalInfo.dob,
    phone:       personalInfo.phone,
  };

  return (
    <section className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <SectionWrapper>
          <SectionHeader title={t('title')} />
        </SectionWrapper>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 max-w-4xl mx-auto">
          {cards.map(({ key, icon: Icon, gradient }, i) => (
            <SectionWrapper key={key} delay={i * 0.08}>
              <div className="group relative rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-800/60 p-6 text-center hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 overflow-hidden">
                {/* Decorative orb */}
                <div className={`absolute -top-6 -right-6 w-20 h-20 rounded-full bg-gradient-to-br ${gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-300`} />

                {/* Icon */}
                <div className={`relative mx-auto mb-4 w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-md`}>
                  <Icon size={24} className="text-white" />
                </div>

                <p className="text-[10px] font-bold uppercase tracking-widest mb-2 text-slate-400 dark:text-slate-500">
                  {t(key)}
                </p>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-100 leading-snug">
                  {values[key]}
                </p>
              </div>
            </SectionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
