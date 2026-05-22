import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SectionWrapper } from '@/components/ui/SectionWrapper';

export function SummarySection() {
  const t = useTranslations('summary');
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionWrapper>
          <SectionHeader title={t('title')} />
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-center max-w-3xl mx-auto text-base">
            {t('body')}
          </p>
        </SectionWrapper>
      </div>
    </section>
  );
}
