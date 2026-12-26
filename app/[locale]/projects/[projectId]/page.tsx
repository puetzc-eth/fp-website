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

const GALLERY_PLACEHOLDERS = 4;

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
  return {
    title: t(`items.${projectId}.title`),
    description: t(`items.${projectId}.subtitle`)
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
  const sections = t.raw(`${key}.sections`) as Section[];
  const gallery: (string | undefined)[] =
    project.gallery.length > 0 ? project.gallery : Array(GALLERY_PLACEHOLDERS).fill(undefined);

  return (
    <main className="main">
      <article className="project-detail">
        <Link href={`/${locale}/projects`} className="back-link">
          <ArrowLeft size={18} />
          {t('backToProjects')}
        </Link>

        <header className="project-detail-header">
          <h1 className="project-detail-title">{title}</h1>
          <p className="project-detail-subtitle">{t(`${key}.subtitle`)}</p>
          <p className="project-detail-meta">
            {project.location} · {project.period}
          </p>
        </header>

        <ProjectImage
          src={project.cover}
          alt={title}
          placeholder={project.location}
          sizes="(max-width: 900px) 100vw, 900px"
          className="project-detail-hero"
          priority
        />

        <div className="project-detail-body">
          <p className="project-detail-lead">{t(`${key}.details`)}</p>

          {sections.map((section) => (
            <section key={section.heading} className="project-detail-section">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>

        <section className="project-gallery" aria-label={t('gallery')}>
          <h2>{t('gallery')}</h2>
          <div className="project-gallery-grid">
            {gallery.map((src, i) => (
              <ProjectImage
                key={src ?? i}
                src={src}
                alt={`${title} – ${i + 1}`}
                placeholder={t('photoComingSoon')}
                sizes="(max-width: 768px) 100vw, 450px"
              />
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
