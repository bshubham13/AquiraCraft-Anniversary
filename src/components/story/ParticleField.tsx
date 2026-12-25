"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export type ParticleShape = "heart" | "drift" | "rings" | "bloom";

const SHAPE_INDEX: Record<ParticleShape, number> = {
  heart: 0,
  drift: 1,
  rings: 2,
  bloom: 3,
};

const VERTEX_SHADER = `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uPointScale;
  uniform float uSize;
  uniform float uUnit;
  uniform float uFrom;
  uniform float uTo;
  uniform float uMorph;
  uniform float uOpacity;

  attribute vec3 aHeart;
  attribute vec3 aRings;
  attribute vec3 aBloom;
  attribute float aSeed;
  attribute float aScale;

  varying float vAlpha;
  varying float vWarm;

  vec3 pickShape(float id) {
    if (id < 0.5) return aHeart;
    if (id < 1.5) return position;
    if (id < 2.5) return aRings;
    return aBloom;
  }

  void main() {
    vec3 source = pickShape(uFrom);
    vec3 destination = pickShape(uTo);
    float m = smoothstep(0.0, 1.0, uMorph);
    vec3 p = mix(source, destination, m);

    float t = uTime;
    float swirl = sin(t * 0.22 + aSeed * 6.2831) * 0.055;
    float cs = cos(swirl);
    float sn = sin(swirl);
    p.xy = mat2(cs, sn, -sn, cs) * p.xy;

    p.x += sin(t * 0.55 + aSeed * 31.0) * 0.022;
    p.y += cos(t * 0.47 + aSeed * 23.0) * 0.026;
    p.z += sin(t * 0.36 + aSeed * 17.0) * 0.16;
    p.z += sin(m * 3.14159265) * (aSeed - 0.5) * 0.9;

    float breath = 1.0 + 0.055 * sin(m * 3.14159265);
    p.xy *= uUnit * breath;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float twinkle = 0.55 + 0.45 * sin(t * (0.65 + aSeed * 2.3) + aSeed * 60.0);
    float pointSize = uSize * aScale * uPixelRatio * uPointScale / max(0.1, -mv.z);
    gl_PointSize = clamp(pointSize * (0.74 + 0.26 * twinkle), 1.5, 34.0);

    vAlpha = 0.5 + 0.5 * twinkle;
    vWarm = fract(aSeed * 7.317);
  }
`;

const FRAGMENT_SHADER = `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;

  varying float vAlpha;
  varying float vWarm;

  void main() {
    vec2 center = gl_PointCoord - vec2(0.5);
    float distanceToCenter = length(center);
    if (distanceToCenter > 0.5) discard;

    float glow = smoothstep(0.5, 0.0, distanceToCenter);
    glow = pow(glow, 1.7);
    float core = smoothstep(0.19, 0.0, distanceToCenter);

    vec3 base = mix(uColorA, uColorB, smoothstep(0.0, 1.0, vWarm));
    vec3 color = mix(base, vec3(1.0, 0.96, 0.87), core * 0.9);
    float alpha = (glow * 0.95 + core * 0.72) * vAlpha * uOpacity;
    gl_FragColor = vec4(color, alpha);
  }
`;

function gaussian(): number {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function driftPoint(): [number, number, number] {
  const angle = Math.random() * Math.PI * 2;
  const radius = 0.28 + Math.pow(Math.random(), 0.64) * 1.7;
  const band = Math.floor(Math.random() * 3) * 2.094;
  return [
    Math.cos(angle + band) * radius * 1.42,
    Math.sin(angle + band) * radius * 0.78,
    (Math.random() - 0.5) * 1.25,
  ];
}

function heartPoint(): [number, number, number] {
  const t = Math.random() * Math.PI * 2;
  const rawX = 16 * Math.pow(Math.sin(t), 3);
  const rawY =
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t);
  const onEdge = Math.random() < 0.72;
  const fill = onEdge ? 0.87 + Math.random() * 0.13 : Math.random() * 0.84;
  const x = (rawX / 16.6) * fill;
  const y = (rawY / 17.2) * fill + 0.045;
  const z = gaussian() * (onEdge ? 0.05 : 0.11);
  return [x, y, z];
}

function ringsPoint(index: number, count: number): [number, number, number] {
  const dust = index > count * 0.9;
  if (dust) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 0.94 + Math.random() * 0.24;
    return [
      Math.cos(angle) * radius,
      Math.sin(angle) * radius * 0.9,
      (Math.random() - 0.5) * 0.9,
    ];
  }
  const ringA = index % 2 === 0;
  const angle = Math.random() * Math.PI * 2;
  const radius = 0.555 + gaussian() * 0.022;
  return [
    (ringA ? -0.3 : 0.3) + Math.cos(angle) * radius,
    Math.sin(angle) * radius * 0.94,
    (ringA ? 0.16 : -0.16) + Math.sin(angle) * 0.055 + gaussian() * 0.025,
  ];
}

