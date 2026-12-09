import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface Dot {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  speed: number;
  maxAlpha: number;
  color: string;
  baseRadius: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

interface MagneticDotGridProps {
  variant?: 'dark' | 'light';
  className?: string;
}

const PALETTE_COLORS = ['#FF8360', '#E8E288', '#7DCE82', '#3CDBD3'];

export function MagneticDotGrid({ variant = 'dark', className = '' }: MagneticDotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; smoothX: number; smoothY: number; active: boolean }>({
    x: -9999,
    y: -9999,
    smoothX: -9999,
    smoothY: -9999,
    active: false,
  });
  const ripplesRef = useRef<Ripple[]>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    let animationFrameId = 0;
    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    const spacing = 58;

    const buildGrid = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = offsetX + c * spacing;
          const by = offsetY + r * spacing;
          dots.push({
            baseX: bx,
            baseY: by,
            x: bx,
            y: by,
            vx: 0,
            vy: 0,
            phase: Math.random() * Math.PI * 2,
            speed: 0.008 + Math.random() * 0.026,
            maxAlpha: variant === 'dark' ? 0.14 + Math.random() * 0.34 : 0.1 + Math.random() * 0.22,
            color: PALETTE_COLORS[Math.floor(Math.random() * PALETTE_COLORS.length)],
            baseRadius: 1.1 + Math.random() * 0.8,
          });
        }
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const dot of dots) {
        ctx.beginPath();
        ctx.arc(dot.baseX, dot.baseY, dot.baseRadius, 0, Math.PI * 2);
        ctx.fillStyle = dot.color;
        ctx.globalAlpha = dot.maxAlpha * 0.6;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    buildGrid();

    if (prefersReducedMotion) {
      drawStatic();
      const onResize = () => {
        buildGrid();
        drawStatic();
      };
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }

    const magneticRadius = 195;
    const constellationLinkDist = 96;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const pointer = pointerRef.current;

      // Smooth cursor spotlight coordinates
      if (pointer.active) {
        if (pointer.smoothX < -1000) {
          pointer.smoothX = pointer.x;
          pointer.smoothY = pointer.y;
        } else {
          pointer.smoothX += (pointer.x - pointer.smoothX) * 0.18;
          pointer.smoothY += (pointer.y - pointer.smoothY) * 0.18;
        }

        // 1. Cursor Spotlight (radial halo)
        const spotlightRadius = 240;
        const grad = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          0,
          pointer.smoothX,
          pointer.smoothY,
          spotlightRadius
        );
        if (variant === 'dark') {
          grad.addColorStop(0, 'rgba(60, 219, 211, 0.14)');
          grad.addColorStop(0.45, 'rgba(125, 206, 130, 0.06)');
          grad.addColorStop(1, 'rgba(17, 25, 24, 0)');
        } else {
          grad.addColorStop(0, 'rgba(60, 219, 211, 0.16)');
          grad.addColorStop(0.45, 'rgba(255, 131, 96, 0.07)');
          grad.addColorStop(1, 'rgba(241, 245, 242, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.smoothX, pointer.smoothY, spotlightRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Click Ripples (expanding wave physics + visual rings)
      const activeRipples = ripplesRef.current;
      for (let i = activeRipples.length - 1; i >= 0; i--) {
        const rp = activeRipples[i];
        rp.radius += 5.2;
        rp.alpha *= 0.955;

        if (rp.alpha <= 0.015 || rp.radius >= rp.maxRadius) {
          activeRipples.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.strokeStyle = rp.color;
        ctx.globalAlpha = rp.alpha;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Secondary inner harmonic ring
        if (rp.radius > 18) {
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.radius * 0.68, 0, Math.PI * 2);
          ctx.strokeStyle = '#E8E288';
          ctx.globalAlpha = rp.alpha * 0.55;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      const nearbyDots: { x: number; y: number; strength: number; color: string }[] = [];

      // 3. Magnetic Dot Grid update
      for (const dot of dots) {
        dot.phase += dot.speed;
        const pulse = (Math.sin(dot.phase) + 1) * 0.5;
        const visibility = Math.max(0, (pulse - 0.34) / 0.66);

        let targetX = dot.baseX;
        let targetY = dot.baseY;
        let extraAlpha = 0;
        let radiusBoost = 0;
        let cursorStrength = 0;

        if (pointer.active) {
          const dx = pointer.smoothX - dot.baseX;
          const dy = pointer.smoothY - dot.baseY;
          const dist = Math.hypot(dx, dy);

          if (dist < magneticRadius && dist > 0.001) {
            const force = 1 - dist / magneticRadius;
            const eased = force * force;
            targetX = dot.baseX + (dx / dist) * eased * 15;
            targetY = dot.baseY + (dy / dist) * eased * 15;
            extraAlpha = eased * 0.62;
            radiusBoost = eased * 1.4;
            cursorStrength = force;
          }
        }

        // Wave push from active click ripples
        for (const rp of activeRipples) {
          const rdx = dot.baseX - rp.x;
          const rdy = dot.baseY - rp.y;
          const rDist = Math.hypot(rdx, rdy);
          const waveDelta = Math.abs(rDist - rp.radius);
          if (waveDelta < 28 && rDist > 0.001) {
            const waveForce = (1 - waveDelta / 28) * rp.alpha * 16;
            targetX += (rdx / rDist) * waveForce;
            targetY += (rdy / rDist) * waveForce;
            extraAlpha = Math.max(extraAlpha, rp.alpha * 0.85);
            radiusBoost = Math.max(radiusBoost, rp.alpha * 1.6);
          }
        }

        dot.vx += (targetX - dot.x) * 0.16;
        dot.vy += (targetY - dot.y) * 0.16;
        dot.vx *= 0.72;
        dot.vy *= 0.72;
        dot.x += dot.vx;
        dot.y += dot.vy;

        if (cursorStrength > 0.12) {
          nearbyDots.push({ x: dot.x, y: dot.y, strength: cursorStrength, color: dot.color });
        }

        const alpha = Math.min(0.95, visibility * dot.maxAlpha + extraAlpha);
        if (alpha <= 0.015) continue;

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.baseRadius + radiusBoost, 0, Math.PI * 2);
        ctx.fillStyle = dot.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
      }

      // 4. Interactive Constellation Lines between nearby magnetic dots & cursor
      if (pointer.active && nearbyDots.length > 0) {
        ctx.lineWidth = 0.85;
        for (let i = 0; i < nearbyDots.length; i++) {
          const a = nearbyDots[i];

          // Link dot to cursor when very close
          const distCursor = Math.hypot(a.x - pointer.smoothX, a.y - pointer.smoothY);
          if (distCursor < 115) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.smoothX, pointer.smoothY);
            ctx.strokeStyle = variant === 'dark' ? '#3CDBD3' : '#1B6B65';
            ctx.globalAlpha = (1 - distCursor / 115) * 0.34;
            ctx.stroke();
          }

          // Link neighboring dots to form constellation mesh
          for (let j = i + 1; j < nearbyDots.length; j++) {
            const b = nearbyDots[j];
            const distAB = Math.hypot(a.x - b.x, a.y - b.y);
            if (distAB < constellationLinkDist) {
              const linkAlpha =
                (1 - distAB / constellationLinkDist) * Math.min(a.strength, b.strength) * 0.42;
              if (linkAlpha > 0.02) {
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.strokeStyle = a.color;
                ctx.globalAlpha = linkAlpha;
                ctx.stroke();
              }
            }
          }
        }
      }

      ctx.globalAlpha = 1;
      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointerRef.current.x = x;
        pointerRef.current.y = y;
        pointerRef.current.active = true;
      } else {
        pointerRef.current.active = false;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        ripplesRef.current.push({
          x,
          y,
          radius: 4,
          maxRadius: 210,
          alpha: variant === 'dark' ? 0.65 : 0.48,
          color: PALETTE_COLORS[Math.floor(Math.random() * PALETTE_COLORS.length)],
        });
      }
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    const resizeObserver = new ResizeObserver(() => {
      buildGrid();
    });
    resizeObserver.observe(parent);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    parent.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      parent.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [prefersReducedMotion, variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
}
