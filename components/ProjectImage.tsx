import Image from 'next/image';

type Props = {
  src?: string;
  alt: string;
  placeholder: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

export default function ProjectImage({ src, alt, placeholder, sizes, className, priority }: Props) {
  return (
    <div className={`project-image-frame ${className ?? ''}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: 'cover' }} />
      ) : (
        <div className="project-placeholder">{placeholder}</div>
      )}
    </div>
  );
}
