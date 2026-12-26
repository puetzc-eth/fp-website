import Image from 'next/image';

type Props = {
  src?: string;
  alt: string;
  placeholder: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  fit?: 'cover' | 'contain';
};

export default function ProjectImage({ src, alt, placeholder, sizes, className, priority, fit = 'cover' }: Props) {
  return (
    <div className={`project-image-frame ${fit === 'contain' ? 'is-contain' : ''} ${className ?? ''}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: fit }} />
      ) : (
        <div className="project-placeholder">{placeholder}</div>
      )}
    </div>
  );
}
