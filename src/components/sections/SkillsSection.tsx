import { Monitor, Server, Database, Shield, Zap, Wrench } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { skillCategories } from '@/lib/data/skills';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { SkillBar } from '@/components/ui/SkillBar';
import type { SkillCategory } from '@/types/portfolio';

const iconMap: Record<string, React.ReactNode> = {
  Monitor:  <Monitor  size={22} />,
  Server:   <Server   size={22} />,
  Database: <Database size={22} />,
  Shield:   <Shield   size={22} />,
  Zap:      <Zap      size={22} />,
  Wrench:   <Wrench   size={22} />,
};

function SkillCategoryCard({ category }: { category: SkillCategory }) {
  return (
    <SectionWrapper>
      <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 h-full">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
            {iconMap[category.icon]}
          </div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">{category.title}</h3>
        </div>
        <div className="space-y-3.5">
          {category.skills.map((skill, i) => (
            <SkillBar key={skill.label} label={skill.label} percentage={skill.percentage} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

export function SkillsSection() {
  const t = useTranslations('skills');
  return (
    <section id="skills" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-6">
        <SectionWrapper>
          <SectionHeader title={t('title')} subtitle={t('subtitle')} />
        </SectionWrapper>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat) => <SkillCategoryCard key={cat.id} category={cat} />)}
        </div>
      </div>
    </section>
  );
}
