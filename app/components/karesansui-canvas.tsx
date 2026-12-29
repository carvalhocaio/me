"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { THEME_EVENT } from "@/app/lib/theme";

const VERTEX_SHADER = `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uMouse;
  uniform float uMouseActive;
  attribute float aPhase;
  attribute float aRow;
  varying float vCrest;
  varying float vFocus;
  varying float vFade;

  void main() {
    vec3 pos = position;

    // Gentle Japanese karesansui raked-sand wave (parallel samon + subtle stone ripples)
    float ridge = sin(pos.x * 1.45 + pos.y * 0.45 + uTime * 0.35 + aPhase) * 0.14;
    float harmonic = cos(pos.x * 2.8 - uTime * 0.22 + aRow * 0.35) * 0.05;

    // Two subtle virtual stone attractors (ishigumi) biased toward the right half
    vec2 stoneA = vec2(0.85, 0.25);
    vec2 stoneB = vec2(1.55, -0.55);
    float dA = length(pos.xy - stoneA);
    float dB = length(pos.xy - stoneB);
    float rippleA = sin(dA * 7.5 - uTime * 0.55) * exp(-dA * 1.35) * 0.16;
    float rippleB = sin(dB * 8.5 - uTime * 0.45) * exp(-dB * 1.65) * 0.12;

    // Subtle cursor ripple (bamboo rake interaction)
    float dMouse = length(pos.xy - uMouse);
    float cursorWave = sin(dMouse * 8.0 - uTime * 1.8) * exp(-dMouse * 1.9) * 0.22 * uMouseActive;

    float z = ridge + harmonic + rippleA + rippleB + cursorWave;
    pos.z += z;

    vCrest = clamp((z + 0.22) / 0.52, 0.0, 1.0);
    vFocus = exp(-dMouse * 2.2) * uMouseActive;

    // Keep left-side typography calm and fade smoothly near container edges
    float leftCalm = smoothstep(-2.4, 0.65, pos.x);
    float edgeX = 1.0 - smoothstep(1.55, 2.55, abs(pos.x));
    float edgeY = 1.0 - smoothstep(0.75, 1.45, abs(pos.y));
    vFade = mix(0.28, 1.0, leftCalm) * edgeX * edgeY;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = (1.8 + vCrest * 1.35 + vFocus * 1.5) * uPixelRatio;
  }
`;

const FRAGMENT_SHADER = `
  uniform vec3 uBaseColor;
  uniform vec3 uAccentColor;
  uniform float uBaseOpacity;
  varying float vCrest;
  varying float vFocus;
  varying float vFade;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    float alpha = smoothstep(0.5, 0.15, dist);
    if (alpha < 0.01) discard;

    float accentMix = clamp(pow(vCrest, 2.2) * 0.45 + vFocus * 0.85, 0.0, 1.0);
    vec3 color = mix(uBaseColor, uAccentColor, accentMix);
    float finalAlpha = alpha * vFade * (uBaseOpacity + accentMix * 0.34);

    gl_FragColor = vec4(color, finalAlpha);
  }
`;

function getThemePalette(theme: string | null) {
  const isLight = theme === "light";
  return {
    baseColor: new THREE.Color(isLight ? "#52525b" : "#71717a"),
    accentColor: new THREE.Color(isLight ? "#c2410c" : "#f97316"),
    baseOpacity: isLight ? 0.34 : 0.42,
  };
}

const MAX_PIXEL_RATIO = 1.5;
const FRAME_INTERVAL_MS = 1000 / 30;
const START_EVENTS = ["pointermove", "pointerdown", "scroll", "keydown"] as const;

export function KaresansuiCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 20);
    camera.position.set(0.1, -1.65, 3.05);
    camera.lookAt(0.2, 0.05, 0);

    // Build raked-sand grid (more dense horizontally along rows, evoking karesansui grooves)
    const cols = 128;
    const rows = 44;
    const width = 5.1;
    const height = 2.9;
    const count = cols * rows;

    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const rowIndices = new Float32Array(count);

    let idx = 0;
    for (let r = 0; r < rows; r++) {
      const v = r / (rows - 1) - 0.5;
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1) - 0.5;
        const p3 = idx * 3;
        positions[p3] = u * width;
        positions[p3 + 1] = v * height;
        positions[p3 + 2] = 0;
        phases[idx] = Math.sin(r * 0.45) * 0.6;
        rowIndices[idx] = r;
        idx++;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute("aRow", new THREE.BufferAttribute(rowIndices, 1));

    const initialPalette = getThemePalette(
      document.documentElement.getAttribute("data-theme"),
    );

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uMouse: { value: new THREE.Vector2(1.0, 0.0) },
        uMouseActive: { value: 0.0 },
        uBaseColor: { value: initialPalette.baseColor },
        uAccentColor: { value: initialPalette.accentColor },
        uBaseOpacity: { value: initialPalette.baseOpacity },
      },
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const updateSize = () => {
      if (!renderer) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    const handleThemeChange = () => {
      const palette = getThemePalette(
        document.documentElement.getAttribute("data-theme"),
      );
      material.uniforms.uBaseColor.value.copy(palette.baseColor);
      material.uniforms.uAccentColor.value.copy(palette.accentColor);
      material.uniforms.uBaseOpacity.value = palette.baseOpacity;
      if (prefersReducedMotion && renderer) {
        renderer.render(scene, camera);
      }
    };
    window.addEventListener(THEME_EVENT, handleThemeChange);

    const targetMouse = new THREE.Vector2(1.0, 0.0);
    let targetMouseActive = 0.0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        targetMouseActive = 0.0;
        return;
      }
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = 0.5 - (e.clientY - rect.top) / rect.height;
      targetMouse.set(nx * width * 0.85, ny * height * 0.85);
      targetMouseActive = 1.0;
    };

    const handlePointerLeave = () => {
      targetMouseActive = 0.0;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let hasStarted = false;
    let isVisible = true;
    let isTabActive = !document.hidden;
    let lastTime = performance.now();
    let elapsed = 0;

    const renderFrame = (now: number) => {
      if (!renderer) return;
      if (now - lastTime >= FRAME_INTERVAL_MS) {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        elapsed += dt;

        material.uniforms.uTime.value = elapsed;
        material.uniforms.uMouse.value.lerp(targetMouse, 0.06);
        material.uniforms.uMouseActive.value +=
          (targetMouseActive - material.uniforms.uMouseActive.value) * 0.06;

        renderer.render(scene, camera);
      }

      if (isVisible && isTabActive) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        rafId = 0;
      }
    };

    const syncLoop = () => {
      if (prefersReducedMotion || !hasStarted) return;
      if (isVisible && isTabActive && rafId === 0) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      } else if ((!isVisible || !isTabActive) && rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        syncLoop();
      },
      { threshold: 0.02 },
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isTabActive = !document.hidden;
      syncLoop();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    renderer.render(scene, camera);

    const startAnimation = () => {
      if (hasStarted) return;
      hasStarted = true;
      removeStartListeners();
      syncLoop();
    };
    const removeStartListeners = () => {
      for (const event of START_EVENTS) {
        window.removeEventListener(event, startAnimation);
      }
    };
    if (!prefersReducedMotion) {
      for (const event of START_EVENTS) {
        window.addEventListener(event, startAnimation, {
          once: true,
          passive: true,
        });
      }
    }

    return () => {
      removeStartListeners();
      if (rafId !== 0) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener(THEME_EVENT, handleThemeChange);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      geometry.dispose();
      material.dispose();
      renderer?.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    />
  );
}
