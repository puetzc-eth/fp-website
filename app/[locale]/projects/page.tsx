'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Minus, Plus } from 'lucide-react';

type Project = {
  id: string;
  location: string;
  period: string;
  image?: string;
};

const projects: Project[] = [
  { id: 'vita-tuebingen', location: 'Tübingen', period: '2025' },
  { id: 'berufsschule-rottenburg', location: 'Rottenburg', period: '2025' },
  { id: 'wohnhaus-stuttgart', location: 'Stuttgart', period: '2024' },
  { id: 'kulturzentrum-aachen', location: 'Aachen', period: '2024' },
  { id: 'bibliothek-karlsruhe', location: 'Karlsruhe', period: '2023' },
  { id: 'museum-koeln', location: 'Köln', period: '2023' }
];

export default function ProjectsPage() {
  const t = useTranslations('projects');
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <main className="main">
      <section className="page-header">
        <h1 className="page-title">{t('title')}</h1>
        <p className="page-description">{t('description')}</p>
      </section>

      <section className="project-table">
        {projects.map((project) => {
          const isOpen = openId === project.id;
          const detailsId = `project-details-${project.id}`;

          return (
            <article key={project.id} className="project-row">
              <div className="project-row-image">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={t(`items.${project.id}.title`)}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    style={{ objectFit: 'cover' }}
                  />
                ) : (
                  <div className="project-placeholder">{project.location}</div>
                )}
              </div>

              <div className="project-row-content">
                <h2 className="project-row-title">{t(`items.${project.id}.title`)}</h2>
                <p className="project-row-subtitle">{t(`items.${project.id}.subtitle`)}</p>
                <p className="project-row-period">{project.period}</p>

                <button
                  type="button"
                  className="project-toggle"
                  onClick={() => setOpenId(isOpen ? null : project.id)}
                  aria-expanded={isOpen}
                  aria-controls={detailsId}
                  aria-label={isOpen ? t('hideDetails') : t('showDetails')}
                >
                  {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                </button>

                <div id={detailsId} className="project-details" hidden={!isOpen}>
                  <p>{t(`items.${project.id}.details`)}</p>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}