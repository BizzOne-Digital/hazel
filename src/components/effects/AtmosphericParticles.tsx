"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Props = {
  className?: string;
  mode?: "heat" | "cool" | "mixed";
  density?: number;
};

/** Lightweight canvas particles — heat dust or cool airflow lines */
export function AtmosphericParticles({
  className,
  mode = "heat",
  density = 28,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    type Particle = {
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      a: number;
    };

    let particles: Particle[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const { width, height } = parent.getBoundingClientRect();
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(density, Math.floor((width * height) / 18000));
      particles = Array.from({ length: count }, () => createParticle(width, height));
    };

    const createParticle = (w: number, h: number): Particle => {
      const isCool = mode === "cool" || (mode === "mixed" && Math.random() > 0.45);
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: isCool ? 0.6 + Math.random() * 1.4 : 0.8 + Math.random() * 2.2,
        vx: isCool ? 0.15 + Math.random() * 0.45 : (Math.random() - 0.5) * 0.25,
        vy: isCool ? (Math.random() - 0.5) * 0.2 : -0.15 - Math.random() * 0.35,
        a: 0.15 + Math.random() * 0.35,
      };
    };

    const draw = () => {
      if (!running) return;
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        const cool = mode === "cool" || (mode === "mixed" && p.vx > 0.2);
        ctx.beginPath();
        if (cool) {
          ctx.strokeStyle = `rgba(111, 156, 152, ${p.a})`;
          ctx.lineWidth = 1;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + 10 + p.r * 4, p.y);
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(217, 190, 150, ${p.a})`;
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        running = entry.isIntersecting;
        if (running) raf = requestAnimationFrame(draw);
        else cancelAnimationFrame(raf);
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      io.disconnect();
    };
  }, [reduced, mode, density]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 1,
      }}
    />
  );
}
