import {mountCanvasCellularHero} from "./cellular-hero-canvas";

/**
 * Crisp biomedical procedural WebGL shader for the ProAge Atlas Home Hero.
 * Replaces the legacy texture-warp shader with a volumetric cellular membrane &
 * translucent bilayer field inspired by clinical fluorescence microscopy and ThreeUI
 * studio reflections. Zero external images or runtime dependencies.
 */
const vertexSource = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const fragmentSource = `
precision highp float;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uPhase;
uniform float uStrength;
varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// Smooth organic cellular sphere field positioned toward the right focal zone
float mapScene(vec3 p, float t, vec2 mouseShift) {
  vec3 c0 = vec3(1.15 + mouseShift.x * 0.35 + sin(t) * 0.14, 0.08 + mouseShift.y * 0.28 + cos(t) * 0.12, -0.35);
  vec3 c1 = vec3(2.25 + cos(t * 1.0) * 0.18, 0.92 + sin(t * 1.0) * 0.16, -1.05);
  vec3 c2 = vec3(2.05 - sin(t * 1.0) * 0.16, -0.95 + cos(t * 1.0) * 0.15, -0.90);
  vec3 c3 = vec3(0.12 + cos(t * 1.0) * 0.12, -0.82 - sin(t * 1.0) * 0.11, -1.35);
  vec3 c4 = vec3(0.32 - sin(t * 1.0) * 0.10, 1.05 + cos(t * 1.0) * 0.10, -1.55);

  float d = length(p - c0) - 0.92;
  d = smin(d, length(p - c1) - 0.64, 0.42);
  d = smin(d, length(p - c2) - 0.58, 0.40);
  d = smin(d, length(p - c3) - 0.46, 0.36);
  d = smin(d, length(p - c4) - 0.40, 0.36);

  // Fine biological membrane micro-relief (integer harmonics keep loop seamless)
  float ripple = sin(p.x * 5.2 + t * 2.0) * cos(p.y * 4.8 - t) * sin(p.z * 5.0 + t);
  return d + ripple * 0.028;
}

vec3 calcNormal(vec3 p, float t, vec2 mouseShift) {
  vec2 e = vec2(0.004, 0.0);
  return normalize(vec3(
    mapScene(p + e.xyy, t, mouseShift) - mapScene(p - e.xyy, t, mouseShift),
    mapScene(p + e.yxy, t, mouseShift) - mapScene(p - e.yxy, t, mouseShift),
    mapScene(p + e.yyx, t, mouseShift) - mapScene(p - e.yyx, t, mouseShift)
  ));
}

void main() {
  vec2 res = max(uResolution, vec2(1.0));
  vec2 p = (vUv - 0.5) * vec2(res.x / res.y, 1.0) * 2.6;
  vec2 mouseShift = (uPointer - 0.5) * uStrength;

  // Deep clinical mineral-slate ambient backdrop
  vec3 bgDeep = vec3(0.020, 0.062, 0.090);
  vec3 bgGlow = vec3(0.045, 0.185, 0.195);
  float glowMask = exp(-dot(p - vec2(1.15, 0.05), p - vec2(1.15, 0.05)) * 0.38);
  vec3 col = mix(bgDeep, bgGlow, glowMask);

  // Subtle calibrated radial microscopy rings
  float ringR = length(p - vec2(1.15, 0.05));
  float rings = smoothstep(0.012, 0.0, abs(fract(ringR * 0.85 - uPhase * 0.05) - 0.5) - 0.492);
  col += vec3(0.18, 0.52, 0.49) * rings * 0.085 * smoothstep(2.4, 0.5, ringR);

  // Ray-marched translucent cellular bilayer cluster
  vec3 ro = vec3(0.0 + mouseShift.x * 0.25, 0.0 + mouseShift.y * 0.18, 4.1);
  vec3 rd = normalize(vec3(p, -2.35));

  float dist = 0.0;
  float hit = 0.0;
  float closest = 10.0;
  vec3 pos = ro;
  for (int i = 0; i < 48; i++) {
    pos = ro + rd * dist;
    float d = mapScene(pos, uPhase, mouseShift);
    closest = min(closest, d);
    if (d < 0.004) { hit = 1.0; break; }
    dist += d * 0.88;
    if (dist > 9.5) break;
  }

  // Soft volumetric bioluminescent halo around membrane
  float halo = exp(-max(closest, 0.0) * 3.8);
  col += vec3(0.14, 0.58, 0.54) * halo * 0.24;

  if (hit > 0.5) {
    vec3 n = calcNormal(pos, uPhase, mouseShift);
    vec3 v = normalize(ro - pos);
    float fres = pow(1.0 - max(dot(n, v), 0.0), 3.1);

    vec3 keyDir = normalize(vec3(0.65, 0.85, 0.72));
    vec3 rimDir = normalize(vec3(-0.75, 0.25, -0.45));
    float diff = max(dot(n, keyDir), 0.0);
    float rim = pow(max(dot(n, rimDir), 0.0), 2.4);
    vec3 h = normalize(keyDir + v);
    float spec = pow(max(dot(n, h), 0.0), 64.0);

    // Translucent cytoplasm + subtle emerald-silver studio membrane reflection
    vec3 core = mix(vec3(0.04, 0.16, 0.22), vec3(0.09, 0.42, 0.38), diff * 0.85);
    vec3 nucleus = vec3(0.20, 0.72, 0.62) * pow(max(dot(n, v), 0.0), 2.2) * 0.36;
    vec3 edge = vec3(0.62, 0.94, 0.86) * fres * 0.92;
    vec3 rimCol = vec3(0.92, 0.68, 0.44) * rim * 0.34;
    vec3 specCol = vec3(0.96, 0.99, 0.98) * spec * 1.15;

    col = mix(col, core + nucleus + edge + rimCol + specCol, 0.92);
  }

  // Keep left text column calm, dark, and effortlessly legible
  float leftMask = smoothstep(0.02, 0.52, vUv.x);
  col = mix(bgDeep * 0.78, col, 0.28 + 0.72 * leftMask);

  // Subtle filmic grain eliminates banding
  float grain = (hash21(gl_FragCoord.xy + fract(uPhase)) - 0.5) * 0.014;
  col = clamp(col + grain, 0.0, 1.0);
  gl_FragColor = vec4(col, 1.0);
}`;

