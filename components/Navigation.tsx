'use client';

import { Menu, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

export default function Navigation({ subPath }: { subPath?: string } = {}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const locale = useLocale();
  const t = useTranslations('landing.nav');
  // 首页用纯锚点保持页内平滑滚动；内页则回到对应语言首页的对应区块
  const base = subPath ? `/${locale}` : '';
  const links = [
    { label: t('industries'), href: `${base}#industries` },
    { label: t('products'), href: `${base}#products` },
    { label: t('factory'), href: `${base}#factory` },
    { label: t('quality'), href: `${base}#quality` },
    { label: t('contact'), href: `${base}#contact` }
  ];
  const localeHref = `/${locale === 'en' ? 'zh' : 'en'}${subPath ?? ''}`;
  const homeHref = subPath ? `/${locale}` : '#home';
  const quoteHref = `${base}#contact`;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
        <a href={homeHref} className="brand-mark" aria-label="ADC12 Precision Casting home">
          <strong>ADC12</strong><span>PRECISION CASTING</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="language-link" href={localeHref} lang={locale === 'en' ? 'zh' : 'en'}>{t('switch')}</a>
          <a className="header-quote" href={quoteHref}>{t('quote')}</a>
          <button className="menu-toggle" type="button" aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={isMobileMenuOpen} onClick={() => setIsMobileMenuOpen((open) => !open)}>
            {isMobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </header>
      {isMobileMenuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map((link) => <a key={link.href} href={link.href} onClick={() => setIsMobileMenuOpen(false)}>{link.label}</a>)}
          <a className="mobile-quote" href={quoteHref} onClick={() => setIsMobileMenuOpen(false)}>{t('quote')}</a>
        </nav>
      )}
    </>
  );
}
