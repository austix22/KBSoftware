import { useEffect, useRef } from 'react';

export function AnimatedDotGridBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const spacing = 28;

    const pointer = {
      x: width * 0.5,
      y: height * 0.4,
      targetX: width * 0.5,
      targetY: height * 0.4,
      strength: 0,
      active: false,
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    const drawFrame = (timeSec: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);

      if (dt > 0) {
        const lerp = Math.min(1, dt * 6);
        pointer.x += (pointer.targetX - pointer.x) * lerp;
        pointer.y += (pointer.targetY - pointer.y) * lerp;
        const targetStrength = pointer.active ? 1 : 0;
        pointer.strength += (targetStrength - pointer.strength) * Math.min(1, dt * 4);
      }

      // Very soft ambient emerald wash in the top corner
      const maxDim = Math.max(width, height);
      const ambientGlow = ctx.createRadialGradient(
        width * 0.72,
        height * 0.22,
        0,
        width * 0.72,
        height * 0.22,
        maxDim * 0.48
      );
      ambientGlow.addColorStop(0, 'rgba(16, 185, 129, 0.045)');
      ambientGlow.addColorStop(1, 'rgba(13, 17, 16, 0)');
      ctx.fillStyle = ambientGlow;
      ctx.fillRect(0, 0, width, height);

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) * 0.5;
      const offsetY = (height - (rows - 1) * spacing) * 0.5;

      // Single slow, graceful diagonal light wave gliding across the dot grid
      const diagSpan = width + height * 0.65;
      const sweepPos = ((timeSec * 82) % (diagSpan + 520)) - 260;
      const sweepWidth = 190;

      const pointerRadius = 155;

      for (let r = 0; r < rows; r++) {
        const y = offsetY + r * spacing;

        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * spacing;

          // Smooth diagonal wave with subtle organic curve
          const waveBend = Math.sin(y * 0.0055 + timeSec * 0.35) * 32;
          const diagDist = Math.abs(x + y * 0.65 + waveBend - sweepPos);
          const sweepEnergy =
            diagDist < sweepWidth
              ? Math.pow(Math.cos((diagDist / sweepWidth) * (Math.PI * 0.5)), 2)
              : 0;

          // Subtle cursor illumination
          let cursorEnergy = 0;
          if (pointer.strength > 0.01) {
            const pDist = Math.hypot(x - pointer.x, y - pointer.y);
            if (pDist < pointerRadius) {
              cursorEnergy =
                Math.pow(1 - pDist / pointerRadius, 2) * pointer.strength * 0.85;
            }
          }

          const energy = Math.min(1, Math.max(sweepEnergy, cursorEnergy));

          if (energy < 0.03) {
            // Clearly visible crisp base dot grid
            ctx.fillStyle = 'rgba(156, 163, 175, 0.28)';
            ctx.beginPath();
            ctx.arc(x, y, 1.25, 0, Math.PI * 2);
            ctx.fill();
            continue;
          }

          // Smooth, subtle shift from resting grey-mint toward emerald (#10B981) and soft mint (#A7F3D0)
          const cr = Math.round(156 + (16 - 156) * energy * 0.85 + 38 * energy * energy);
          const cg = Math.round(163 + (185 - 163) * energy + 28 * energy * energy);
          const cb = Math.round(175 + (129 - 175) * energy * 0.65 + 32 * energy * energy);

          const dotRadius = 1.25 + energy * 0.35;
          const dotAlpha = 0.28 + energy * 0.34;

          if (energy > 0.45) {
            ctx.fillStyle = `rgba(16, 185, 129, ${(energy * 0.065).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, dotRadius * 2.1, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${dotAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    if (reducedMotion) {
      drawFrame(3.2, 0);
      return () => {
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerleave', handlePointerLeave);
      };
    }

    let rafId = 0;
    let lastNow = performance.now();

    const loop = (now: number) => {
      rafId = window.requestAnimationFrame(loop);
      if (document.hidden) {
        lastNow = now;
        return;
      }
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;
      drawFrame(now * 0.001, dt);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0D1110]"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 95% 88% at 50% 35%, rgba(13, 17, 16, 0.02) 0%, rgba(13, 17, 16, 0.42) 100%)',
        }}
      />
    </div>
  );
}
