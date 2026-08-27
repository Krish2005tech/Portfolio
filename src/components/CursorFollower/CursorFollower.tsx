import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../utils/prefersReducedMotion';

type CursorState = 'default' | 'project' | 'link';

interface Position {
  x: number;
  y: number;
}

const isTouchDevice =
  typeof window !== 'undefined' &&
  ('ontouchstart' in window || navigator.maxTouchPoints > 0);

export const CursorFollower: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [active, setActive] = useState(false);
  const [state, setState] = useState<CursorState>('default');

  // Refs for high-frequency updates (avoid re-render on every mousemove)
  const dotRef = useRef<HTMLDivElement | null>(null);
  const followerRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);
  const targetPosRef = useRef<Position>({ x: 0, y: 0 });
  const followerPosRef = useRef<Position>({ x: 0, y: 0 });

  useEffect(() => {
    if (isTouchDevice || prefersReducedMotion) return;

    const dot = dotRef.current;
    const follower = followerRef.current;
    const label = labelRef.current;
    if (!dot || !follower || !label) return;

    const canvas = document.documentElement;
    const light = canvas.classList.contains('dark') ? '#f3f6f8' : '#1a1a1a';
    const dotColor = light;
    const followerColor = light;
    const labelColor = light;

    dot.style.background = dotColor;
    follower.style.borderColor = followerColor;
    label.style.color = labelColor;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    let rafId = 0;
    const loop = () => {
      const mx = targetPosRef.current.x;
      const my = targetPosRef.current.y;

      // Solid dot tracks cursor closely
      dot.style.transform = `translate(${mx - dot.offsetWidth / 2}px, ${my - dot.offsetHeight / 2}px)`;

      // Follower trails with interpolation (slight physical lag)
      const fx = lerp(followerPosRef.current.x, mx, 0.18);
      const fy = lerp(followerPosRef.current.y, my, 0.18);
      followerPosRef.current = { x: fx, y: fy };
      follower.style.transform = `translate(${fx - follower.offsetWidth / 2}px, ${fy - follower.offsetHeight / 2}px)`;

      // Label sits a touch below-right of the cursor
      label.style.transform = `translate(${fx + 18}px, ${fy + 18}px)`;

      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    const onMouseMove = (e: MouseEvent) => {
      if (!active) setActive(true);
      targetPosRef.current = { x: e.clientX, y: e.clientY };
      followerPosRef.current = { x: e.clientX, y: e.clientY };
    };

    // Use event delegation to detect hover targets
    const onMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('[data-cursor], a, button');
      if (!target) {
        setState('default');
        return;
      }
      const cursorAttr = (target as HTMLElement).getAttribute('data-cursor');
      if (cursorAttr === 'project') setState('project');
      else if (cursorAttr === 'link') setState('link');
      else setState('default');
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onMouseOver);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, prefersReducedMotion]);

  // Hide if touch device or reduced-motion preference (fall back to default cursor)
  if (isTouchDevice || prefersReducedMotion) return null;

  const label = state === 'project' ? 'VIEW ↗' : state === 'link' ? 'OPEN ↗' : null;

  return (
    <>
      {/* Small solid dot */}
      <div
        ref={dotRef}
        className='fixed top-0 left-0 pointer-events-none rounded-full bg-ink dark:bg-light'
        style={{
          width: 7,
          height: 7,
          zIndex: 99999,
          opacity: active ? 1 : 0,
          transition: 'opacity 0.2s',
        }}
      />
      {/* Delayed follower */}
      <div
        ref={followerRef}
        className='fixed top-0 left-0 pointer-events-none rounded-full border'
        style={{
          width: 34,
          height: 34,
          zIndex: 99998,
          borderWidth: 1,
          opacity: active ? (state === 'project' ? 0.6 : 0.4) : 0,
          mixBlendMode: 'difference',
          transition: 'opacity 0.3s, border-color 0.3s',
        }}
      />
      {/* Contextual label */}
      <div
        ref={labelRef}
        className='fixed top-0 left-0 pointer-events-none font-mono text-[11px] tracking-widest'
        style={{
          zIndex: 99997,
          opacity: label ? (active ? 1 : 0) : 0,
          transition: 'opacity 0.25s',
          mixBlendMode: 'difference',
          transform: 'translate(10px, 10px)',
        }}
      >
        {label}
      </div>
    </>
  );
};