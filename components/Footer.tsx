'use client';

import { useLocale, useTranslations } from 'next-intl';

const capabilitySlugs = ['die-casting', 'cnc-machining', 'surface-finishing', 'quality', 'factory'] as const;

export default function Footer() {
  const t = useTranslations('landing.footer');
  const nav = useTranslations('landing.nav');
  const cap = useTranslations('capabilitiesPages');
  const locale = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div>
        <a href="#home" className="brand-mark"><strong>ADC12</strong><span>PRECISION CASTING</span></a>
        <p className="footer-description">{t('description')}</p>
      </div>
      <div>
        <p className="footer-column-title">{t('quickLinks')}</p>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href={`/${locale}`}>{nav('home')}</a>
          {capabilitySlugs.map((slug) => (
            <a key={slug} href={`/${locale}/capabilities/${slug}`}>{cap(`${slug}.nav`)}</a>
          ))}
        </nav>
      </div>
      <div>
        <p className="footer-column-title">{t('contact')}</p>
        <nav className="footer-links" aria-label="Contact links">
          <a href="mailto:longwenqi7799@gmail.com">longwenqi7799@gmail.com</a>
          <a href="tel:+8613431681201">+86 134 3168 1201</a>
          <a href="mailto:lfh2484495613@gmail.com">lfh2484495613@gmail.com</a>
          <a href="https://wa.me/8618965869753?text=Hello%2C%20I%20am%20looking%20for%20an%20ADC12%20aluminum%20die%20casting%20supplier%20in%20China." target="_blank" rel="noopener noreferrer">WhatsApp: +86 189 6586 9753</a>
        </nav>
      </div>
      <div className="footer-bottom"><span>© {year} ADC12 Precision Casting</span><a href="#home">{t('backToTop')} ↑</a></div>
    </footer>
  );
}
