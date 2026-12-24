import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const PALETTE = ['#F5A623', '#FFD166', '#FFFFFF', '#38BDF8'];

function randomRange(min, max) {
  return Math.random() * (max - min) + min;
}

function pickColor() {
  return PALETTE[Math.floor(Math.random() * PALETTE.length)];
}

/**
 * Full-screen celebratory Welcome Overlay:
 * - Blurs the underlying homepage while active
 * - Plain, box-free welcome typography floating directly over the blurred backdrop
 * - Dense 60fps HTML5 Canvas sky crackers (fireworks) + shimmering glitters
 */
export function WelcomeOverlay({ isOpen, onComplete }) {
  const canvasRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);
    window.setTimeout(() => {
      onComplete();
    }, 380);
  }, [isClosing, onComplete]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, handleClose]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Dense Full-Screen HTML5 Canvas Fireworks + Glitter Engine
  useEffect(() => {
    if (!isOpen || prefersReducedMotion) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const isMobile = width < 768;

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const rockets = [];
    const sparks = [];
    const glitters = [];

    // Dense shimmering glitters across the full viewport
    const glitterCount = isMobile ? 110 : 200;
    for (let i = 0; i < glitterCount; i++) {
      glitters.push({
        x: randomRange(0, width),
        y: randomRange(0, height),
        vx: randomRange(-0.35, 0.35),
        vy: randomRange(0.3, 0.95),
        size: randomRange(2.2, 5.2),
        rotation: randomRange(0, Math.PI * 2),
        rotSpeed: randomRange(-0.055, 0.055),
        twinklePhase: randomRange(0, Math.PI * 2),
        twinkleSpeed: randomRange(0.05, 0.13),
        swayPhase: randomRange(0, Math.PI * 2),
        color: pickColor(),
      });
    }

    const createBurst = (x, y, countMultiplier = 1) => {
      const baseCount = isMobile ? randomRange(42, 62) : randomRange(62, 95);
      const count = Math.floor(baseCount * countMultiplier);
      const primaryColor = pickColor();
      const secondaryColor = pickColor();

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + randomRange(-0.08, 0.08);
        const layerSpeed =
          i % 3 === 0
            ? randomRange(3.2, 7.4)
            : i % 3 === 1
              ? randomRange(1.8, 4.8)
              : randomRange(0.9, 2.6);
        sparks.push({
          x,
          y,
          prevX: x,
          prevY: y,
          vx: Math.cos(angle) * layerSpeed,
          vy: Math.sin(angle) * layerSpeed,
          gravity: 0.06,
          drag: 0.966,
          alpha: 1,
          decay: randomRange(0.011, 0.02),
          size: randomRange(1.6, 3.3),
          color: i % 3 === 0 ? secondaryColor : primaryColor,
        });
      }
    };

    const launchRocket = (targetYOverride) => {
      const startX = randomRange(width * 0.08, width * 0.92);
      const targetY = targetYOverride ?? randomRange(height * 0.12, height * 0.48);
      rockets.push({
        x: startX,
        y: height + 10,
        prevX: startX,
        prevY: height + 10,
        vx: randomRange(-1.4, 1.4),
        vy: -randomRange(10, 14.5),
        targetY,
        color: pickColor(),
      });
    };

    // Initial celebratory salvo: 5 rockets + dual radial bursts
    launchRocket(height * 0.22);
    launchRocket(height * 0.3);
    launchRocket(height * 0.18);
    launchRocket(height * 0.28);
    launchRocket(height * 0.35);
    createBurst(width * 0.35, height * 0.42, 0.85);
    createBurst(width * 0.65, height * 0.42, 0.85);

    let nextLaunchTime = performance.now() + randomRange(350, 700);
    let rafId = 0;

    const animate = (now) => {
      ctx.clearRect(0, 0, width, height);

      if (now >= nextLaunchTime) {
        launchRocket();
        if (Math.random() > 0.45) {
          launchRocket();
        }
        nextLaunchTime = now + randomRange(320, 750);
      }

      // Update & draw rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.prevX = r.x;
        r.prevY = r.y;
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.11;

        ctx.save();
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2.4;
        ctx.shadowColor = r.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.moveTo(r.prevX, r.prevY);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();
        ctx.restore();

        if (r.y <= r.targetY || r.vy >= -1.2) {
          createBurst(r.x, r.y);
          rockets.splice(i, 1);
        }
      }

      // Update & draw firework sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.prevX = s.x;
        s.prevY = s.y;
        s.vx *= s.drag;
        s.vy *= s.drag;
        s.vy += s.gravity;
        s.x += s.vx;
        s.y += s.vy;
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

      // Update & draw shimmering glitters
      for (let i = 0; i < glitters.length; i++) {
        const g = glitters[i];
        g.swayPhase += 0.028;
        g.twinklePhase += g.twinkleSpeed;
        g.rotation += g.rotSpeed;
        g.x += g.vx + Math.sin(g.swayPhase) * 0.4;
        g.y += g.vy;

        if (g.y > height + 10) {
          g.y = -10;
          g.x = randomRange(0, width);
        }
        if (g.x < -10) g.x = width + 10;
        if (g.x > width + 10) g.x = -10;

        const twinkle = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(g.twinklePhase));
        const scaleX = Math.cos(g.rotation);

        ctx.save();
        ctx.translate(g.x, g.y);
        ctx.rotate(g.rotation);
        ctx.scale(scaleX, 1);
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = g.color;
        ctx.shadowColor = g.color;
        ctx.shadowBlur = 6;
        ctx.fillRect(-g.size / 2, -g.size / 2, g.size, g.size * 0.72);
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [isOpen, prefersReducedMotion]);

  if (!isOpen) return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to WeJAG Technologies"
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: isClosing ? 0 : 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#112737]/75 backdrop-blur-md"
    >
      {/* Full-Screen Canvas Layer (Crackers & Glitters) */}
      {!prefersReducedMotion ? (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 h-full w-full"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(245,166,35,0.16),transparent_60%)]"
        />
      )}

      {/* Subtle Top-Right Close Button */}
      <button
        type="button"
        onClick={handleClose}
        aria-label="Close welcome overlay"
        className="fixed right-6 top-6 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#CBD5E1] transition-colors hover:bg-white/20 hover:text-white"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Box-Free Centered Welcome Content Directly on Screen */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9, y: 16 }}
        animate={
          isClosing
            ? { opacity: 0, scale: 0.94, y: 8 }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0.2 }
            : { type: 'spring', stiffness: 260, damping: 22 }
        }
        className="relative z-10 w-[90%] max-w-2xl px-4 text-center"
      >
        {/* Official Company Logo */}
        <div className="mx-auto inline-flex items-center justify-center overflow-hidden rounded-2xl bg-white/95 p-2 shadow-glow-amber">
          <img
            src="/assets/logo.jpeg"
            alt="WeJAG Technologies Official Logo"
            className="h-14 w-auto rounded-xl object-contain sm:h-16"
          />
        </div>

        {/* Eyebrow */}
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.32em] text-[#F5A623] drop-shadow">
          WELCOME
        </p>

        {/* Headline */}
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
          Welcome to{' '}
          <span className="text-[#F5A623]">WeJAG Technologies</span>
        </h2>

        {/* Subtext */}
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#CBD5E1] drop-shadow sm:text-lg">
          We&apos;re excited to have you here. Explore our solutions and let&apos;s turn your
          ideas into reality.
        </p>

        {/* Primary CTA Button */}
        <div className="mt-9">
          <button
            type="button"
            onClick={handleClose}
            className="btn-primary px-9 py-4 text-sm shadow-glow-amber sm:text-base"
          >
            Enter Website
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
