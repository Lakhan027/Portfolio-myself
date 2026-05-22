import { Mail, MessageCircle, Linkedin, Github, Twitter } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { personalInfo } from '@/lib/data/personal';

export function Footer() {
  const t = useTranslations('footer');

  const links = [
    { href: `mailto:${personalInfo.email}`, icon: <Mail size={16} />,        label: 'Email Me' },
    { href: personalInfo.whatsapp,          icon: <MessageCircle size={16} />, label: 'WhatsApp' },
    { href: personalInfo.linkedin,          icon: <Linkedin size={16} />,     label: 'LinkedIn' },
    { href: personalInfo.github,            icon: <Github size={16} />,       label: 'GitHub' },
    { href: personalInfo.twitter,           icon: <Twitter size={16} />,      label: 'X / Twitter' },
  ];

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 py-16 text-center" id="footer">
      <div className="max-w-xl mx-auto px-6">
        <h3 className="text-2xl font-bold text-white mb-3">{t('tagline')}</h3>
        <p className="text-slate-400 mb-8 leading-relaxed">{t('description')}</p>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {links.map(({ href, icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl border border-white/15 text-white text-sm font-medium hover:bg-white/10 hover:border-white/25 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400 focus-visible:outline-offset-2"
            >
              {icon} {label}
            </a>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6 text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} {t('copyright')}
        </div>
      </div>
    </footer>
  );
}
