import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import type { BlogPost } from '@/types/blog';

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');

export function getBlogPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((filename) => {
      const slug = filename.replace(/\.mdx$/, '');
      const raw  = fs.readFileSync(path.join(BLOG_DIR, filename), 'utf8');
      const { data, content } = matter(raw);
      const { minutes } = readingTime(content);

      return {
        slug,
        frontmatter: {
          title:       data.title       as string,
          date:        data.date        as string,
          description: data.description as string,
          tags:        (data.tags       as string[]) ?? [],
          draft:       data.draft       as boolean | undefined,
        },
        readingTime: Math.ceil(minutes),
      };
    })
    .filter((p) => !p.frontmatter.draft)
    .sort((a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime());
}

export function getBlogPost(slug: string) {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(raw);
  const { minutes } = readingTime(content);

  return {
    slug,
    frontmatter: {
      title:       data.title       as string,
      date:        data.date        as string,
      description: data.description as string,
      tags:        (data.tags       as string[]) ?? [],
    },
    readingTime: Math.ceil(minutes),
    content,
  };
}
