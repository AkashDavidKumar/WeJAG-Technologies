import { useState } from 'react';

export function GeometricWMark({ className = 'h-8 w-auto' }) {
  return (
    <svg
      viewBox="0 0 64 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 6L17.5 36H25.5L32 21.5L26 8L21.5 18.5L13 6H4Z" fill="#FFFFFF" />
      <path d="M32 21.5L38.5 36H46.5L60 6H51L42.5 24.5L35 8L32 21.5Z" fill="#F5A623" />
    </svg>
  );
}

/**
 * Displays the uploaded official WeJAG logo (/assets/logo.jpeg) in the navbar and footer,
 * falling back cleanly to /assets/wejag-logo.png or the geometric W mark if unavailable.
 */
export function BrandLogo({ showWordmark = true, className = '' }) {
  const [srcIndex, setSrcIndex] = useState(0);
  const sources = ['./public/assets/logo.jpeg', '/assets/wejag-logo.png'];

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {srcIndex < sources.length ? (
        <img
          src={sources[srcIndex]}
          alt="WeJAG Technologies Official Logo"
          className="h-9 w-auto rounded-md object-contain"
          onError={() => setSrcIndex((prev) => prev + 1)}
        />
      ) : (
        <GeometricWMark className="h-8 w-auto" />
      )}
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
            WeJAG <span className="text-[#F5A623]">Technologies</span>
          </span>
          <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#CBD5E1] sm:text-[10px]">
            BUILD. LEARN. GROW.
          </span>
        </span>
      )}
    </span>
  );
}
