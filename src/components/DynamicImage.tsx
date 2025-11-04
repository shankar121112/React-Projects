import Image from 'next/image';

interface DynamicImageProps {
  src: string;
  alt: string;
  className?: string;
}

const DynamicImage = ({ src, alt, className = '' }: DynamicImageProps) => {
  // If the source is a data URL or doesn't start with '/', use an img element
  const isDataUrl = src.startsWith('data:') || !src.startsWith('/');

  if (isDataUrl) {
    return (
      <img
        src={src}
        alt={alt}
        className={`w-full h-full ${className}`}
      />
    );
  }

  // For static images (starting with '/'), use Next.js Image component
  return (
    <Image
      src={src}
      alt={alt}
      fill
      className={className}
    />
  );
};

export default DynamicImage;