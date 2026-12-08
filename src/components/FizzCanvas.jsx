"use client";

import { useEffect, useRef } from "react";

export function FizzCanvas({
  mode = "gold-embers",
  color = "#d4af37",
  density = 28,
  className = "",
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const particles = [];

    const spawnParticle = (initial = false) => {
      const isBubbles = mode === "fizz-bubbles";
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : height + Math.random() * 30,
        radius: isBubbles ? 1.5 + Math.random() * 3.5 : 1.2 + Math.random() * 2,
        vy: isBubbles
          ? -(0.6 + Math.random() * 1.5)
          : -(0.25 + Math.random() * 0.65),
        vx: (Math.random() - 0.5) * 0.25,
        alpha: isBubbles ? 0.22 + Math.random() * 0.4 : 0.25 + Math.random() * 0.55,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.015 + Math.random() * 0.025,
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === 0) {
        const count = Math.min(density, 32);
        for (let i = 0; i < count; i++) {
          particles.push(spawnParticle(true));
        }
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const render = () => {
      if (!isVisible) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.wobble += p.wobbleSpeed;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.wobble) * 0.25;

        if (p.y < -15 || p.x < -20 || p.x > width + 20) {
          particles[i] = spawnParticle(false);
          continue;
        }

        ctx.globalAlpha = p.alpha;
        if (mode === "fizz-bubbles") {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.stroke();
        } else {
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      animationId = window.requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            window.cancelAnimationFrame(animationId);
            animationId = window.requestAnimationFrame(render);
          } else {
            window.cancelAnimationFrame(animationId);
          }
        }
      },
      { rootMargin: "80px" }
    );

    observer.observe(canvas);
    animationId = window.requestAnimationFrame(render);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [mode, color, density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
