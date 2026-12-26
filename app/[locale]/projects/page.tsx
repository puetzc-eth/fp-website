import Link from 'next/link';
import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import ProjectImage from '@/components/ProjectImage';
import { associatedProjects, projects } from '@/lib/projects';

export default function ProjectsPage({ params }: PageProps<'/[locale]/projects'>) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('projects');

  return (
    <main className="main">
      <h1 className="sr-only">{t('title')}</h1>

      <section className="projects-section">
        <h2 className="projects-section-title">{t('projectsHeading')}</h2>

        <div className="project-table">
          {projects.map((project) => {
            const href = `/${locale}/projects/${project.id}`;
            const key = `items.${project.id}` as const;
            const title = t(`${key}.title`);

            return (
              <article key={project.id} className="project-row">
                <Link href={href} className="project-row-image" tabIndex={-1} aria-hidden>
                  <ProjectImage
                    src={project.thumbnail}
                    alt={title}
                    placeholder={title}
                    sizes="(max-width: 768px) 100vw, 40vw"
                    fit={project.thumbnailFit}
                  />
                </Link>

                <div className="project-row-content">
                  <h3 className="project-row-title">
                    <Link href={href}>{title}</Link>
                  </h3>
                  {t.has(`${key}.subtitle`) && (
                    <p className="project-row-subtitle">{t(`${key}.subtitle`)}</p>
                  )}
                  {t.has(`${key}.period`) && (
                    <p className="project-row-period">{t(`${key}.period`)}</p>
                  )}

                  <Link href={href} className="project-toggle" aria-label={t('openProject')}>
                    <Plus size={20} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="projects-section">
        <h2 className="projects-section-title">{t('associatedHeading')}</h2>
        <ul className="associated-list">
          {associatedProjects.map((id) => (
            <li key={id}>{t(`associated.${id}`)}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
