import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { ScrollToTop } from '@/components/ui/ScrollToTop';
import { ChatWidget } from '@/components/chat/ChatWidget';
import '@/app/globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://lakhan-sharma.dev'),
  title: { default: 'Lakhan Sharma — Full Stack Engineer', template: '%s | Lakhan Sharma' },
  description: 'Full Stack Software Engineer with 2.6+ years building scalable web apps. React, Next.js, Node.js, PostgreSQL, payment integrations & real-time systems.',
  keywords: ['Lakhan Sharma', 'Full Stack Developer', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Software Engineer', 'Jaipur', 'India'],
  authors: [{ name: 'Lakhan Sharma' }],
  openGraph: {
    title: 'Lakhan Sharma — Full Stack Engineer',
    description: '2.6+ years building production apps serving 10,000+ users.',
    images: ['/myself.jpeg'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lakhan Sharma — Full Stack Engineer',
    description: 'Full Stack Engineer · React · Next.js · Node.js · Jaipur, India',
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as 'en' | 'hi')) notFound();

  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning className={inter.variable}>
      <body className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <NextIntlClientProvider messages={messages}>
            {/* Skip navigation */}
            <a href="#about" className="skip-nav">
              Skip to main content
            </a>

            <ScrollProgress />
            {children}
            <ScrollToTop />
            <ChatWidget />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
