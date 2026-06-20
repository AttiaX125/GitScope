import { MetadataRoute } from 'next';

const FEATURED = ['torvalds', 'gaearon', 'sindresorhus', 'yyx990803', 'antfu', 'wesbos', 'Rich-Harris', 'tj', 'addyosmani'];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://gitscope.dev';
  const now = new Date();

  return [
    { url: base, lastModified: now, changeFrequency: 'daily', priority: 1 },
    ...FEATURED.map(u => ({
      url: `${base}/user/${u}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ];
}
