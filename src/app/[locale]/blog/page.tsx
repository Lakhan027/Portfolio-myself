import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock, Tag } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { getBlogPosts } from '@/lib/blog';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Thoughts on engineering, architecture, and lessons from production.',
};

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  await params;
  const t     = await getTranslations('blog');
  const posts = getBlogPosts();

  return (
    <>
      <Header />
      <main className="pt-28 pb-20 min-h-screen">
        <div className="max-w-3xl mx-auto px-6">
          <div className="mb-12">
            <h1 className="text-4xl font-extrabold text-slate-900 dark:text-slate-100">{t('title')}</h1>
            <p className="mt-3 text-slate-500 dark:text-slate-400">{t('subtitle')}</p>
          </div>

          {posts.length === 0 ? (
            <p className="text-slate-500 dark:text-slate-400">{t('empty')}</p>
          ) : (
            <div className="space-y-6">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="group bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-7 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mb-3">
                    <time dateTime={post.frontmatter.date}>
                      {new Date(post.frontmatter.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </time>
                    <span>·</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {post.readingTime} {t('min_read')}</span>
                  </div>

                  <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {post.frontmatter.title}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4">{post.frontmatter.description}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {post.frontmatter.tags.map((tag) => (
                        <span key={tag} className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800/50">
                          <Tag size={10} /> {tag}
                        </span>
                      ))}
                    </div>
                    <Link href={`/blog/${post.slug}`} className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:gap-2.5 transition-all">
                      {t('read_more')} <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
