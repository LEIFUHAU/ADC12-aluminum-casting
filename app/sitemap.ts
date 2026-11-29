import type { MetadataRoute } from 'next';

const baseUrl = 'https://c77799.com.cn';

const capabilityPages: Array<{ slug: string; priority: number }> = [
  { slug: 'die-casting', priority: 0.85 },
  { slug: 'cnc-machining', priority: 0.8 },
  { slug: 'surface-finishing', priority: 0.8 },
  { slug: 'quality', priority: 0.75 },
  { slug: 'factory', priority: 0.75 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const homeLanguages = {
    en: `${baseUrl}/en`,
    zh: `${baseUrl}/zh`,
    'x-default': `${baseUrl}/en`,
  };

  const home: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/en`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
      alternates: { languages: homeLanguages },
    },
    {
      url: `${baseUrl}/zh`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: { languages: homeLanguages },
    },
  ];

  const capabilities: MetadataRoute.Sitemap = capabilityPages.flatMap(({ slug, priority }) => {
    const languages = {
      en: `${baseUrl}/en/capabilities/${slug}`,
      zh: `${baseUrl}/zh/capabilities/${slug}`,
      'x-default': `${baseUrl}/en/capabilities/${slug}`,
    };

    return [
      {
        url: languages.en,
        lastModified,
        changeFrequency: 'monthly' as const,
        priority,
        alternates: { languages },
      },
      {
        url: languages.zh,
        lastModified,
        changeFrequency: 'monthly' as const,
        priority,
        alternates: { languages },
      },
    ];
  });

  return [...home, ...capabilities];
}
