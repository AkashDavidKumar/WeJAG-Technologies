import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle } from 'lucide-react';

/**
 * Full-screen Cinematic Logo Reveal Intro Video.
 *
 * - Plays at 1.5x speed immediately on initial session load.
 * - Dynamically samples the video's outer edge/corner colors on an offscreen
 *   16x16 canvas and updates the overlay background in real time so the page
 *   background always matches the video seamlessly.
 * - Uses soft edge feathering + clip-path to remove baked-in letterbox bars
 *   and eliminate any rectangular border.
 */
export function IntroVideoOverlay({ isOpen, onComplete }) {
  const videoRef = useRef(null);
  const overlayRef = useRef(null);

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

  // Dynamically sample the video's edge colors and update the overlay background
  useEffect(() => {
    if (!isOpen || hasError) return undefined;

    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = 16;
    sampleCanvas.height = 16;
    const ctx = sampleCanvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return undefined;

    let rafId = 0;
    let lastSampleTime = 0;

    const sampleEdgeColor = (now) => {
      const video = videoRef.current;
      const overlay = overlayRef.current;

      if (video && overlay && video.readyState >= 2 && now - lastSampleTime >= 50) {
        lastSampleTime = now;
        try {
          ctx.drawImage(video, 0, 0, 16, 16);
          const data = ctx.getImageData(0, 0, 16, 16).data;

          // Sample inside the cropped region (rows 2 and 13 avoid the 9% letterbox bars)
          const sampleIndices = [
            (2 * 16 + 1) * 4,   // top-left inside crop
            (2 * 16 + 14) * 4,  // top-right inside crop
            (13 * 16 + 1) * 4,  // bottom-left inside crop
            (13 * 16 + 14) * 4, // bottom-right inside crop
          ];

          let r = 0;
          let g = 0;
          let b = 0;
          for (const idx of sampleIndices) {
            r += data[idx];
            g += data[idx + 1];
            b += data[idx + 2];
          }
          r = Math.round(r / sampleIndices.length);
          g = Math.round(g / sampleIndices.length);
          b = Math.round(b / sampleIndices.length);

          // Sample slightly brighter upper-center edge for subtle radial match
          const topMidIdx = (2 * 16 + 8) * 4;
          const mr = data[topMidIdx];
          const mg = data[topMidIdx + 1];
          const mb = data[topMidIdx + 2];

          overlay.style.background = `radial-gradient(circle at 50% 45%, rgb(${mr}, ${mg}, ${mb}) 0%, rgb(${r}, ${g}, ${b}) 75%)`;
        } catch {
          // Ignore any transient frame-read error
        }
      }

      rafId = window.requestAnimationFrame(sampleEdgeColor);
    };

    rafId = window.requestAnimationFrame(sampleEdgeColor);
    return () => window.cancelAnimationFrame(rafId);
  }, [isOpen, hasError]);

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
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="WeJAG Technologies Brand Intro"
      style={{ backgroundColor: '#E6E6E6' }}
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden p-4 transition-opacity duration-500 ${
        isFadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div
        className="relative flex w-full max-w-4xl items-center justify-center overflow-hidden"
        style={{
          maskImage: 'radial-gradient(ellipse 88% 82% at 50% 50%, #000 66%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 88% 82% at 50% 50%, #000 66%, transparent 100%)',
        }}
      >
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
