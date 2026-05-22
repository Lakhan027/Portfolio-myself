import { Quote, UserCircle2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { testimonials } from '@/lib/data/testimonials';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SectionWrapper } from '@/components/ui/SectionWrapper';

export function TestimonialsSection() {
  const t = useTranslations('testimonials');
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-6">
        <SectionWrapper>
          <SectionHeader title={t('title')} subtitle={t('subtitle')} />
        </SectionWrapper>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <SectionWrapper key={item.id}>
              <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-7 h-full flex flex-col hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                <Quote size={24} className="text-blue-600/30 dark:text-blue-400/30 mb-4" />
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic flex-1 mb-6">
                  {item.text}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-violet-700 flex items-center justify-center text-white shrink-0">
                    <UserCircle2 size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-slate-900 dark:text-slate-100">{item.authorName}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.company}</p>
                  </div>
                </div>
              </div>
            </SectionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
