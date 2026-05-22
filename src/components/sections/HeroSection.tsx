import Image from 'next/image';
import { Mail, Phone, Download, Briefcase } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { personalInfo } from '@/lib/data/personal';
import { LinkButton } from '@/components/ui/Button';
import { TypingEffect } from '@/components/ui/TypingEffect';

export function HeroSection() {
  const t = useTranslations('hero');

  return (
    <section id="about" className="min-h-screen flex items-center pt-16">
      <div className="max-w-6xl mx-auto px-6 py-20 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-14">

          {/* Profile image */}
          <div className="flex-shrink-0">
            <div className="relative w-60 h-60 lg:w-72 lg:h-72 rounded-full overflow-hidden border-4 border-blue-100 dark:border-blue-900/50 shadow-xl">
              <Image
                src="/myself.jpeg"
                alt="Lakhan Sharma"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 240px, 288px"
              />
            </div>
          </div>

          {/* Text */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {t('badge_current')}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-400">
                {t('badge_open')}
              </span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-slate-100 mb-2">
              <TypingEffect text={personalInfo.name} speed={80} delay={400} />
            </h1>

            <p className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-4">
              {t('subtitle')}
            </p>

            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-7 max-w-lg mx-auto lg:mx-0">
              {t('description')}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-6">
              <LinkButton href="#contact">
                <Mail size={16} /> {t('cta_contact')}
              </LinkButton>
              <LinkButton href="#experience" variant="secondary">
                <Briefcase size={16} /> {t('cta_experience')}
              </LinkButton>
              <LinkButton href="/Lakhan_Sharma_Resume.pdf" download variant="outline">
                <Download size={16} /> {t('cta_cv')}
              </LinkButton>
            </div>

            {/* Quick contact */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-5 text-sm text-slate-500 dark:text-slate-400">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <Mail size={14} /> {personalInfo.email}
              </a>
              <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className="flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <Phone size={14} /> {personalInfo.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
