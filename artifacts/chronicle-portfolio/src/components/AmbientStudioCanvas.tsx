import { useEffect, useRef } from 'react';

type AmbientStudioCanvasProps = {
  isDark: boolean;
};

/**
 * Subtle Gemini-inspired ambient atmospheric layer:
 * slow breathing radial light washes + whisper-quiet pointer-reactive dot matrix.
 * Compositor-friendly and respects prefers-reduced-motion.
 */
export function AmbientStudioCanvas({ isDark }: AmbientStudioCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.25, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = e.clientX / Math.max(width, 1);
      pointerRef.current.y = e.clientY / Math.max(height, 1);
      pointerRef.current.active = true;
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    let smoothX = 0.5;
    let smoothY = 0.22;

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const t = time * 0.00025;
      const targetX = pointerRef.current.active ? pointerRef.current.x : 0.52 + Math.sin(t) * 0.1;
      const targetY = pointerRef.current.active ? pointerRef.current.y : 0.2 + Math.cos(t * 0.8) * 0.06;
      smoothX += (targetX - smoothX) * 0.03;
      smoothY += (targetY - smoothY) * 0.03;

      // Primary subtle aurora orb (Cobalt / Sapphire)
      const g1 = ctx.createRadialGradient(
        width * smoothX,
        height * Math.min(smoothY, 0.55),
        0,
        width * smoothX,
        height * Math.min(smoothY, 0.55),
        Math.max(width, height) * 0.45,
      );
      if (isDark) {
        g1.addColorStop(0, 'rgba(66, 133, 244, 0.14)');
        g1.addColorStop(0.45, 'rgba(99, 102, 241, 0.06)');
        g1.addColorStop(1, 'rgba(12, 14, 18, 0)');
      } else {
        g1.addColorStop(0, 'rgba(66, 133, 244, 0.11)');
        g1.addColorStop(0.5, 'rgba(124, 58, 237, 0.04)');
        g1.addColorStop(1, 'rgba(248, 250, 253, 0)');
      }
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      // Secondary opposing soft sky/violet wash
      const g2 = ctx.createRadialGradient(
        width * (0.82 - Math.cos(t * 0.7) * 0.06),
        height * 0.12,
        0,
        width * (0.82 - Math.cos(t * 0.7) * 0.06),
        height * 0.12,
        Math.max(width, height) * 0.36,
      );
      if (isDark) {
        g2.addColorStop(0, 'rgba(167, 139, 250, 0.09)');
        g2.addColorStop(0.55, 'rgba(56, 189, 248, 0.04)');
        g2.addColorStop(1, 'rgba(12, 14, 18, 0)');
      } else {
        g2.addColorStop(0, 'rgba(14, 165, 233, 0.08)');
        g2.addColorStop(0.55, 'rgba(139, 92, 246, 0.04)');
        g2.addColorStop(1, 'rgba(248, 250, 253, 0)');
      }
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural dot grid fading toward the bottom
      const spacing = 44;
      const dotRadius = 0.9;
      const maxFadeY = height * 0.72;
      const baseAlpha = isDark ? 0.11 : 0.14;
      const dotRgb = isDark ? '148, 163, 184' : '71, 85, 105';

      for (let y = spacing / 2; y < maxFadeY; y += spacing) {
        const yFade = Math.max(0, 1 - y / maxFadeY);
        for (let x = spacing / 2; x < width; x += spacing) {
          const dx = x - width * smoothX;
          const dy = y - height * smoothY;
          const dist = Math.hypot(dx, dy);
          const focusBoost = dist < 220 ? (1 - dist / 220) * 0.24 : 0;
          const alpha = (baseAlpha + focusBoost) * yFade;
          if (alpha > 0.01) {
            ctx.fillStyle = `rgba(${dotRgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (!prefersReduced) {
        animId = window.requestAnimationFrame(draw);
      }
    };

    animId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
