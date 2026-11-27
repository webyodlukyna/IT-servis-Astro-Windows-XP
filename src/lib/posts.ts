const modules = import.meta.glob('../content/blog/*.md', { eager: true }) as Record<string, any>;

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: Date;
  tags: string[];
  Content: any;
}

export const posts: Post[] = Object.entries(modules)
  .filter(([, mod]) => !mod.frontmatter.draft)
  .map(([path, mod]) => ({
    slug: path.split('/').pop()!.replace(/\.md$/, ''),
    title: mod.frontmatter.title,
    description: mod.frontmatter.description,
    date: new Date(mod.frontmatter.date),
    tags: mod.frontmatter.tags ?? [],
    Content: mod.Content,
  }))
  .sort((a, b) => b.date.getTime() - a.date.getTime());
