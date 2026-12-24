import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

// Site unlocks at 11:59:55 PM on Dec 24, 2026 (local time)
export const UNLOCK_TIME_MS = new Date(2026, 11, 24, 21, 49, 55, 0).getTime();
// Display counts toward 12:00:00 AM on Dec 25, 2026
const DISPLAY_TARGET_MS = new Date(2026, 11, 24, 21, 49, 55, 0).getTime();

const PALETTE = ['#F5A623', '#FFD166', '#FFFFFF', '#38BDF8'];

function pad2(n) {
  return String(Math.max(0, n)).padStart(2, '0');
}

function getRemainingParts(nowMs) {
  const diff = Math.max(0, DISPLAY_TARGET_MS - nowMs);
  const totalSeconds = Math.floor(diff / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { hours, minutes, seconds };
}

/**
 * Interactive Pre-Launch Countdown Screen:
 * - Blocks the site until 2026-12-24 23:59:55 (countdown targets Dec 25, 12:00 AM)
 * - No extra UI buttons; combines continuous snowfall, interactive cursor constellation lines,
 *   stardust trails, automatic ambient launch sparks, and tap-anywhere spark bursts.
 */
export function LaunchCountdownOverlay({ onUnlock }) {
  const canvasRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const [timeLeft, setTimeLeft] = useState(() => getRemainingParts(Date.now()));
  const [sparksLit, setSparksLit] = useState(0);

  // Countdown tick & automatic unlock at 11:59:55 PM
  useEffect(() => {
    const check = () => {
      const now = Date.now();
      if (now >= UNLOCK_TIME_MS) {
        onUnlock();
        return true;
      }
      setTimeLeft(getRemainingParts(now));
      return false;
    };

    if (check()) return undefined;
    const interval = window.setInterval(check, 250);
    return () => window.clearInterval(interval);
  }, [onUnlock]);

  // Interactive Night Sky: Snowfall + Constellation Nodes + Launch Sparks
  useEffect(() => {
    if (!prefersReducedMotion) {
      const canvas = canvasRef.current;
      if (!canvas) return undefined;
      const ctx = canvas.getContext('2d');
      if (!ctx) return undefined;

      let width = window.innerWidth;
      let height = window.innerHeight;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      const isMobile = width < 768;

      const resize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resize();
      window.addEventListener('resize', resize);

      // Snowflakes drifting gently
      const snowflakes = Array.from({ length: isMobile ? 55 : 95 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.4 + 1.0,
        vy: Math.random() * 0.8 + 0.35,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.02 + 0.01,
        alpha: Math.random() * 0.45 + 0.35,
      }));

      // Interactive constellation star nodes
      const nodes = Array.from({ length: isMobile ? 32 : 60 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 2 + 1.2,
        phase: Math.random() * Math.PI * 2,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      }));

      const sparks = [];
      const pointer = { x: -9999, y: -9999, active: false };

      const spawnBurst = (x, y, count = 34) => {
        const primary = PALETTE[Math.floor(Math.random() * PALETTE.length)];
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
          const speed = Math.random() * 5.2 + 1.4;
          sparks.push({
            x,
            y,
            prevX: x,
            prevY: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: Math.random() * 0.018 + 0.012,
            size: Math.random() * 2.5 + 1.2,
            color: i % 3 === 0 ? '#FFFFFF' : primary,
          });
        }
      };

      const onPointerMove = (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;

        if (Math.random() > 0.4) {
          sparks.push({
            x: e.clientX,
            y: e.clientY,
            prevX: e.clientX,
            prevY: e.clientY,
            vx: (Math.random() - 0.5) * 1.4,
            vy: (Math.random() - 0.5) * 1.4 - 0.5,
            alpha: 0.9,
            decay: 0.028,
            size: Math.random() * 2 + 1,
            color: Math.random() > 0.35 ? '#F5A623' : '#38BDF8',
          });
        }
      };

      const onPointerLeave = () => {
        pointer.active = false;
      };

      const onPointerDown = (e) => {
        spawnBurst(e.clientX, e.clientY, 38);
        setSparksLit((prev) => prev + 1);
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerleave', onPointerLeave);
      window.addEventListener('pointerdown', onPointerDown);

      // Periodic ambient launch sparks in the background
      let nextAmbientSpark = performance.now() + 1400;
      let rafId = 0;

      const animate = (now) => {
        ctx.clearRect(0, 0, width, height);

        if (now >= nextAmbientSpark) {
          spawnBurst(
            width * (0.12 + Math.random() * 0.76),
            height * (0.14 + Math.random() * 0.45),
            28
          );
          nextAmbientSpark = now + 1800 + Math.random() * 1800;
        }

        // 1. Gentle Snowfall
        for (let i = 0; i < snowflakes.length; i++) {
          const f = snowflakes[i];
          f.swayPhase += f.swaySpeed;
          f.y += f.vy;
          f.x += Math.sin(f.swayPhase) * 0.45;

          // Subtle wind push from cursor
          if (pointer.active) {
            const dx = f.x - pointer.x;
            const dy = f.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 110 && dist > 1) {
              f.x += (dx / dist) * 0.8;
              f.y += (dy / dist) * 0.4;
            }
          }

          if (f.y > height + 8) {
            f.y = -8;
            f.x = Math.random() * width;
          }
          if (f.x < -8) f.x = width + 8;
          if (f.x > width + 8) f.x = -8;

          ctx.save();
          ctx.globalAlpha = f.alpha;
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // 2. Interactive Constellation Nodes & Cursor Connections
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.phase += 0.03;
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          // Connect nearby nodes to cursor
          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 170) {
              ctx.save();
              ctx.globalAlpha = (1 - dist / 170) * 0.45;
              ctx.strokeStyle = '#F5A623';
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.stroke();
              ctx.restore();
            }
          }

          // Connect close neighbor nodes
          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j];
            const dist = Math.hypot(n.x - m.x, n.y - m.y);
            if (dist < 115) {
              ctx.save();
              ctx.globalAlpha = (1 - dist / 115) * 0.14;
              ctx.strokeStyle = '#38BDF8';
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(m.x, m.y);
              ctx.stroke();
              ctx.restore();
            }
          }

          const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(n.phase));
          ctx.save();
          ctx.globalAlpha = twinkle;
          ctx.fillStyle = n.color;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // 3. Launch Sparks & Tap Bursts
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.prevX = s.x;
          s.prevY = s.y;
          s.x += s.vx;
          s.y += s.vy;
          s.vy += 0.055;
          s.vx *= 0.968;
          s.alpha -= s.decay;

          if (s.alpha <= 0.02) {
            sparks.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = Math.max(0, s.alpha);
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.size;
          ctx.lineCap = 'round';
          ctx.shadowColor = s.color;
          ctx.shadowBlur = 7;
          ctx.beginPath();
          ctx.moveTo(s.prevX, s.prevY);
          ctx.lineTo(s.x, s.y);
          ctx.stroke();
          ctx.restore();
        }

        rafId = window.requestAnimationFrame(animate);
      };

      rafId = window.requestAnimationFrame(animate);

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerleave', onPointerLeave);
        window.removeEventListener('pointerdown', onPointerDown);
      };
    }
    return undefined;
  }, [prefersReducedMotion]);

  return (
    <div
      role="main"
      aria-label="WeJAG Technologies Launch Countdown"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#112737] via-[#1B3B52] to-[#112737] px-4 py-12 text-white select-none"
    >
      {/* Interactive Snowfall + Constellation + Launch Sparks Canvas */}
      {!prefersReducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 h-full w-full"
        />
      )}

      {/* Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5A623]/12 blur-3xl"
      />

      {/* Main Countdown Content */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center"
      >
        <div className="inline-flex items-center justify-center overflow-hidden rounded-2xl bg-white/95 p-2 shadow-glow-amber">
          <img
            src="/assets/logo.jpeg"
            alt="WeJAG Technologies Official Logo"
            className="h-14 w-auto rounded-xl object-contain sm:h-16"
          />
        </div>

        <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#F5A623]/40 bg-[#F5A623]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#F5A623]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Launching 25 December 2026 &bull; 12:00 AM
        </span>

        <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Something Big Is{' '}
          <span className="text-[#F5A623]">Launching Tonight</span>
        </h1>

        <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
          WeJAG Technologies opens automatically when tonight&apos;s countdown completes. Move your
          cursor or tap anywhere on the sky to light up launch sparks.
        </p>

        {/* Countdown Tiles */}
        <div aria-live="polite" className="mt-8 grid grid-cols-3 gap-3 sm:gap-5">
          {[
            { label: 'Hours', value: pad2(timeLeft.hours) },
            { label: 'Minutes', value: pad2(timeLeft.minutes) },
            { label: 'Seconds', value: pad2(timeLeft.seconds) },
          ].map((unit) => (
            <div
              key={unit.label}
              className="flex min-w-[88px] flex-col items-center rounded-2xl border border-[#F5A623]/30 bg-[#1B3B52]/75 px-4 py-4 shadow-glow-teal backdrop-blur-md sm:min-w-[120px] sm:px-6 sm:py-6"
            >
              <span className="font-mono text-3xl font-bold tracking-tight text-white sm:text-5xl">
                {unit.value}
              </span>
              <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F5A623] sm:text-xs">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-7 text-xs text-[#CBD5E1]/80">
          {sparksLit > 0
            ? `${sparksLit} celebratory ${sparksLit === 1 ? 'spark' : 'sparks'} lit tonight`
            : 'Tap anywhere on the night sky to launch sparks'}
        </p>
      </motion.div>
    </div>
  );
}
