import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle } from 'lucide-react';

/**
 * Full-screen Cinematic Logo Reveal Intro Video.
 *
 * - Plays at 1.5x speed immediately on initial session load.
 * - Uses full-bleed `object-cover` with subtle scale to crop out any baked-in
 *   letterbox bars so it never looks like an embedded video player.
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

  const applyPlaybackRate = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      video.playbackRate = 1.5;
    }
  }, []);

  const startPlayback = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    video.muted = false;
    video.volume = 1;
    video.playbackRate = 1.5;

    try {
      await video.play();
    } catch {
      try {
        video.muted = true;
        video.playbackRate = 1.5;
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
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#EEEEEE] p-4 transition-opacity duration-500 ${
        isFadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative flex w-full max-w-4xl items-center justify-center overflow-hidden">
        {!hasError ? (
          <video
            ref={videoRef}
            playsInline
            autoPlay
            preload="auto"
            onLoadedMetadata={applyPlaybackRate}
            onPlay={applyPlaybackRate}
            onEnded={finishIntro}
            onError={(e) => {
              if (e.currentTarget.error) {
                setHasError(true);
              }
            }}
            style={{ clipPath: 'inset(9% 0% 9% 0%)' }}
            className="h-auto w-full max-h-[80vh] object-contain"
            aria-label="WeJAG Technologies liquid-ink logo reveal video"
          >
            <source src="/videos/wejag-logo-reveal.webm" type="video/webm" />
            <source src="/videos/wejag-logo-reveal.mp4" type="video/mp4" />
          </video>
        ) : (
          <div className="mx-4 max-w-md rounded-2xl border border-[#1B3B52]/15 bg-white p-8 text-center shadow-card">
            <AlertCircle className="mx-auto h-10 w-10 text-[#F5A623]" aria-hidden="true" />
            <h2 className="mt-4 font-display text-xl font-bold text-[#1A1E24]">
              WeJAG Technologies
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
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
