import type { MetadataRoute } from 'next';

const baseUrl = 'https://c77799.com.cn';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const languages = {
    en: `${baseUrl}/en`,
    zh: `${baseUrl}/zh`,
    'x-default': `${baseUrl}/en`,
  };

  return [
    {
      url: `${baseUrl}/en`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
      alternates: { languages },
    },
    {
      url: `${baseUrl}/zh`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: { languages },
    },
  ];
}