function bloomPoint(): [number, number, number] {
  const cluster = Math.random();
  let radius: number;
  if (cluster < 0.52) {
    radius = 0.66 + Math.pow(Math.random(), 0.6) * 0.52;
  } else if (cluster < 0.84) {
    radius = 0.34 + Math.random() * 0.3;
  } else {
    radius = 0.04 + Math.random() * 0.24;
  }
  const angle = Math.random() * Math.PI * 2;
  return [
    Math.cos(angle) * radius * 1.06,
    Math.sin(angle) * radius * 0.92 + 0.05,
    (Math.random() - 0.5) * (0.35 + radius * 0.35),
  ];
}

export function ParticleField({
  shape,
  onReady,
}: {
  shape: ParticleShape;
  onReady?: (ready: boolean) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shapeRef = useRef<ParticleShape>(shape);
  const readyRef = useRef(onReady);
  const [failed, setFailed] = useState(false);

  shapeRef.current = shape;
  readyRef.current = onReady;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      readyRef.current?.(false);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
        premultipliedAlpha: false,
      });
    } catch {
      setFailed(true);
      readyRef.current?.(false);
      return;
    }

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const cores = navigator.hardwareConcurrency ?? 8;
    const count = mobile ? (cores <= 4 ? 780 : 1080) : 2300;
    const dpr = Math.min(
      window.devicePixelRatio || 1,
      mobile || cores <= 4 ? 1.25 : 1.6,
    );
    const fov = 40;
    const cameraZ = 6;

    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      fov,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      30,
    );
    camera.position.set(0, 0, cameraZ);

    const positions = new Float32Array(count * 3);
    const hearts = new Float32Array(count * 3);
    const rings = new Float32Array(count * 3);
    const blooms = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    const scales = new Float32Array(count);

    for (let index = 0; index < count; index += 1) {
      const drift = driftPoint();
      const heart = heartPoint();
      const ring = ringsPoint(index, count);
      const bloom = bloomPoint();
      const offset = index * 3;
      positions.set(drift, offset);
      hearts.set(heart, offset);
      rings.set(ring, offset);
      blooms.set(bloom, offset);

      const seed = Math.random();
      seeds[index] = seed;
      const bright = Math.random();
      scales[index] =
        mobile
          ? 0.46 + Math.pow(bright, 2) * 1.55
          : 0.44 + Math.pow(bright, 2) * 1.7;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aHeart", new THREE.BufferAttribute(hearts, 3));
    geometry.setAttribute("aRings", new THREE.BufferAttribute(rings, 3));
    geometry.setAttribute("aBloom", new THREE.BufferAttribute(blooms, 3));
    geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    geometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));

    const uniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: dpr },
      uPointScale: { value: 1000 },
      uSize: { value: mobile ? 0.03 : 0.026 },
      uUnit: { value: 1 },
      uFrom: { value: SHAPE_INDEX.drift },
      uTo: { value: SHAPE_INDEX[shapeRef.current] },
      uMorph: { value: 0 },
      uOpacity: { value: 1 },
      uColorA: { value: new THREE.Color("#ffe3ae") },
      uColorB: { value: new THREE.Color("#d9a052") },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    points.frustumCulled = false;
    scene.add(points);

    let disposed = false;
    let raf = 0;
    let pageVisible = !document.hidden;
    let fromShape = SHAPE_INDEX.drift;
    let toShape = SHAPE_INDEX[shapeRef.current];
    let morph = 0;
    let lastTime = performance.now();
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const clock = new THREE.Clock();

    const resize = () => {
      const width = window.innerWidth;
      const height = Math.max(1, window.innerHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      const halfHeight = Math.tan((fov * Math.PI) / 360) * cameraZ;
      const visibleHeight = halfHeight * 2;
      const visibleWidth = visibleHeight * camera.aspect;
      uniforms.uUnit.value = Math.min(
        visibleWidth * 0.37,
        visibleHeight * 0.44,
      );
      uniforms.uPointScale.value =
        (height * dpr) / (2 * Math.tan((fov * Math.PI) / 360));
    };

    resize();

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer.tx = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const onVisibility = () => {
      pageVisible = !document.hidden;
      lastTime = performance.now();
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      disposed = true;
      window.cancelAnimationFrame(raf);
      readyRef.current?.(false);
      setFailed(true);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    canvas.addEventListener("webglcontextlost", onContextLost);

    readyRef.current?.(true);

    const render = () => {
      if (disposed) return;
      raf = window.requestAnimationFrame(render);
      if (!pageVisible) return;

      const now = performance.now();
      const delta = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const nextTarget = SHAPE_INDEX[shapeRef.current];
      if (nextTarget !== toShape) {
        fromShape = toShape;
        toShape = nextTarget;
        morph = 0;
      }
      morph = Math.min(1, morph + delta * 0.68);
      uniforms.uFrom.value = fromShape;
      uniforms.uTo.value = toShape;
      uniforms.uMorph.value = morph;
      uniforms.uTime.value = clock.getElapsedTime();

      pointer.x += (pointer.tx - pointer.x) * Math.min(1, delta * 2.8);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, delta * 2.8);
      camera.position.x = pointer.x * 0.22;
      camera.position.y = -pointer.y * 0.14 + Math.sin(uniforms.uTime.value * 0.18) * 0.035;
      camera.position.z = cameraZ + Math.sin(uniforms.uTime.value * 0.12) * 0.12;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    render();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  if (failed) return null;

  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />;
}
