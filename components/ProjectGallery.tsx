'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import type { ProjectPhoto } from '@/lib/projects';

type Props = {
  photos: ProjectPhoto[];
  title: string;
  labels: { open: string; close: string; previous: string; next: string };
};

const ROW_HEIGHT = 240;
const MAX_ROW_HEIGHT = 440;

export default function ProjectGallery({ photos, title, labels }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const isOpen = index !== null;

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setIndex((current) => (current === null ? null : (current + delta + photos.length) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') step(-1);
      if (event.key === 'ArrowRight') step(1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, close, step]);

  const active = index !== null ? photos[index] : null;

  return (
    <>
      {/* Justified rows: each item grows in proportion to its aspect ratio, so rows share one height */}
      <div className="project-gallery-grid">
        {photos.map((photo, i) => {
          const ratio = photo.width / photo.height;
          const style = {
            flexGrow: ratio,
            flexBasis: `${ratio * ROW_HEIGHT}px`,
            maxWidth: `${ratio * MAX_ROW_HEIGHT}px`
          } as CSSProperties;
          return (
            <button
              key={photo.src}
              type="button"
              className="project-gallery-item"
              style={style}
              onClick={() => setIndex(i)}
              aria-label={`${labels.open}: ${title} – ${i + 1}`}
            >
              <Image
                src={photo.src}
                alt={`${title} – ${i + 1}`}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 768px) 100vw, 600px"
              />
            </button>
          );
        })}
      </div>

      {active && index !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={title} onClick={close}>
          <button type="button" className="lightbox-btn lightbox-close" onClick={close} aria-label={labels.close}>
            <X size={28} />
          </button>
          <button
            type="button"
            className="lightbox-btn lightbox-prev"
            onClick={(event) => {
              event.stopPropagation();
              step(-1);
            }}
            aria-label={labels.previous}
          >
            <ChevronLeft size={36} />
          </button>
          <Image
            key={active.src}
            src={active.src}
            alt={`${title} – ${index + 1}`}
            width={active.width}
            height={active.height}
            sizes="100vw"
            className="lightbox-image"
            onClick={(event) => event.stopPropagation()}
          />
          <button
            type="button"
            className="lightbox-btn lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              step(1);
            }}
            aria-label={labels.next}
          >
            <ChevronRight size={36} />
          </button>
          <p className="lightbox-counter">
            {index + 1} / {photos.length}
          </p>
        </div>
      )}
    </>
  );
}
