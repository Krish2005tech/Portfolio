import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../utils/prefersReducedMotion';

/**
 * "Living network": a page-wide constellation of nodes on three depth layers.
 * - Nodes drift slowly; nearby nodes link with fading edges.
 * - Data packets travel along edges, so the network looks like it is carrying traffic.
 * - The cursor acts as a node: it links to its neighbours and sends packets to them (it never pushes nodes).
 * - Scrolling moves the layers at different speeds (parallax), so the whole page feels alive.
 */

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  z: number; // depth: 0.35 (far) .. 1 (near)
  pulse: number; // 0..1 glow when a packet arrives
}

interface Packet {
  from: number; // node index, -1 = cursor
  to: number;
  t: number;
  speed: number;
}

const LINK = 150;
const MOUSE_LINK = 200;
const MAX_PACKETS = 14;

type Palette = { line: string; node: string; packet: string; lineAlpha: number; nodeAlpha: number };

const readPalette = (): Palette => {
  const dark = document.documentElement.classList.contains('dark');
  const accent = getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim().split(/\s+/).join(',');
  return dark
    ? { line: accent, node: accent, packet: accent, lineAlpha: 0.22, nodeAlpha: 0.7 }
    : { line: '30,41,59', node: '30,41,59', packet: accent, lineAlpha: 0.18, nodeAlpha: 0.55 };
};

export const NetworkBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let nodes: Node[] = [];
    const packets: Packet[] = [];
    const mouse = { x: -1e4, y: -1e4, active: false };
    let lastScroll = window.scrollY;
    let palette = readPalette();
    let lastSpawn = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(110, Math.max(40, (w * h) / 14000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        z: 0.35 + Math.random() * 0.65,
        pulse: 0,
      }));
      packets.length = 0;
    };

    const pos = (i: number) => (i === -1 ? { x: mouse.x, y: mouse.y } : nodes[i]);

    const spawnPacket = () => {
      if (packets.length >= MAX_PACKETS) return;
      // Prefer the cursor as a source when it is active.
      if (mouse.active && Math.random() < 0.45) {
        const near = nodes
          .map((n, i) => ({ i, d: Math.hypot(n.x - mouse.x, n.y - mouse.y) }))
          .filter((o) => o.d < MOUSE_LINK);
        if (near.length) {
          const pick = near[(Math.random() * near.length) | 0];
          packets.push({ from: -1, to: pick.i, t: 0, speed: 0.025 });
          return;
        }
      }
      const a = (Math.random() * nodes.length) | 0;
      const na = nodes[a];
      const candidates: number[] = [];
      nodes.forEach((n, i) => {
        if (i !== a && Math.abs(n.z - na.z) < 0.3 && Math.hypot(n.x - na.x, n.y - na.y) < LINK) candidates.push(i);
      });
      if (candidates.length) packets.push({ from: a, to: candidates[(Math.random() * candidates.length) | 0], t: 0, speed: 0.012 + Math.random() * 0.01 });
    };

    const frame = (time: number) => {
      ctx.clearRect(0, 0, w, h);

      // Scroll parallax: near nodes move more than far ones, wrapping vertically.
      const scroll = window.scrollY;
      const dScroll = scroll - lastScroll;
      lastScroll = scroll;

      for (const n of nodes) {
        if (!reduced) {
          n.x += n.vx;
          n.y += n.vy - dScroll * n.z * 0.35;
        }
        if (n.x < -20) n.x = w + 20;
        if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20;
        if (n.y > h + 20) n.y = -20;
        n.pulse *= 0.94;
      }

      // Edges (only between nodes on similar depth, so layers read as separate planes).
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          if (Math.abs(a.z - b.z) > 0.3) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > LINK * LINK) continue;
          const alpha = (1 - Math.sqrt(d2) / LINK) * palette.lineAlpha * ((a.z + b.z) / 2);
          ctx.strokeStyle = `rgba(${palette.line},${alpha})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Cursor links (the cursor is a node; it does not move anything).
      if (mouse.active) {
        for (const n of nodes) {
          const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
          if (d > MOUSE_LINK) continue;
          ctx.strokeStyle = `rgba(${palette.packet},${(1 - d / MOUSE_LINK) * 0.45})`;
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(n.x, n.y);
          ctx.stroke();
        }
      }

      // Nodes
      for (const n of nodes) {
        const r = 0.8 + n.z * 1.6;
        if (n.pulse > 0.02) {
          ctx.fillStyle = `rgba(${palette.packet},${n.pulse * 0.35})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, r + 7 * n.pulse, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(${palette.node},${palette.nodeAlpha * n.z})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Packets
      if (!reduced) {
        if (time - lastSpawn > 260) {
          spawnPacket();
          lastSpawn = time;
        }
        for (let k = packets.length - 1; k >= 0; k--) {
          const p = packets[k];
          if (p.from === -1 && !mouse.active) {
            packets.splice(k, 1);
            continue;
          }
          const a = pos(p.from);
          const b = nodes[p.to];
          if (Math.hypot(a.x - b.x, a.y - b.y) > MOUSE_LINK + 20) {
            packets.splice(k, 1);
            continue;
          }
          p.t += p.speed;
          if (p.t >= 1) {
            b.pulse = 1;
            packets.splice(k, 1);
            continue;
          }
          const x = a.x + (b.x - a.x) * p.t;
          const y = a.y + (b.y - a.y) * p.t;
          const tx = a.x + (b.x - a.x) * Math.max(0, p.t - 0.18);
          const ty = a.y + (b.y - a.y) * Math.max(0, p.t - 0.18);
          const grad = ctx.createLinearGradient(tx, ty, x, y);
          grad.addColorStop(0, `rgba(${palette.packet},0)`);
          grad.addColorStop(1, `rgba(${palette.packet},0.9)`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(x, y);
          ctx.stroke();
          ctx.lineWidth = 1;
          ctx.fillStyle = `rgba(${palette.packet},1)`;
          ctx.beginPath();
          ctx.arc(x, y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
        raf = requestAnimationFrame(frame);
      }
    };

    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    };

    resize();
    start();

    const onResize = () => {
      resize();
      start();
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      if (reduced) start();
    };
    const onLeave = () => {
      mouse.active = false;
      if (reduced) start();
    };
    const onVisibility = () => (document.hidden ? cancelAnimationFrame(raf) : start());
    const onScroll = () => reduced && start();
    const themeObserver = new MutationObserver(() => {
      palette = readPalette();
      start();
    });

    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      themeObserver.disconnect();
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className='fixed inset-0 pointer-events-none' style={{ zIndex: 0 }} aria-hidden='true' />;
};
