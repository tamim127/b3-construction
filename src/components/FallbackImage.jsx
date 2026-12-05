import { useEffect, useState } from 'react';
import { HardHat } from 'lucide-react';

export function FallbackImage({ src, alt, className = '', loading = 'lazy', fallbackLabel }) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1f1f1f] via-[#151515] to-[#0f0f0f] text-[#929292] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <HardHat className="w-8 h-8 text-[#FF6A00] mb-2" aria-hidden="true" />
        <span className="font-display text-xs uppercase tracking-widest text-[#D5D5D5]">
          {fallbackLabel || 'B3 Construction'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
