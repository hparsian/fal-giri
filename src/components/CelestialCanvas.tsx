import { useEffect, useRef } from 'react';

interface CelestialCanvasProps {
  className?: string;
  density?: number;
}

export function CelestialCanvas({ className = '', density = 65 }: CelestialCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = 0;
    let height = 0;

    interface Star {
      x: number;
      y: number;
      r: number;
      alpha: number;
      speed: number;
      phase: number;
      vx: number;
      vy: number;
      gold: boolean;
    }

    let stars: Star[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(110, Math.max(28, Math.floor((width * height) / (18000 / (density / 65)))));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.4,
        alpha: Math.random() * 0.6 + 0.2,
        speed: Math.random() * 0.015 + 0.005,
        phase: Math.random() * Math.PI * 2,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.08,
        gold: Math.random() > 0.42,
      }));
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle constellation lines between nearby gold stars
      ctx.lineWidth = 0.6;
      for (let i = 0; i < stars.length; i += 1) {
        const a = stars[i];
        if (!a.gold) continue;
        for (let j = i + 1; j < stars.length; j += 1) {
          const b = stars[j];
          if (!b.gold) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 115) {
            const opacity = (1 - dist / 115) * 0.14;
            ctx.strokeStyle = `rgba(214, 179, 106, ${opacity.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw twinkling star particles
      for (const s of stars) {
        if (!prefersReduced) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x < -5) s.x = width + 5;
          if (s.x > width + 5) s.x = -5;
          if (s.y < -5) s.y = height + 5;
          if (s.y > height + 5) s.y = -5;
        }
        const twinkle = prefersReduced
          ? s.alpha
          : s.alpha * (0.55 + 0.45 * Math.sin(time * s.speed * 0.1 + s.phase));
        ctx.fillStyle = s.gold
          ? `rgba(240, 220, 167, ${twinkle.toFixed(3)})`
          : `rgba(235, 240, 255, ${(twinkle * 0.7).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    rafId = window.requestAnimationFrame(draw);
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
