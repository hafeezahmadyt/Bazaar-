import { useState } from 'react';
import { Gem } from 'lucide-react';

interface JewelryImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function JewelryImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: JewelryImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low via-surface to-surface-container text-primary/70 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Gem className="w-8 h-8 stroke-[1.25] mb-2 text-primary-container" />
        <span className="font-editorial text-xs tracking-widest uppercase text-on-surface-variant">
          {fallbackLabel || 'BAZAAR'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
