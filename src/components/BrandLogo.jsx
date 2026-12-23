import { useState } from 'react';

/**
 * Displays the official WeJAG logo from /assets/wejag-logo.png (or /images/wejag-logo.png).
 * Never redesigns or recreates the logo; falls back cleanly to a typographic wordmark
 * until the official logo image file is placed in public/assets/wejag-logo.png.
 */
export function BrandLogo({ variant = 'dark', className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);
  const textColor = variant === 'light' ? 'text-white' : 'text-[#163A50]';
  const subColor = variant === 'light' ? 'text-white/75' : 'text-[#53758A]';

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {!imgFailed ? (
        <img
          src="/assets/logo.jpeg"
          alt="WeJAG Technologies Official Logo"
          className="h-9 w-auto object-contain"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span className="inline-flex h-9 items-center justify-center rounded-lg border border-dashed border-[#FFA51F]/70 bg-[#163A50] px-2.5 text-xs font-bold tracking-wider text-white">
          WeJAG
        </span>
      )}
      <span className="flex flex-col leading-none">
        <span className={`font-display text-lg font-bold tracking-tight ${textColor}`}>
          WeJAG <span className="text-[#FFA51F]">Technologies</span>
        </span>
        <span className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] ${subColor}`}>
          BUILD. INNOVATE. GROW.
        </span>
      </span>
    </span>
  );
}
