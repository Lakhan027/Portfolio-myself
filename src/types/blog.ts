export interface BlogFrontmatter {
  title: string;
  date: string;
  description: string;
  tags: string[];
  draft?: boolean;
}

export interface BlogPost {
  slug: string;
  frontmatter: BlogFrontmatter;
  readingTime: number;
}
