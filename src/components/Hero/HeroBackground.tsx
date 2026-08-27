
import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../utils/prefersReducedMotion';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

const NODE_COUNT = 40;
const LINK_DISTANCE = 150;
const LINK_OPACITY_MAX = 0.55;
const MOUSE_RADIUS = 140;
const MOUSE_SHIFT = 20;
const HERO_SPEED = 0.55;

const isTouchDevice =
  typeof window !== 'undefined' &&
  ('ontouchstart' in window || navigator.maxTouchPoints > 0);

export const HeroBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const nodes: Node[] = [];
    const mouse = { x: -9999, y: -9999 };

    const isDark = () =>
      typeof document !== 'undefined' &&
      document.documentElement.classList.contains('dark');

    const resize = (parent: HTMLElement) => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initNodes = () => {
      nodes.length = 0;
      for (let i = 0; i < NODE_COUNT; i++) {
        nodes.push({
          x: width * (0.05 + Math.random() * 0.9),
          y: height * (0.05 + Math.random() * 0.9),
          vx: (Math.random() - 0.5) * HERO_SPEED,
          vy: (Math.random() - 0.5) * HERO_SPEED,
          radius: Math.random() * 1.8 + 1.2,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const dark = isDark();
      const accentRGB = dark ? '34, 211, 238' : '85, 60, 45';
      const lineColor = dark ? accentRGB : '40, 40, 40';
      const nodeColor = dark ? accentRGB : '30, 30, 30';

      const renderedPositions = nodes.map(n => {
        // Move freely
        n.x += n.vx;
        n.y += n.vy;

        // Bounce off bounds
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        // Mouse push interaction
        let px = 0;
        let py = 0;
        const dx = n.x - mouse.x;
        const dy = n.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < MOUSE_RADIUS && dist > 0.001) {
          const strength = (1 - dist / MOUSE_RADIUS) * MOUSE_SHIFT;
          px = (dx / dist) * strength;
          py = (dy / dist) * strength;
        }

        return {
          node: n,
          x: n.x + px,
          y: n.y + py
        };
      });

      // Draw lines between nodes
      for (let i = 0; i < renderedPositions.length; i++) {
        for (let j = i + 1; j < renderedPositions.length; j++) {
          const a = renderedPositions[i];
          const b = renderedPositions[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DISTANCE) {
            const alpha = (1 - dist / LINK_DISTANCE) * LINK_OPACITY_MAX;
            ctx.strokeStyle = `rgba(${lineColor}, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const rp of renderedPositions) {
        const n = rp.node;
        const alpha = dark ? 0.6 : 0.55;
        ctx.fillStyle = `rgba(${nodeColor}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, n.radius, 0, Math.PI * 2);
        ctx.fill();

        if (dark && n.radius > 2.0) {
          ctx.fillStyle = `rgba(${accentRGB}, 0.12)`;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, n.radius * 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    const parent = canvas.parentElement;
    if (!parent) return;
    resize(parent);
    initNodes();

    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(draw);
    }

    const onResize = () => { if (parent) resize(parent); initNodes(); };
    const onPointerMove = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onPointerLeave = () => { mouse.x = -9999; mouse.y = -9999; };

    window.addEventListener('resize', onResize);
    if (!isTouchDevice) {
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerout', onPointerLeave);
    }
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerout', onPointerLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className='absolute inset-0 pointer-events-none opacity-80 dark:opacity-80'
      aria-hidden='true'
    />
  );
};
