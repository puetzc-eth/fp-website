'use client';

import { useTranslations, useLocale } from 'next-intl';
import { useParams, useRouter } from 'next/navigation';

const projectData: Record<string, { image: string; location: string; year: string }> = {
  'vita-tuebingen': {
    image: '/projects/vita-tuebingen.jpg',
    location: 'Tübingen',
    year: '2025'
  },
  'berufsschule-rottenburg': {
    image: '/projects/berufsschule-rottenburg.jpg',
    location: 'Rottenburg',
    year: '2025'
  },
  'wohnhaus-stuttgart': {
    image: '/projects/wohnhaus-stuttgart.jpg',
    location: 'Stuttgart',
    year: '2024'
  },
  'kulturzentrum-aachen': {
    image: '/projects/kulturzentrum-aachen.jpg',
    location: 'Aachen',
    year: '2024'
  },
  'bibliothek-karlsruhe': {
    image: '/projects/bibliothek-karlsruhe.jpg',
    location: 'Karlsruhe',
    year: '2023'
  },
  'museum-koeln': {
    image: '/projects/museum-koeln.jpg',
    location: 'Köln',
    year: '2023'
  }
};

export default function ProjectDetailPage() {
  const t = useTranslations();
  const locale = useLocale();
  const params = useParams();
  const router = useRouter();
  const projectId = params.projectId as string;
  
  const project = projectData[projectId];

  if (!project) {
    return (
      <main className="main">
        <div className="project-not-found">
          <h1>{t('projects.notFound')}</h1>
          <button onClick={() => router.push(`/${locale}/projects`)} className="back-button">
            {t('projects.backToProjects')}
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="main">
      <div className="project-detail">
        <button onClick={() => router.back()} className="back-button">
          ← {t('projects.back')}
        </button>
        
        <div className="project-detail-header">
          <h1 className="project-detail-title">{t(`projects.${projectId}.title`)}</h1>
          <p className="project-detail-meta">{project.location}, {project.year}</p>
        </div>

        <div className="project-detail-image">
          <div className="project-placeholder" style={{ height: '500px' }}>
            {project.location}
          </div>
        </div>

        <div className="project-detail-content">
          <section className="project-section">
            <h2>{t('projects.description')}</h2>
            <p>{t(`projects.${projectId}.description`)}</p>
          </section>

          <section className="project-section">
            <h2>{t('projects.details')}</h2>
            <p>{t(`projects.${projectId}.details`)}</p>
          </section>
        </div>
      </div>
    </main>
  );
}
