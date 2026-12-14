import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDir = path.join(process.cwd(), 'src/content/blog');

export interface BlogPostMeta {
  title: string;
  date: string;
  /** Set when a published post changes in a way readers should know about. */
  updated?: string;
  excerpt: string;
  author: string;
  tags: string[];
  slug: string;
  coverImage?: string;
  coverImageAlt?: string;
  hero?: 'llm-arena-race';
}

export function getSortedPostsData(): BlogPostMeta[] {
  if (!fs.existsSync(contentDir)) {
    return [];
  }

  const fileNames = fs.readdirSync(contentDir);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, '');
      const fullPath = path.join(contentDir, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');

      const matterResult = matter(fileContents);

      return {
        slug,
        ...(matterResult.data as Omit<BlogPostMeta, 'slug'>),
      };
    });

  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}

export function getPostData(slug: string) {
  const fullPath = path.join(contentDir, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) {
    return null;
  }
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const matterResult = matter(fileContents);

  return {
    slug,
    content: matterResult.content,
    ...(matterResult.data as Omit<BlogPostMeta, 'slug'>),
  };
}
