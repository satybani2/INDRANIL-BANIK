import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  fallbackKind?: 'banner' | 'logo' | 'router' | 'tv';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  fallbackKind = 'banner',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (fallbackKind === 'logo') {
      return (
        <div
          aria-label={alt}
          className="h-8 w-8 rounded-md bg-[#1a5ba0] text-white flex items-center justify-center font-headline font-bold text-sm shrink-0"
        >
          G
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[140px] bg-gradient-to-br from-[#f7f9ff] via-[#eef4fc] to-[#e2ecf9] border border-[#e2e8f0] flex flex-col items-center justify-center p-6 text-center gap-2"
      >
        <span className="material-symbols-outlined text-3xl text-[#1a5ba0]">
          {fallbackKind === 'router'
            ? 'router'
            : fallbackKind === 'tv'
              ? 'connected_tv'
              : 'wifi_tethering'}
        </span>
        <span className="font-headline font-semibold text-base text-[#0f172a]">
          {fallbackTitle}
        </span>
        {fallbackSubtitle ? (
          <span className="font-body text-xs text-[#475569] max-w-xs">
            {fallbackSubtitle}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
