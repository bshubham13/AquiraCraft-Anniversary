"use client";

import { useEffect, useRef } from "react";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

interface TiltTargets {
  x: number;
  y: number;
}

export function useDepthTilt<T extends HTMLElement>(maxAngle = 4.2) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let raf = 0;
    let reduced = media.matches;
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let lastFrame = performance.now();
    let orientationAttached = false;
    let requested = false;
    let orientationBase: { beta: number; gamma: number } | null = null;
    let touchOrigin: { x: number; y: number; tx: number; ty: number } | null =
      null;
    let pointerMode: "pointer" | "orientation" | "drag" = "pointer";

    const apply = () => {
      const rx = (-currentY * maxAngle).toFixed(2);
      const ry = (currentX * maxAngle * 1.18).toFixed(2);
      const gx = (50 + currentX * 34).toFixed(1);
      const gy = (50 + currentY * 30).toFixed(1);
      const px = (currentX * 16).toFixed(1);
      const py = (currentY * 12).toFixed(1);
      element.style.setProperty("--tilt-rx", `${rx}deg`);
      element.style.setProperty("--tilt-ry", `${ry}deg`);
      element.style.setProperty("--tilt-gx", `${gx}%`);
      element.style.setProperty("--tilt-gy", `${gy}%`);
      element.style.setProperty("--tilt-px", `${px}px`);
      element.style.setProperty("--tilt-py", `${py}px`);
    };

    const clear = () => {
      element.style.removeProperty("--tilt-rx");
      element.style.removeProperty("--tilt-ry");
      element.style.removeProperty("--tilt-gx");
      element.style.removeProperty("--tilt-gy");
      element.style.removeProperty("--tilt-px");
      element.style.removeProperty("--tilt-py");
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reduced) return;
      if (event.pointerType === "touch") return;
      pointerMode = "pointer";
      targetX = clamp((event.clientX / window.innerWidth - 0.5) * 2, -1, 1);
      targetY = clamp((event.clientY / window.innerHeight - 0.5) * 2, -1, 1);
    };

    const onPointerLeave = () => {
      if (pointerMode !== "pointer") return;
      targetX = 0;
      targetY = 0;
    };

    const onOrientation = (event: DeviceOrientationEvent) => {
      if (reduced) return;
      if (event.gamma === null || event.beta === null) return;
      if (!orientationBase) {
        orientationBase = { beta: event.beta, gamma: event.gamma };
        return;
      }
      pointerMode = "orientation";
      const gammaDelta = event.gamma - orientationBase.gamma;
      const betaDelta = event.beta - orientationBase.beta;
      targetX = clamp(gammaDelta / 22, -1, 1);
      targetY = clamp(betaDelta / 24, -1, 1);
    };

    const attachOrientation = () => {
      if (orientationAttached || disposed || reduced) return;
      orientationAttached = true;
      window.addEventListener("deviceorientation", onOrientation, {
        passive: true,
      });
    };

    const requestOrientation = () => {
      if (requested || orientationAttached || reduced || disposed) return;
      requested = true;
      const api = window.DeviceOrientationEvent as
        | (typeof DeviceOrientationEvent & {
            requestPermission?: () => Promise<"granted" | "denied">;
          })
        | undefined;
      if (!api) return;
      if (typeof api.requestPermission === "function") {
        api
          .requestPermission()
          .then((result) => {
            if (result === "granted") attachOrientation();
          })
          .catch(() => {});
      } else {
        attachOrientation();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        const api = window.DeviceOrientationEvent as
          | (typeof DeviceOrientationEvent & {
              requestPermission?: () => Promise<"granted" | "denied">;
            })
          | undefined;
        if (api && typeof api.requestPermission === "function") {
          requestOrientation();
        }
        const target = event.target as Element | null;
        if (target?.closest("button, a, input, textarea, select")) return;
        touchOrigin = {
          x: event.clientX,
          y: event.clientY,
          tx: targetX,
          ty: targetY,
        };
        pointerMode = "drag";
      }
    };

    const onPointerTouchMove = (event: PointerEvent) => {
      if (event.pointerType !== "touch" || !touchOrigin || reduced) return;
      if (pointerMode === "orientation") return;
      const rect = element.getBoundingClientRect();
      const dx = (event.clientX - touchOrigin.x) / Math.max(120, rect.width);
      const dy = (event.clientY - touchOrigin.y) / Math.max(120, rect.height);
      targetX = clamp(touchOrigin.tx + dx * 2.2, -1, 1);
      targetY = clamp(touchOrigin.ty + dy * 2.2, -1, 1);
    };

    const onPointerUp = () => {
      if (!touchOrigin) return;
      touchOrigin = null;
      if (pointerMode === "drag") {
        targetX = 0;
        targetY = 0;
      }
    };

    const tick = (now: number) => {
      if (disposed) return;
      raf = window.requestAnimationFrame(tick);
      if (document.hidden || reduced) return;
      const delta = Math.min(0.05, (now - lastFrame) / 1000);
      lastFrame = now;
      const factor = 1 - Math.exp(-delta * 9);
      const nextX = currentX + (targetX - currentX) * factor;
      const nextY = currentY + (targetY - currentY) * factor;
      if (
        Math.abs(nextX - currentX) > 0.0008 ||
        Math.abs(nextY - currentY) > 0.0008
      ) {
        currentX = nextX;
        currentY = nextY;
        apply();
      }
    };

    const onMediaChange = () => {
      reduced = media.matches;
      if (reduced) {
        currentX = 0;
        currentY = 0;
        targetX = 0;
        targetY = 0;
        clear();
      }
    };

    const api = window.DeviceOrientationEvent as
      | (typeof DeviceOrientationEvent & {
          requestPermission?: () => Promise<"granted" | "denied">;
        })
      | undefined;
    if (api && typeof api.requestPermission !== "function") {
      attachOrientation();
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerTouchMove, {
      passive: true,
    });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    media.addEventListener("change", onMediaChange);

    if (!reduced) {
      raf = window.requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerTouchMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("deviceorientation", onOrientation);
      document.removeEventListener("mouseleave", onPointerLeave);
      media.removeEventListener("change", onMediaChange);
      clear();
    };
  }, [maxAngle]);

  return ref;
}
