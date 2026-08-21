import { getAllDistricts } from '../data/districts';
import { siteConfig } from '../data/seoKeywords';

export default function sitemap() {
  const baseUrl = siteConfig.url.replace(/\/$/, '');
  const districts = getAllDistricts();

  const districtUrls = districts.map((district) => ({
    url: `${baseUrl}/district/${district.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: district.hasPdf ? 0.9 : 0.85,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    ...districtUrls,
  ];
}