type Scene = {
  program: WebGLProgram;
  buffer: WebGLBuffer;
  shaders: WebGLShader[];
  uniforms: Record<"uResolution" | "uPointer" | "uPhase" | "uStrength", WebGLUniformLocation | null>;
};

export type CellularHeroController = { setPaused(value: boolean): void; destroy(): void };

export function mountCellularHero(
  root: HTMLDivElement,
  image: HTMLImageElement,
  canvas: HTMLCanvasElement,
  onReady: (ready: boolean) => void,
): CellularHeroController {
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    preserveDrawingBuffer: false,
    powerPreference: "low-power",
  });
  if (!gl) return mountCanvasCellularHero(root, image, canvas, onReady);
  root.dataset.renderer = "webgl";
  const context = gl;
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const hero = root.closest("section") ?? root;
  let scene: Scene | null = null;
  let frame = 0;
  let elapsed = 0;
  let lastPaint = 0;
  let visible = true;
  let paused = false;
  let lost = false;
  let destroyed = false;
  let failed = false;
  let ready = false;
  let narrow = false;
  let resolution = 1;
  let slowFrames = 0;
  let paintedFrames = 0;
  const pointer = [0.5, 0.5];
  const target = [0.5, 0.5];

  function reveal(value: boolean) {
    if (root.dataset.ready !== String(value)) root.dataset.ready = String(value);
    if (ready !== value) {
      ready = value;
      onReady(value);
    }
  }

  function release() {
    if (!scene) return;
    context.deleteBuffer(scene.buffer);
    context.deleteProgram(scene.program);
    scene.shaders.forEach((shader) => context.deleteShader(shader));
    scene = null;
  }

  function createScene() {
    const shaders: WebGLShader[] = [];
    const program = context.createProgram();
    const buffer = context.createBuffer();
    if (!program || !buffer) {
      context.deleteProgram(program);
      context.deleteBuffer(buffer);
      throw new Error("Unable to allocate the cellular renderer");
    }
    try {
      for (const [type, source] of [
        [context.VERTEX_SHADER, vertexSource],
        [context.FRAGMENT_SHADER, fragmentSource],
      ] as const) {
        const shader = context.createShader(type);
        if (!shader) throw new Error("Unable to allocate shader");
        shaders.push(shader);
        context.shaderSource(shader, source);
        context.compileShader(shader);
        if (!context.getShaderParameter(shader, context.COMPILE_STATUS)) {
          throw new Error(context.getShaderInfoLog(shader) ?? "Shader compilation failed");
        }
        context.attachShader(program, shader);
      }
      context.linkProgram(program);
      if (!context.getProgramParameter(program, context.LINK_STATUS)) {
        throw new Error("Shader linking failed");
      }
      context.useProgram(program);
      context.bindBuffer(context.ARRAY_BUFFER, buffer);
      context.bufferData(context.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), context.STATIC_DRAW);
      const position = context.getAttribLocation(program, "aPosition");
      context.enableVertexAttribArray(position);
      context.vertexAttribPointer(position, 2, context.FLOAT, false, 0, 0);
      const names = ["uResolution", "uPointer", "uPhase", "uStrength"] as const;
      const uniforms = Object.fromEntries(
        names.map((name) => [name, context.getUniformLocation(program, name)]),
      ) as Scene["uniforms"];
      scene = { program, buffer, shaders, uniforms };
    } catch (error) {
      shaders.forEach((shader) => context.deleteShader(shader));
      context.deleteProgram(program);
      context.deleteBuffer(buffer);
      throw error;
    }
  }

  function resize() {
    if (!scene || lost || destroyed) return;
    const width = root.clientWidth;
    const height = root.clientHeight;
    if (!width || !height) return;
    narrow = window.innerWidth < 768;
    const pixelBudget = narrow ? 580_000 : 1_150_000;
    const density =
      Math.min(window.devicePixelRatio || 1, narrow ? 1.0 : 1.25, Math.sqrt(pixelBudget / (width * height))) *
      resolution;
    canvas.width = Math.max(1, Math.round(width * density));
    canvas.height = Math.max(1, Math.round(height * density));
    context.viewport(0, 0, canvas.width, canvas.height);
    context.uniform2f(scene.uniforms.uResolution, canvas.width, canvas.height);
    context.uniform1f(scene.uniforms.uStrength, narrow ? 0.65 : 1.0);
  }

  function paint() {
    if (!scene || lost || destroyed) return;
    context.uniform1f(scene.uniforms.uPhase, (elapsed / 14_000) * Math.PI * 2);
    context.uniform2f(scene.uniforms.uPointer, pointer[0], pointer[1]);
    context.drawArrays(context.TRIANGLES, 0, 3);
    reveal(true);
  }

  function canRun() {
    return !destroyed && !failed && !lost && !paused && visible && !document.hidden && !media.matches;
  }

  function tick(now: number) {
    frame = 0;
    if (!canRun()) return;
    frame = requestAnimationFrame(tick);
    const interval = narrow ? 1000 / 24 : 1000 / 48;
    if (lastPaint && now - lastPaint < interval - 1) return;
    const delta = lastPaint ? Math.min(now - lastPaint, 80) : interval;
    elapsed = (elapsed + delta) % 14_000;
    const smoothing = 1 - Math.exp(-delta / 420);
    pointer[0] += (target[0] - pointer[0]) * smoothing;
    pointer[1] += (target[1] - pointer[1]) * smoothing;
    paintedFrames++;
    if (lastPaint && now - lastPaint > 60) slowFrames++;
    lastPaint = now;
    if (paintedFrames === 120 && slowFrames > 40 && resolution === 1) {
      resolution = 0.72;
      resize();
    }
    paint();
  }

  function sync() {
    if (destroyed) return;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    lastPaint = 0;
    const state =
      failed || lost
        ? "static"
        : media.matches
          ? "reduced"
          : paused
            ? "paused"
            : document.hidden
              ? "hidden"
              : !visible
                ? "offscreen"
                : "running";
    root.dataset.animationState = state;
    if (failed || lost || media.matches) reveal(false);
    if (paused && !ready && !failed && !lost && !media.matches && visible && !document.hidden) paint();
    if (canRun()) frame = requestAnimationFrame(tick);
  }

  function onPointer(event: PointerEvent) {
    if (event.pointerType !== "mouse" || !canRun()) return;
    const box = root.getBoundingClientRect();
    target[0] = Math.max(0, Math.min(1, (event.clientX - box.left) / box.width));
    target[1] = 1 - Math.max(0, Math.min(1, (event.clientY - box.top) / box.height));
  }
  function onLeave() {
    target[0] = 0.5;
    target[1] = 0.5;
  }
  function onResize() {
    resize();
    if (visible && !document.hidden && !media.matches && !lost && !failed) paint();
    else reveal(false);
    sync();
  }
  function onLoss(event: Event) {
    event.preventDefault();
    lost = true;
    sync();
  }
  function onRestore() {
    lost = false;
    scene = null;
    try {
      createScene();
      resize();
    } catch {
      failed = true;
    }
    sync();
  }

  createScene();
  resize();
  const observer = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? false;
      sync();
    },
    { threshold: 0 },
  );
  const resizer = new ResizeObserver(onResize);
  observer.observe(hero);
  resizer.observe(root);
  hero.addEventListener("pointermove", onPointer as EventListener, { passive: true });
  hero.addEventListener("pointerleave", onLeave);
  document.addEventListener("visibilitychange", sync);
  media.addEventListener("change", sync);
  window.addEventListener("resize", onResize, { passive: true });
  canvas.addEventListener("webglcontextlost", onLoss);
  canvas.addEventListener("webglcontextrestored", onRestore);
  sync();

  return {
    setPaused(value) {
      paused = value;
      sync();
    },
    destroy() {
      destroyed = true;
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      resizer.disconnect();
      hero.removeEventListener("pointermove", onPointer as EventListener);
      hero.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", sync);
      media.removeEventListener("change", sync);
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("webglcontextlost", onLoss);
      canvas.removeEventListener("webglcontextrestored", onRestore);
      release();
      root.dataset.ready = "false";
      root.dataset.animationState = "static";
      canvas.width = 1;
      canvas.height = 1;
    },
  };
}
