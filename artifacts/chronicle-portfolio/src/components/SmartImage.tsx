import { useState } from 'react';
import { Layers } from 'lucide-react';
import { assetUrl } from '@/lib/assets';

type SmartImageProps = {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
};

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'eager',
}: SmartImageProps) {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-200 via-slate-100 to-blue-50 dark:from-[#161b26] dark:via-[#121620] dark:to-[#182236] text-[var(--text-muted)] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="w-6 h-6 opacity-60" />
        {fallbackTitle && (
          <span className="text-xs font-medium px-4 text-center truncate max-w-full">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={assetUrl(src)}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}
