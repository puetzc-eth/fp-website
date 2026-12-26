import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import ProjectImage from '@/components/ProjectImage';
import { routing } from '@/i18n/routing';
import { getProject, projects } from '@/lib/projects';

type Section = {
  heading: string;
  paragraphs: string[];
};

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((project) => ({ locale, projectId: project.id }))
  );
}

export async function generateMetadata({
  params
}: PageProps<'/[locale]/projects/[projectId]'>): Promise<Metadata> {
  const { locale, projectId } = await params;
  if (!getProject(projectId)) return {};
  const t = await getTranslations({ locale, namespace: 'projects' });
  const key = `items.${projectId}`;
  return {
    title: t(`${key}.title`),
    description: t.has(`${key}.subtitle`) ? t(`${key}.subtitle`) : undefined
  };
}

export default async function ProjectDetailPage({
  params
}: PageProps<'/[locale]/projects/[projectId]'>) {
  const { locale, projectId } = await params;
  setRequestLocale(locale);

  const project = getProject(projectId);
  if (!project) notFound();

  const t = await getTranslations('projects');
  const key = `items.${project.id}` as const;
  const title = t(`${key}.title`);
  const sections = t.has(`${key}.sections`) ? (t.raw(`${key}.sections`) as Section[]) : [];
  const meta = [`${key}.subtitle`, `${key}.period`]
    .filter((k) => t.has(k))
    .map((k) => t(k))
    .join(' · ');

  return (
    <main className="main">
      <article className="project-detail">
        <Link href={`/${locale}/projects`} className="back-link">
          <ArrowLeft size={18} />
          {t('backToProjects')}
        </Link>

        <header className="project-detail-header">
          <h1 className="project-detail-title">{title}</h1>
          {meta && <p className="project-detail-meta">{meta}</p>}
        </header>

        {project.cover && (
          <ProjectImage
            src={project.cover}
            alt={title}
            placeholder={title}
            sizes="(max-width: 900px) 100vw, 900px"
            className="project-detail-hero"
            priority
          />
        )}

        <div className="project-detail-body">
          {sections.length === 0 && <p className="project-detail-empty">{t('contentComingSoon')}</p>}

          {sections.map((section) => (
            <section key={section.heading} className="project-detail-section">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </section>
          ))}

          {(t.has(`${key}.team`) || t.has(`${key}.chairs`)) && (
            <dl className="project-credits">
              {t.has(`${key}.team`) && (
                <div>
                  <dt>{t('team')}</dt>
                  <dd>{t(`${key}.team`)}</dd>
                </div>
              )}
              {t.has(`${key}.chairs`) && (
                <div>
                  <dt>{t('chairs')}</dt>
                  <dd>{t(`${key}.chairs`)}</dd>
                </div>
              )}
            </dl>
          )}
        </div>

        {project.gallery.length > 0 && (
          <section className="project-gallery" aria-label={t('gallery')}>
            <h2>{t('gallery')}</h2>
            <div className="project-gallery-grid">
              {project.gallery.map((photo, i) => (
                <Image
                  key={photo.src}
                  src={photo.src}
                  alt={`${title} – ${i + 1}`}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 768px) 100vw, 450px"
                />
              ))}
            </div>
          </section>
        )}
      </article>
    </main>
  );
}
