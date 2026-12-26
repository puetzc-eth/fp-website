import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';

const sections = [
  { id: 'education', items: ['rwth', 'gymnasium'] },
  { id: 'experience', items: ['ehrlWorkingStudent', 'ehrlInternship', 'carpentry', 'schoolInternship'] },
  { id: 'voluntary', items: ['studentCouncil', 'conference'] }
] as const;

const skillGroups = [
  { id: 'languages', items: ['german', 'english', 'latin', 'spanish'] },
  { id: 'cad', items: ['autocad', 'rayon', 'archicad'] },
  { id: 'office', items: ['word', 'excel', 'powerpoint'] },
  { id: 'adobe', items: ['indesign', 'photoshop', 'illustrator'] }
] as const;

export default function CVPage({ params }: PageProps<'/[locale]/cv'>) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('cv');

  return (
    <main className="main">
      <section className="page-header">
        <h1 className="page-title">{t('title')}</h1>
      </section>

      {sections.map((section) => (
        <section key={section.id} className="timeline-section">
          <h2 className="timeline-section-title">{t(`sections.${section.id}`)}</h2>

          <div className="timeline-items">
            {section.items.map((item) => {
              const key = `entries.${item}` as const;
              return (
                <div key={item} className="timeline-item">
                  <div className="timeline-left">
                    <div className="timeline-period">{t(`${key}.period`)}</div>
                    <div className="timeline-location">{t(`${key}.location`)}</div>
                  </div>
                  <div className="timeline-center">
                    <div className="timeline-dot" />
                  </div>
                  <div className="timeline-right">
                    <h3 className="timeline-title">{t(`${key}.title`)}</h3>
                    {t.has(`${key}.subtitle`) && (
                      <p className="timeline-subtitle">{t(`${key}.subtitle`)}</p>
                    )}
                    {t.has(`${key}.description`) && (
                      <p className="timeline-description">{t(`${key}.description`)}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}

      <section className="timeline-section">
        <h2 className="timeline-section-title">{t('sections.skills')}</h2>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div key={group.id} className="skill-category">
              <h3>{t(`skills.${group.id}.title`)}</h3>
              {t.has(`skills.${group.id}.level`) && (
                <p className="skill-level">{t(`skills.${group.id}.level`)}</p>
              )}
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{t(`skills.${group.id}.items.${item}`)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}