import Link from 'next/link';
import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import ProjectImage from '@/components/ProjectImage';
import { projects } from '@/lib/projects';

export default function ProjectsPage({ params }: PageProps<'/[locale]/projects'>) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('projects');

  return (
    <main className="main">
      <section className="page-header">
        <h1 className="page-title">{t('title')}</h1>
        <p className="page-description">{t('description')}</p>
      </section>

      <section className="project-table">
        {projects.map((project) => {
          const href = `/${locale}/projects/${project.id}`;
          const title = t(`items.${project.id}.title`);

          return (
            <article key={project.id} className="project-row">
              <Link href={href} className="project-row-image" tabIndex={-1} aria-hidden>
                <ProjectImage
                  src={project.cover}
                  alt={title}
                  placeholder={project.location}
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </Link>

              <div className="project-row-content">
                <h2 className="project-row-title">
                  <Link href={href}>{title}</Link>
                </h2>
                <p className="project-row-subtitle">{t(`items.${project.id}.subtitle`)}</p>
                <p className="project-row-period">{project.period}</p>

                <Link href={href} className="project-toggle" aria-label={t('openProject')}>
                  <Plus size={20} />
                </Link>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
