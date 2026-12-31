import type { MetadataRoute } from 'next';
import { getSortedPostsData } from '@/lib/blog';
import { absoluteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getSortedPostsData();
  const postUpdates = posts.map((post) => post.updated ?? post.date).sort();

  // Only list lastModified where a real date exists. Stamping every page with
  // the build time teaches search engines to ignore the field.
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), changeFrequency: 'weekly', priority: 1 },
    { url: absoluteUrl('/blueprints'), changeFrequency: 'weekly', priority: 0.9 },
    { url: absoluteUrl('/desktop-app'), changeFrequency: 'monthly', priority: 0.8 },
    { url: absoluteUrl('/why'), changeFrequency: 'monthly', priority: 0.8 },
    {
      url: absoluteUrl('/use-cases/finance'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/use-cases/science'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/use-cases/ai-worker'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/blog'),
      lastModified: postUpdates.at(-1),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    { url: absoluteUrl('/privacy'), changeFrequency: 'yearly', priority: 0.4 },
    { url: absoluteUrl('/terms'), changeFrequency: 'yearly', priority: 0.4 },
  ];

  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: post.updated ?? post.date,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticRoutes, ...blogRoutes];
}
