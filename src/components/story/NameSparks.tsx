"use client";

import { useEffect, useRef } from "react";

type Spark = {
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  delay: number;
  size: number;
  alpha: number;
  phase: number;
  twinkle: number;
  swirl: number;
  dx: number;
  dy: number;
  dist: number;
  warm: number;
};

type Mote = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const easeOutExpo = (value: number) =>
  value >= 1 ? 1 : 1 - Math.pow(2, -10 * value);

function buildSprite(): HTMLCanvasElement {
  const sprite = document.createElement("canvas");
  sprite.width = 64;
  sprite.height = 64;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "rgba(255, 249, 235, 1)");
  gradient.addColorStop(0.16, "rgba(255, 234, 188, 0.96)");
  gradient.addColorStop(0.38, "rgba(238, 192, 116, 0.52)");
  gradient.addColorStop(0.68, "rgba(214, 158, 79, 0.14)");
  gradient.addColorStop(1, "rgba(214, 158, 79, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  return sprite;
}

type Seed = { text: string; x: number; y: number };

function sampleNameTargets(
  pin: HTMLElement,
  width: number,
  height: number,
  mobile: boolean,
): [number, number][] {
  const spans = Array.from(
    pin.querySelectorAll<HTMLElement>(".names__line"),
  );
  if (spans.length === 0) return [];

  const pinRect = pin.getBoundingClientRect();
  const layer = document.createElement("canvas");
  layer.width = Math.max(1, Math.round(width));
  layer.height = Math.max(1, Math.round(height));
  const ctx = layer.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];
  ctx.clearRect(0, 0, layer.width, layer.height);
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (const span of spans) {
    const style = window.getComputedStyle(span);
    ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const textNode = findTextNode(span);
    const lines = textNode ? lineRects(textNode, pinRect) : null;

    if (lines && lines.length > 0) {
      for (const line of lines) {
        ctx.fillText(
          line.text,
          (line.left + line.right) / 2,
          line.centerY,
        );
      }
    } else {
      const rect = span.getBoundingClientRect();
      ctx.fillText(
        span.textContent ?? "",
        rect.left - pinRect.left + rect.width / 2,
        rect.top - pinRect.top + rect.height / 2,
      );
    }
  }

  const data = ctx.getImageData(0, 0, layer.width, layer.height).data;
  const step = mobile ? 2 : 3;
  const raw: [number, number][] = [];
  for (let y = 0; y < layer.height; y += step) {
    for (let x = 0; x < layer.width; x += step) {
      if (data[(y * layer.width + x) * 4 + 3] > 96) {
        raw.push([x, y]);
      }
    }
  }
  const maxCount = mobile ? 1500 : 3200;
  if (raw.length <= maxCount) return raw;
  const stride = Math.ceil(raw.length / maxCount);
  const picked: [number, number][] = [];
  for (let i = 0; i < raw.length; i += stride) picked.push(raw[i]);
  return picked;
}

function findTextNode(element: HTMLElement): Text | null {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    if ((node.textContent ?? "").trim().length > 0) return node as Text;
    node = walker.nextNode();
  }
  return null;
}

function lineRects(
  node: Text,
  pinRect: DOMRect,
): Array<{
  text: string;
  left: number;
  right: number;
  centerY: number;
}> {
  const text = node.textContent ?? "";
  if (text.length === 0) return [];
  const range = document.createRange();
  const groups: Array<{
    text: string;
    left: number;
    right: number;
    top: number;
    bottom: number;
  }> = [];

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (/\s/.test(character)) {
      const last = groups[groups.length - 1];
      if (last) last.text += character;
      continue;
    }
    range.setStart(node, index);
    range.setEnd(node, index + 1);
    const rect = range.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) continue;
    const center = rect.top + rect.height / 2;
    let group = groups.find(
      (item) =>
        Math.abs((item.top + item.bottom) / 2 - center) < rect.height * 0.62,
    );
    if (!group) {
      group = {
        text: "",
        left: rect.left,
        right: rect.right,
        top: rect.top,
        bottom: rect.bottom,
      };
      groups.push(group);
    }
    group.text += character;
    group.left = Math.min(group.left, rect.left);
    group.right = Math.max(group.right, rect.right);
    group.top = Math.min(group.top, rect.top);
    group.bottom = Math.max(group.bottom, rect.bottom);
  }

  return groups
    .filter((group) => group.text.trim().length > 0)
    .map((group) => ({
      text: group.text.trimEnd(),
      left: group.left - pinRect.left,
      right: group.right - pinRect.left,
      centerY:
        (group.top + group.bottom) / 2 - pinRect.top,
    }));
}

