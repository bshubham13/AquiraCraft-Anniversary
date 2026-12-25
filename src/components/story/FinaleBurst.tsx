"use client";

import { useEffect, useRef } from "react";

type BurstParticle = {
  angle: number;
  distance: number;
  size: number;
  life: number;
  delay: number;
  twist: number;
  warm: number;
};

function makeSprite(): HTMLCanvasElement {
  const sprite = document.createElement("canvas");
  sprite.width = 64;
  sprite.height = 64;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "rgba(255, 251, 240, 1)");
  gradient.addColorStop(0.14, "rgba(255, 235, 192, 0.98)");
  gradient.addColorStop(0.36, "rgba(239, 193, 117, 0.55)");
  gradient.addColorStop(0.68, "rgba(214, 158, 79, 0.15)");
  gradient.addColorStop(1, "rgba(214, 158, 79, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  return sprite;
}

export function FinaleBurst() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const stage = canvas.closest<HTMLElement>(".stage--finale");
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mobile =
      window.matchMedia("(max-width: 767px)").matches ||
      (navigator.hardwareConcurrency ?? 8) <= 4;
    const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5);
    const sprite = makeSprite();
    const maxLife = 2700;

    let width = 1;
    let height = 1;
    let particles: BurstParticle[] = [];
    let fired = false;
    let raf = 0;
    let start = 0;
    let disposed = false;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const buildParticles = () => {
      const count = mobile ? 86 : 150;
      const scale = Math.min(1, Math.max(0.62, Math.min(width, height) / 760));
      particles = Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2;
        const spread = Math.pow(Math.random(), 0.72);
        return {
          angle,
          distance: (90 + spread * 430) * scale,
          size: 1 + Math.pow(Math.random(), 1.5) * 2.6,
          life: 1.05 + Math.random() * 1.35,
          delay: Math.random() * 0.22,
          twist: (Math.random() - 0.5) * 0.9,
          warm: Math.random() < 0.25 ? 1 : 0,
        };
      });
    };

    const render = (now: number) => {
      if (disposed) return;
      const elapsed = (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);
      if (elapsed >= maxLife / 1000) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return;
      }
      raf = window.requestAnimationFrame(render);

      ctx.globalCompositeOperation = "lighter";
      const centerX = width / 2;
      const centerY = height * 0.5;

      for (const particle of particles) {
        const local = (elapsed - particle.delay) / particle.life;
        if (local <= 0 || local >= 1) continue;
        const eased = 1 - Math.pow(2, -9 * local);
        const angle = particle.angle + particle.twist * local * 0.42;
        const dist = particle.distance * eased;
        const drift = local * local;
        const x =
          centerX +
          Math.cos(angle) * dist +
          Math.sin(angle * 2.1 + local * 3) * 10;
        const y =
          centerY +
          Math.sin(angle) * dist * 0.86 -
          drift * 34;
        const fade =
          Math.min(1, local * 7) * Math.pow(1 - local, 1.35);
        const twinkle =
          0.74 + 0.26 * Math.sin(local * 26 + particle.angle * 4);
        const size = particle.size * (0.55 + eased * 0.8) * 8;
        ctx.globalAlpha = Math.max(0, Math.min(1, fade * twinkle));
        ctx.drawImage(sprite, x - size / 2, y - size / 2, size, size);
        if (particle.warm) {
          ctx.globalAlpha *= 0.55;
          const core = size * 0.38;
          ctx.drawImage(sprite, x - core / 2, y - core / 2, core, core);
        }
      }

      const flash = Math.max(0, 1 - elapsed / 1.4);
      if (flash > 0.01) {
        const radius = Math.min(width, height) * (0.2 + elapsed * 0.32);
        const glow = ctx.createRadialGradient(
          centerX,
          centerY,
          0,
          centerX,
          centerY,
          radius,
        );
        glow.addColorStop(0, `rgba(255, 236, 193, ${flash * 0.26})`);
        glow.addColorStop(0.4, `rgba(232, 184, 104, ${flash * 0.14})`);
        glow.addColorStop(1, "rgba(232, 184, 104, 0)");
        ctx.globalAlpha = 1;
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const fire = () => {
      if (fired) return;
      fired = true;
      start = performance.now();
      buildParticles();
      stage.classList.add("is-celebrating");
      window.requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          fire();
        }
      },
      { threshold: 0.28 },
    );
    observer.observe(stage);

    const onResize = () => resize();
    window.addEventListener("resize", onResize);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
      stage.classList.remove("is-celebrating");
    };
  }, []);

  return <canvas ref={canvasRef} className="finale__burst-canvas" aria-hidden="true" />;
}
