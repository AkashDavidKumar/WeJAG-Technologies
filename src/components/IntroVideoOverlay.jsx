import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle } from 'lucide-react';

/**
 * Full-screen Cinematic Logo Reveal Intro Video.
 *
 * Plays immediately when the site opens with a clean white background
 * and no overlay buttons. Scaled larger on mobile viewports for clear visibility.
 */
export function IntroVideoOverlay({ isOpen, onComplete }) {
  const videoRef = useRef(null);

  const [isFadingOut, setIsFadingOut] = useState(false);
  const [hasError, setHasError] = useState(false);

  const finishIntro = useCallback(() => {
    setIsFadingOut(true);
    window.setTimeout(() => {
      onComplete();
    }, 450);
  }, [onComplete]);

  const handleSkip = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      video.pause();
    }
    finishIntro();
  }, [finishIntro]);

  const startPlayback = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    video.muted = false;
    video.volume = 1;

    try {
      await video.play();
    } catch {
      try {
        video.muted = true;
        await video.play();
      } catch {
        setHasError(true);
      }
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    setIsFadingOut(false);
    setHasError(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    startPlayback();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, startPlayback, handleSkip]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="WeJAG Technologies Brand Intro"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-white transition-opacity duration-500 ${
        isFadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-white p-0 sm:p-6">
        {!hasError ? (
          <video
            ref={videoRef}
            playsInline
            autoPlay
            preload="auto"
            onEnded={finishIntro}
            onError={(e) => {
              if (e.currentTarget.error) {
                setHasError(true);
              }
            }}
            className="h-auto w-full max-h-full scale-125 bg-white object-contain sm:scale-100 sm:max-w-full"
            aria-label="WeJAG Technologies liquid-ink logo reveal video"
          >
            <source src="/videos/wejag-logo-reveal.webm" type="video/webm" />
            <source src="/videos/wejag-logo-reveal.mp4" type="video/mp4" />
          </video>
        ) : (
          <div className="mx-4 max-w-md rounded-2xl border border-[#163A50]/15 bg-[#EAF1F5]/50 p-8 text-center">
            <AlertCircle className="mx-auto h-10 w-10 text-[#FFA51F]" aria-hidden="true" />
            <h2 className="mt-4 font-display text-xl font-bold text-[#163A50]">
              WeJAG Technologies
            </h2>
            <p className="mt-2 text-sm text-[#53758A]">
              Intro video asset could not be loaded.
            </p>
            <button type="button" onClick={handleSkip} className="btn-primary mt-6">
              Continue to Website
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
