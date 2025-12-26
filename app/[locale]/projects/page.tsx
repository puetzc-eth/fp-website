'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';

const projects = [
  {
    id: 'vita-tuebingen',
    image: '/projects/vita-tuebingen.jpg',
    location: 'Tübingen',
    year: '2025'
  },
  {
    id: 'berufsschule-rottenburg',
    image: '/projects/berufsschule-rottenburg.jpg',
    location: 'Rottenburg',
    year: '2025'
  },
  {
    id: 'wohnhaus-stuttgart',
    image: '/projects/wohnhaus-stuttgart.jpg',
    location: 'Stuttgart',
    year: '2024'
  },
  {
    id: 'kulturzentrum-aachen',
    image: '/projects/kulturzentrum-aachen.jpg',
    location: 'Aachen',
    year: '2024'
  },
  {
    id: 'bibliothek-karlsruhe',
    image: '/projects/bibliothek-karlsruhe.jpg',
    location: 'Karlsruhe',
    year: '2023'
  },
  {
    id: 'museum-koeln',
    image: '/projects/museum-koeln.jpg',
    location: 'Köln',
    year: '2023'
  }
];

export default function ProjectsPage() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <main className="main">
      <section className="page-header">
        <h1 className="page-title">{t('projects.title')}</h1>
        <p className="page-description">{t('projects.description')}</p>
      </section>

      <section className="projects-grid">
        {projects.map((project) => (
          <Link
            key={project.id}
            href={`/${locale}/projects/${project.id}`}
            className="project-card"
          >
            <div className="project-image">
              <div className="project-placeholder">
                {project.location}
              </div>
            </div>
            <div className="project-info">
              <h3 className="project-title">{t(`projects.${project.id}.title`)}</h3>
              <p className="project-meta">{project.location}, {project.year}</p>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
