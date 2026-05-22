import { Monitor, Server, Database, CreditCard } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { services } from '@/lib/data/services';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import type { Service } from '@/types/portfolio';

const cardGradients: Record<string, string> = {
  Monitor:    'from-blue-500 to-blue-600',
  Server:     'from-blue-600 to-indigo-600',
  Database:   'from-indigo-500 to-violet-600',
  CreditCard: 'from-violet-600 to-violet-700',
};

const numberColors: Record<string, string> = {
  Monitor:    'text-blue-100 dark:text-blue-900/60',
  Server:     'text-indigo-100 dark:text-indigo-900/60',
  Database:   'text-violet-100 dark:text-violet-900/60',
  CreditCard: 'text-violet-100 dark:text-violet-900/60',
};

const iconMap: Record<string, React.ReactNode> = {
  Monitor:    <Monitor    size={24} className="text-white" />,
  Server:     <Server     size={24} className="text-white" />,
  Database:   <Database   size={24} className="text-white" />,
  CreditCard: <CreditCard size={24} className="text-white" />,
};

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const gradient = cardGradients[service.icon] ?? 'from-blue-500 to-violet-600';
  const numColor  = numberColors[service.icon] ?? 'text-blue-100';
  const num       = String(index + 1).padStart(2, '0');

  return (
    <SectionWrapper delay={index * 0.1}>
      <div className="group relative rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-800/60 p-7 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 overflow-hidden h-full">

        {/* Top accent line */}
        <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-2xl`} />

        {/* Faint number watermark */}
        <span className={`absolute top-4 right-5 text-7xl font-black select-none pointer-events-none ${numColor}`}>
          {num}
        </span>

        {/* Icon */}
        <div className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-md mb-5`}>
          {iconMap[service.icon]}
        </div>

        <h3 className="font-extrabold text-base text-slate-900 dark:text-slate-100 mb-2">
          {service.title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-5">
          {service.description}
        </p>

        <ul className="space-y-2">
          {service.items.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-300">
              <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${gradient} shrink-0`} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </SectionWrapper>
  );
}

export function ServicesSection() {
  const t = useTranslations('services');
  return (
    <section id="services" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-6">
        <SectionWrapper>
          <SectionHeader title={t('title')} subtitle={t('subtitle')} />
        </SectionWrapper>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
        </div>
      </div>
    </section>
  );
}
