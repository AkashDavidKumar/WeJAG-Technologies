import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GeometricWMark } from './BrandLogo';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Sleek ~1.1s homepage entrance overlay:
 * - Full-screen #112737 overlay with centered geometric W logo and #F5A623 accent sweep
 * - Smoothly wipes upward with a trailing #F5A623 accent edge
 * - Runs once per session and immediately chains hero entrance choreography
 */
export function HomeOverlayTransition({ isOpen, onComplete }) {
  const prefersReducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    if (prefersReducedMotion) {
      onComplete();
      return undefined;
    }

    const wipeTimer = window.setTimeout(() => {
      setExiting(true);
    }, 650);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 1150);

    return () => {
      window.clearTimeout(wipeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [isOpen, prefersReducedMotion, onComplete]);

  if (!isOpen || prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          {/* Trailing Golden Amber Accent Layer */}
          <motion.div
            initial={{ y: '0%' }}
            animate={{ y: exiting ? '-100%' : '0%' }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0 bg-[#F5A623]"
          />

          {/* Primary #112737 Curtain */}
          <motion.div
            initial={{ y: '0%' }}
            animate={{ y: exiting ? '-100%' : '0%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-[#112737]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="flex flex-col items-center gap-5"
            >
              <GeometricWMark className="h-14 w-auto" />
              {/* Thin #F5A623 progress/accent sweep */}
              <div className="h-[2px] w-32 overflow-hidden rounded-full bg-white/15">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full bg-[#F5A623]"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
