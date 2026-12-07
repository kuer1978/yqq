import React, { useEffect, useRef } from 'react';

/**
 * Subtle, ultra-refined 60fps micro-nano bubble field for the Hero section.
 * Zero React re-render overhead; respects prefers-reduced-motion.
 */
const BubbleCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = (canvas.width = canvas.offsetWidth * Math.min(window.devicePixelRatio || 1, 2));
    let height = (canvas.height = canvas.offsetHeight * Math.min(window.devicePixelRatio || 1, 2));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: width * 0.5, y: height * 0.5, active: false };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth * dpr;
      height = canvas.height = canvas.offsetHeight * dpr;
    };

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) * dpr;
      pointer.y = (e.clientY - rect.top) * dpr;
      pointer.active = true;
    };

    const handleLeave = () => {
      pointer.active = false;
    };

    const count = prefersReduced ? 18 : 56;
    const bubbles = Array.from({ length: count }, (_, idx) => {
      const seed = (idx + 1) * 137.508;
      const frac = (n) => n - Math.floor(n);
      const r = (1.1 + frac(Math.sin(seed) * 43758.5453) * 3.4) * dpr;
      return {
        x: frac(Math.sin(seed * 1.3) * 19283.23) * width,
        y: frac(Math.cos(seed * 2.1) * 49123.11) * height,
        r,
        vy: (0.18 + frac(Math.sin(seed * 3.7) * 9812.7) * 0.48) * dpr,
        phase: seed,
        amp: (0.15 + frac(Math.cos(seed * 0.7) * 3141.5) * 0.35) * dpr,
        alpha: 0.14 + frac(Math.sin(seed * 4.3) * 7711.9) * 0.34,
        tint: idx % 5 === 0 ? '134, 239, 172' : '125, 211, 252',
      };
    });

    const render = (t) => {
      ctx.clearRect(0, 0, width, height);
      const time = t * 0.0008;

      for (const b of bubbles) {
        if (!prefersReduced) {
          b.y -= b.vy;
          b.x += Math.sin(time + b.phase) * b.amp;

          if (pointer.active) {
            const dx = b.x - pointer.x;
            const dy = b.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            const radius = 180 * dpr;
            if (distSq < radius * radius && distSq > 1) {
              const force = (1 - Math.sqrt(distSq) / radius) * 0.35 * dpr;
              b.x += (dx / Math.sqrt(distSq)) * force;
              b.y += (dy / Math.sqrt(distSq)) * force;
            }
          }

          if (b.y < -b.r * 4) {
            b.y = height + b.r * 4;
          }
          if (b.x < -20) b.x = width + 20;
          if (b.x > width + 20) b.x = -20;
        }

        const grad = ctx.createRadialGradient(
          b.x - b.r * 0.3,
          b.y - b.r * 0.3,
          b.r * 0.1,
          b.x,
          b.y,
          b.r * 1.4
        );
        grad.addColorStop(0, `rgba(255, 255, 255, ${Math.min(b.alpha + 0.25, 0.72)})`);
        grad.addColorStop(0.55, `rgba(${b.tint}, ${b.alpha})`);
        grad.addColorStop(1, `rgba(${b.tint}, 0)`);

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * 1.4, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      if (!prefersReduced) {
        animationId = requestAnimationFrame(render);
      }
    };

    animationId = requestAnimationFrame(render);
    window.addEventListener('resize', handleResize);
    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('mouseleave', handleLeave);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMove);
      canvas.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-auto z-[2] opacity-85"
    />
  );
};

export default BubbleCanvas;