export function NameSparks() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = canvas.closest<HTMLElement>(".stage--names");
    const pin = canvas.parentElement;
    if (!section || !pin) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const mobile =
      window.matchMedia("(max-width: 767px)").matches ||
      (navigator.hardwareConcurrency ?? 8) <= 4;
    const dprLimit = mobile ? 1.25 : 1.5;
    const sprite = buildSprite();

    let width = 1;
    let height = 1;
    let dpr = 1;
    let sparks: Spark[] = [];
    let motes: Mote[] = [];
    let formed = false;
    let disposed = false;
    let raf = 0;
    let visible = true;
    let startTime = performance.now();
    let lastTime = startTime;

    const setState = (state: "forming" | "formed" | null) => {
      if (state) section.dataset.sparks = state;
      else delete section.dataset.sparks;
    };

    const buildMotes = () => {
      const count = mobile ? 44 : 78;
      motes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 5,
        vy: -4 - Math.random() * 9,
        size: 0.7 + Math.random() * 1.8,
        alpha: 0.18 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const build = () => {
      const rect = pin.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, dprLimit);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const points = sampleNameTargets(pin, width, height, mobile);
      if (points.length === 0) return;

      const centerX = width / 2;
      const centerY = height * 0.47;
      const radiusBase = Math.max(width, height) * 0.52;
      const wasFormed = formed && sparks.length > 0;

      sparks = points.map(([tx, ty], index) => {
        const angle = Math.random() * Math.PI * 2;
        const radius = radiusBase * (0.42 + Math.random() * 0.52);
        const sx = centerX + Math.cos(angle) * radius * 1.05;
        const sy = centerY + Math.sin(angle) * radius * 0.86;
        const travelAngle = Math.random() * Math.PI * 2;
        const sizeJitter = Math.random();
        return {
          sx: wasFormed ? tx : sx,
          sy: wasFormed ? ty : sy,
          tx,
          ty,
          delay: wasFormed ? 0 : Math.random() * 0.3,
          size: 1.1 + Math.pow(sizeJitter, 1.7) * 2.4,
          alpha: 0.55 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
          twinkle: 0.55 + Math.random() * 1.15,
          swirl: (Math.random() - 0.5) * 54,
          dx: Math.cos(travelAngle),
          dy: Math.sin(travelAngle) - 0.28,
          dist: 110 + Math.random() * 330,
          warm: index % 5 === 0 ? 1 : 0,
        };
      });
      buildMotes();
      if (wasFormed) {
        formed = true;
      } else {
        formed = false;
        startTime = performance.now();
        setState("forming");
      }
    };

    build();
    setState("forming");

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) lastTime = performance.now();
      },
      { threshold: 0.05 },
    );
    observer.observe(section);

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (!disposed) build();
      }, 140);
    };
    window.addEventListener("resize", onResize);

    const render = (now: number) => {
      if (disposed) return;
      raf = window.requestAnimationFrame(render);
      if (!visible || document.hidden || sparks.length === 0) return;

      const delta = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;
      const formation = clamp(elapsed / 1.45, 0, 1);
      const time = now / 1000;

      const stageTop = section.offsetTop;
      const travel = Math.max(
        1,
        section.offsetHeight - window.innerHeight,
      );
      const scrollRaw = clamp((window.scrollY - stageTop) / travel, 0, 1);
      const disperse =
        scrollRaw <= 0.1
          ? 0
          : Math.pow(clamp((scrollRaw - 0.1) / 0.72, 0, 1), 1.45);

      if (!formed && formation >= 0.88) {
        formed = true;
        setState("formed");
      }

      const ctx = context;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      for (const mote of motes) {
        mote.x += mote.vx * delta;
        mote.y += mote.vy * delta;
        if (mote.y < -20) {
          mote.y = height + 20;
          mote.x = Math.random() * width;
        }
        if (mote.x < -20) mote.x = width + 20;
        if (mote.x > width + 20) mote.x = -20;
        const twinkle =
          0.7 + 0.3 * Math.sin(time * 1.3 + mote.phase);
        const fade = 1 - clamp(disperse * 1.15, 0, 1);
        ctx.globalAlpha = mote.alpha * twinkle * fade;
        const drawSize = mote.size * 7;
        ctx.drawImage(
          sprite,
          mote.x - drawSize / 2,
          mote.y - drawSize / 2,
          drawSize,
          drawSize,
        );
      }

      for (const spark of sparks) {
        const local =
          formation <= spark.delay
            ? 0
            : clamp((formation - spark.delay) / (1 - spark.delay), 0, 1);
        const travelEase = easeOutExpo(local);
        let x = spark.sx + (spark.tx - spark.sx) * travelEase;
        let y = spark.sy + (spark.ty - spark.sy) * travelEase;
        const arc = Math.sin(local * Math.PI);
        x += Math.cos(spark.phase) * spark.swirl * arc;
        y += Math.sin(spark.phase) * spark.swirl * arc * 0.7;

        if (formation > 0.78) {
          const settle = clamp((formation - 0.78) / 0.22, 0, 1);
          x += Math.sin(time * 0.72 + spark.phase) * 0.9 * settle;
          y += Math.cos(time * 0.64 + spark.phase * 1.4) * 0.9 * settle;
        }

        if (disperse > 0) {
          const push = Math.pow(disperse, 1.25);
          x += spark.dx * spark.dist * push;
          y += spark.dy * spark.dist * push - push * 54;
          x += Math.sin(time * 1.1 + spark.phase) * 18 * disperse;
          y += Math.cos(time * 0.9 + spark.phase) * 16 * disperse;
        }

        const fade =
          (0.2 + 0.8 * clamp(local * 1.8, 0, 1)) *
          (1 - clamp((disperse - 0.22) / 0.78, 0, 1));
        if (fade <= 0.01) continue;

        const twinkle =
          0.62 + 0.38 * Math.sin(time * spark.twinkle + spark.phase);
        const shimmer =
          formation > 0.85
            ? 1 - 0.16 * clamp((formation - 0.85) / 0.15, 0, 1)
            : 1;
        const sizeScale = 1 - disperse * 0.35;
        const drawSize = spark.size * 8.2 * sizeScale;
        ctx.globalAlpha = clamp(
          spark.alpha * fade * (0.55 + 0.45 * twinkle) * shimmer,
          0,
          1,
        );
        ctx.drawImage(
          sprite,
          x - drawSize / 2,
          y - drawSize / 2,
          drawSize,
          drawSize,
        );
        if (spark.warm === 1) {
          ctx.globalAlpha *= 0.45;
          const core = drawSize * 0.42;
          ctx.drawImage(sprite, x - core / 2, y - core / 2, core, core);
        }
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const fontsReady = () => {
      if (!disposed) build();
    };
    if (document.fonts?.ready) {
      document.fonts.ready.then(fontsReady).catch(() => {});
    }

    window.requestAnimationFrame(render);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
      setState(null);
    };
  }, []);

  return <canvas ref={canvasRef} className="names__sparks" aria-hidden="true" />;
}
