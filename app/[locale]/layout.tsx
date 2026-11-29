import { NextIntlClientProvider } from 'next-intl';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import VisitorTracker from '@/components/VisitorTracker';
import '../globals.css';

const siteUrl = 'https://c77799.com.cn';
const siteName = 'Foshan Hongmingrui Precision Casting';
const ORG_ID = `${siteUrl}/#organization`;
const SITE_ID = `${siteUrl}/#website`;
const OG_IMAGE = `${siteUrl}/images/factory/die-casting-line.jpg`;
// GA4 衡量 ID：在 .env.local / 服务器环境变量 NEXT_PUBLIC_GA_MEASUREMENT_ID 中配置；留空则不加载统计脚本
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '';

function buildJsonLd(locale: string) {
  const isChinese = locale === 'zh';
  const localePath = isChinese ? '/zh' : '/en';
  const pageUrl = `${siteUrl}${localePath}`;
  const lang = isChinese ? 'zh-CN' : 'en';

  const organization = {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: siteName,
    alternateName: '佛山泓明锐精密压铸',
    url: `${siteUrl}/`,
    logo: { '@type': 'ImageObject', url: OG_IMAGE },
    telephone: '+86-134-3168-1201',
    email: 'longwenqi7799@gmail.com',
    description:
      'ADC12 aluminum die casting OEM/ODM manufacturer in Foshan, China. 6,000 m² workshop, 20+ years experience, ISO 9001.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Foshan',
      addressRegion: 'Guangdong',
      addressCountry: 'CN',
    },
    areaServed: 'Worldwide',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: '+86-134-3168-1201',
        email: 'longwenqi7799@gmail.com',
        availableLanguage: ['en', 'zh'],
        url: 'https://wa.me/8618965869753',
      },
    ],
    sameAs: ['https://wa.me/8618965869753'],
  };

  const website = {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: `${siteUrl}/`,
    name: siteName,
    publisher: { '@id': ORG_ID },
    inLanguage: lang,
  };

  const webpage = {
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: isChinese
      ? 'ADC12 铝合金压铸厂家 | 来图定制 · 佛山泓明锐'
      : 'ADC12 Aluminum Die Casting Manufacturer in China | Custom Parts',
    inLanguage: lang,
    isPartOf: { '@id': SITE_ID },
    about: { '@id': ORG_ID },
    primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE },
  };

  return { '@context': 'https://schema.org', '@graph': [organization, website, webpage] };
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isChinese = locale === 'zh';
  const localePath = isChinese ? '/zh' : '/en';

  const pageTitle = isChinese
    ? 'ADC12 铝合金压铸厂家 | 来图定制 · 佛山泓明锐'
    : 'ADC12 Aluminum Die Casting Manufacturer in China | Custom Parts';
  const pageDescription = isChinese
    ? '佛山泓明锐专注 ADC12 铝合金压铸，按 3D 图纸定制，6000㎡ 标准化车间、20 余年压铸经验、ISO 9001，含机加工与检测。来图即报价。'
    : 'Custom ADC12 aluminum die castings made from your 3D drawings. 6,000 m² factory in Foshan, 20+ years experience, ISO 9001, machining and inspection support.';

  return {
    metadataBase: new URL(siteUrl),
    title: pageTitle,
    description: pageDescription,
    robots: { index: true, follow: true },
    alternates: {
      canonical: localePath,
      languages: {
        en: '/en',
        'zh-CN': '/zh',
        'x-default': '/en',
      },
    },
    openGraph: {
      type: 'website',
      siteName,
      title: pageTitle,
      description: pageDescription,
      url: `${siteUrl}${localePath}`,
      images: [{ url: OG_IMAGE, alt: 'ADC12 aluminum die casting production line' }],
      locale: isChinese ? 'zh_CN' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: [OG_IMAGE],
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  let messages;
  try {
    messages = (await import(`@/messages/${locale}.json`)).default;
  } catch (error) {
    notFound();
  }

  return (
    <html lang={locale}>
      <body>
        {GA_MEASUREMENT_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: true });`,
              }}
            />
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(locale)) }}
        />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <VisitorTracker />
          {children}
          <FloatingWhatsApp />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
