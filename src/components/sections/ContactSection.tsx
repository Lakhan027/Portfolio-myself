import { Mail, Phone, Linkedin, MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { personalInfo } from '@/lib/data/personal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { ContactForm } from '@/components/ui/ContactForm';

export function ContactSection() {
  const t = useTranslations('contact');

  const contactDetails = [
    { icon: <Mail     size={16} />, label: t('label_email'),    value: personalInfo.email,    href: `mailto:${personalInfo.email}` },
    { icon: <Phone    size={16} />, label: t('label_phone'),    value: personalInfo.phone,    href: personalInfo.whatsapp },
    { icon: <Linkedin size={16} />, label: t('label_linkedin'), value: 'lakhan-sharma-2897841ba', href: personalInfo.linkedin },
    { icon: <MapPin   size={16} />, label: t('label_location'), value: personalInfo.location, href: undefined },
  ];

  return (
    <section id="contact" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionWrapper>
          <SectionHeader title={t('title')} subtitle={t('subtitle')} />
        </SectionWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Info panel */}
          <SectionWrapper delay={0.1}>
            <div className="bg-gradient-to-br from-slate-800 to-blue-900 rounded-2xl p-8 text-white h-full">
              <h3 className="font-bold text-lg mb-6">{t('info_title')}</h3>
              <div className="space-y-5">
                {contactDetails.map(({ icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                      {icon}
                    </div>
                    <div>
                      <p className="text-xs text-white/60 mb-0.5">{label}</p>
                      {href ? (
                        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-sm font-medium hover:underline">
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionWrapper>

          {/* Form */}
          <SectionWrapper delay={0.2} className="lg:col-span-2">
            <ContactForm />
          </SectionWrapper>
        </div>
      </div>
    </section>
  );
}
