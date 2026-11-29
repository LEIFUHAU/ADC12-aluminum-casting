import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { routing } from '@/i18n/routing';

const siteUrl = 'https://c77799.com.cn';
const SLUGS = ['die-casting', 'cnc-machining', 'surface-finishing', 'quality', 'factory'] as const;

type Slug = (typeof SLUGS)[number];

type CapabilitySection = { heading: string; body?: string; items?: string[] };

type CapabilityPage = {
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: CapabilitySection[];
  cta: string;
};

function pagePath(locale: string, slug: string) {
  return `/${locale}/capabilities/${slug}`;
}

async function getPage(locale: string, slug: string): Promise<CapabilityPage | null> {
  try {
    const messages: any = (await import(`@/messages/${locale}.json`)).default;
    return messages?.capabilitiesPages?.[slug] ?? null;
  } catch {
    return null;
  }
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => SLUGS.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!routing.locales.includes(locale as any) || !SLUGS.includes(slug as Slug)) return {};
  const page = await getPage(locale, slug);
  if (!page) return {};

  const path = pagePath(locale, slug);

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: path,
      languages: {
        en: pagePath('en', slug),
        'zh-CN': pagePath('zh', slug),
        'x-default': pagePath('en', slug),
      },
    },
    openGraph: {
      type: 'website',
      title: page.title,
      description: page.description,
      url: `${siteUrl}${path}`,
      siteName: 'Foshan Hongmingrui Precision Casting',
      locale: locale === 'zh' ? 'zh_CN' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
    },
  };
}

export default async function CapabilityDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!routing.locales.includes(locale as any) || !SLUGS.includes(slug as Slug)) notFound();

  const page = await getPage(locale, slug);
  if (!page) notFound();

  const lang = locale === 'zh' ? 'zh-CN' : 'en';
  const path = pagePath(locale, slug);
  const pageUrl = `${siteUrl}${path}`;
  const homeLabel = locale === 'zh' ? '首页' : 'Home';
  const sectionLabel = locale === 'zh' ? '能力' : 'Capabilities';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: page.title,
        description: page.description,
        inLanguage: lang,
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#organization` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: homeLabel, item: `${siteUrl}/${locale}` },
          { '@type': 'ListItem', position: 2, name: sectionLabel, item: `${siteUrl}/${locale}#capabilities` },
          { '@type': 'ListItem', position: 3, name: page.h1, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <main className="page-shell">
      <Navigation subPath={path} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="section" style={{ paddingTop: 150 }}>
        <p className="eyebrow">{sectionLabel}</p>
        <h1 style={{ margin: '0 0 26px', fontSize: 58, lineHeight: 1.05 }}>{page.h1}</h1>
        <p style={{ maxWidth: 720, color: '#657176', fontSize: 15, lineHeight: 1.8 }}>{page.intro}</p>
        <div style={{ marginTop: 36 }}>
          <a href={`/${locale}#contact`} className="button-primary">
            {page.cta}
            <span className="button-arrow">→</span>
          </a>
        </div>
      </section>

      {page.sections.map((section) => (
        <section className="section" key={section.heading} style={{ paddingTop: 0 }}>
          <h2 style={{ margin: '0 0 22px', fontSize: 34, lineHeight: 1.15 }}>{section.heading}</h2>
          {section.body && (
            <p style={{ maxWidth: 760, color: '#657176', fontSize: 14, lineHeight: 1.85 }}>{section.body}</p>
          )}
          {section.items && (
            <ul style={{ maxWidth: 760, margin: '22px 0 0', padding: 0, listStyle: 'none' }}>
              {section.items.map((item) => (
                <li
                  key={item}
                  style={{
                    padding: '14px 0',
                    borderTop: '1px solid rgba(20,30,32,.12)',
                    fontSize: 14,
                    lineHeight: 1.6,
                  }}
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <Contact />
      <Footer />
    </main>
  );
}
