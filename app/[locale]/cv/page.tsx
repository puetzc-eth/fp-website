'use client';

import { useTranslations } from 'next-intl';

export default function CVPage() {
  const t = useTranslations();

  return (
    <main className="main">
      <section className="page-header">
        <h1 className="page-title">{t('cv.title')}</h1>
      </section>

      <section className="cv-section">
        <h2 className="cv-section-title">{t('cv.education')}</h2>
        <div className="cv-item">
          <h3>RWTH Aachen</h3>
          <p>{t('cv.student')}</p>
        </div>
      </section>

      <section className="cv-section">
        <h2 className="cv-section-title">{t('cv.experience')}</h2>
        <div className="placeholder-message">
          <p>{t('projects.comingSoon')}</p>
        </div>
      </section>

      <section className="cv-section">
        <h2 className="cv-section-title">{t('cv.skills')}</h2>
        <div className="placeholder-message">
          <p>{t('projects.comingSoon')}</p>
        </div>
      </section>
    </main>
  );
}
