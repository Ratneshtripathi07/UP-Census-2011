import { getAllSlugs } from '../data/districts';

export default function sitemap() {
  const baseUrl = 'https://up-census-2011.vercel.app';
  const slugs = getAllSlugs();

  const districtUrls = slugs.map((slug) => ({
    url: `${baseUrl}/district/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    ...districtUrls,
  ];
}
