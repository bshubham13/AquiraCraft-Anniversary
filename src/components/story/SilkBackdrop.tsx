"use client";

import { useEffect, useRef } from "react";

const VERTEX = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT = `
  precision highp float;
  uniform vec2 uResolution;
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.55;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 3; i++) {
      value += amplitude * noise(p);
      p = rot * p * 2.03 + 9.7;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 p = uv * vec2(aspect, 1.0);
    float t = uTime * 0.045;
    vec2 flow = uPointer * 0.07;

    vec2 q = vec2(
      fbm(p * 1.55 + vec2(t * 0.85, -t * 0.5) + flow),
      fbm(p * 1.55 + vec2(5.2 - t * 0.6, 1.3 + t * 0.4) - flow)
    );

    float n = fbm(p * 1.12 + q * 1.85 + vec2(t * 0.16, t * 0.28));
    float folds = sin((p.x * 1.15 + p.y * 1.55) * 3.8 + n * 5.4 + t * 0.9 + q.x * 1.3);
    float sheen = pow(smoothstep(0.18, 0.96, folds * 0.5 + 0.5), 3.2);
    float veil = smoothstep(0.22, 0.86, n);

    vec3 deepest = vec3(0.004, 0.031, 0.024);
    vec3 emerald = vec3(0.016, 0.105, 0.078);
    vec3 emeraldHi = vec3(0.032, 0.185, 0.140);
    vec3 gold = vec3(0.925, 0.725, 0.410);
    vec3 ivory = vec3(1.0, 0.945, 0.830);

    vec3 color = mix(deepest, emerald, smoothstep(0.18, 0.86, n));
    color = mix(color, emeraldHi, veil * 0.46);

    float warmField = smoothstep(
      0.18,
      1.0,
      n * 0.66 + q.y * 0.42 + uv.y * 0.16 + (1.0 - uv.x) * 0.12
    );
    float light = sheen * (0.22 + warmField * 0.78);
    color = mix(color, gold, light * 0.40);
    color += ivory * pow(sheen, 2.0) * warmField * 0.10;

    vec2 glowPoint = vec2(0.70, 0.84) + uPointer * 0.035;
    float glow = exp(-length((uv - glowPoint) * vec2(aspect * 0.72, 1.0)) * 2.5);
    color += vec3(0.24, 0.185, 0.088) * glow * 0.26;

    vec2 mistPoint = vec2(0.16, 0.14) - uPointer * 0.03;
    float mist = exp(-length((uv - mistPoint) * vec2(aspect * 0.7, 1.0)) * 2.1);
    color += vec3(0.015, 0.085, 0.065) * mist * 0.30;

    float vig = smoothstep(0.26, 1.08, length((uv - 0.5) * vec2(1.0, 1.05)));
    color *= 1.0 - vig * 0.62;

    float dither = (hash(gl_FragCoord.xy + fract(uTime) * 91.0) - 0.5) * 0.012;
    color += dither;

    gl_FragColor = vec4(max(color, 0.0), 1.0);
  }
`;

function compile(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function SilkBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    if (!vertex || !fragment) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const position = gl.getAttribLocation(program, "aPosition");
    const uResolution = gl.getUniformLocation(program, "uResolution");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uPointer = gl.getUniformLocation(program, "uPointer");

    gl.useProgram(program);
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const mobile =
      window.matchMedia("(max-width: 767px)").matches ||
      (navigator.hardwareConcurrency ?? 8) <= 4;
    const maxPixels = mobile ? 140_000 : 470_000;
    const frameInterval = mobile ? 1000 / 30 : 1000 / 60;

    let width = 1;
    let height = 1;

    const resize = () => {
      const cssWidth = window.innerWidth;
      const cssHeight = Math.max(1, window.innerHeight);
      const scale = Math.min(
        0.8,
        Math.sqrt(maxPixels / Math.max(1, cssWidth * cssHeight)),
      );
      width = Math.max(1, Math.round(cssWidth * scale));
      height = Math.max(1, Math.round(cssHeight * scale));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      gl.uniform2f(uResolution, width, height);
    };
    resize();

    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let disposed = false;
    let raf = 0;
    let lastDraw = 0;
    let lastFrame = performance.now();
    let start = performance.now();
    const clock = { time: 0 };

    const onPointer = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = -((event.clientY / window.innerHeight - 0.5) * 2);
    };
    const onVisibility = () => {
      if (!document.hidden) {
        start = performance.now() - clock.time * 1000;
        lastDraw = 0;
      }
    };
    const onContextLost = (event: Event) => {
      event.preventDefault();
      disposed = true;
      window.cancelAnimationFrame(raf);
      canvas.classList.remove("is-ready");
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    canvas.addEventListener("webglcontextlost", onContextLost);

    const render = (now: number) => {
      if (disposed) return;
      raf = window.requestAnimationFrame(render);
      if (document.hidden) return;
      if (now - lastDraw < frameInterval) return;
      lastDraw = now;

      clock.time = (now - start) / 1000;
      const smoothing = Math.min(1, ((now - lastFrame) / 1000) * 2.4);
      lastFrame = now;
      pointerX += (targetX - pointerX) * smoothing;
      pointerY += (targetY - pointerY) * smoothing;

      gl.uniform1f(uTime, clock.time);
      gl.uniform2f(uPointer, pointerX, pointerY);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (!canvas.classList.contains("is-ready")) {
        canvas.classList.add("is-ready");
      }
    };
    window.requestAnimationFrame(render);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="silk-backdrop"
      aria-hidden="true"
    />
  );
}
