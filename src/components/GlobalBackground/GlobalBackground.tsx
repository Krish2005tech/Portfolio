
import React, { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../../utils/prefersReducedMotion";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

const NODE_COUNT = 150;
const SPEED = 0.85;

export const GlobalBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const nodes: Node[] = [];
    const isDark = () =>
      typeof document !== "undefined" &&
      document.documentElement.classList.contains("dark");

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

    const initNodes = () => {
      const docHeight = document.documentElement.scrollHeight || window.innerHeight;
      nodes.length = 0;
      for (let i = 0; i < NODE_COUNT; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * docHeight,
          vx: (Math.random() - 0.5) * SPEED,
          vy: (Math.random() - 0.5) * SPEED,
          radius: Math.random() * 2 + 2,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      const docHeight = document.documentElement.scrollHeight || window.innerHeight;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const dark = isDark();
      const nodeColor = dark ? "20, 250, 250" : "100, 0, 0";
      
      // Draw particles
      ctx.fillStyle = `rgba(${nodeColor}, ${dark ? 0.45 : 0.2})`;
      
      for (const n of nodes) {
        // Move particles
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > docHeight) n.vy *= -1;

        // Render relative to scroll position
        const renderY = n.y - scrollY;

        // Only draw if visible on screen
        if (renderY >= -n.radius && renderY <= height + n.radius) {
          ctx.beginPath();
          ctx.arc(n.x, renderY, n.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    resize();
    initNodes();
    
    if (prefersReducedMotion) {
       draw();
       cancelAnimationFrame(rafId);
    } else {
       rafId = requestAnimationFrame(draw);
    }

    const onResize = () => { resize(); initNodes(); };
    window.addEventListener("resize", onResize);
    
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none opacity-40 dark:opacity-40"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  );
};
