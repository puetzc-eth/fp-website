'use client';

import { useTranslations } from 'next-intl';

export default function HomePage() {
  const t = useTranslations();

  return (
    <main className="main">
      <section className="hero">
        <h1 className="hero-title">{t('home.title')}</h1>
        <p className="hero-subtitle">{t('home.subtitle')}</p>
        <p className="hero-university">{t('home.university')}</p>
      </section>

      <section className="intro">
        <p>{t('home.intro')}</p>
      </section>
    </main>
  );
}
