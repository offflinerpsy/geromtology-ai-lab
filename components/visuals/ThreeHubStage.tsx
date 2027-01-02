"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";

export type ThreeHubVariant = "biomarkers" | "helix" | "compass";
export type BiomarkerFocusGroup =
  | "baseline"
  | "membership"
  | "methylation"
  | "all";

export interface ThreeHubStageProps {
  variant: ThreeHubVariant;
  focusGroup?: BiomarkerFocusGroup;
  caption?: string;
  className?: string;
  ariaLabel?: string;
}

interface BiomarkerNode {
  pivot: THREE.Object3D;
  mesh: THREE.Mesh;
  material: THREE.MeshPhysicalMaterial;
  ringMaterial: THREE.LineBasicMaterial;
  group: Exclude<BiomarkerFocusGroup, "all">;
  baseAngle: number;
  radius: number;
  baseScale: number;
  speed: number;
  bobOffset: number;
  bobAmp: number;
}

const DEFAULT_ARIA_LABELS: Record<ThreeHubVariant, string> = {
  biomarkers: "Interactive 3D architectural model of nine clinical biomarkers",
  helix: "Interactive 3D sculptural double helix representing healthy aging",
  compass:
    "Interactive 3D concentric architectural rings representing steady care planning",
};

const FOCUS_CAMERA_TARGETS: Record<
  BiomarkerFocusGroup,
  { x: number; y: number; z: number; tiltX: number; tiltY: number; speed: number }
> = {
  all: { x: 0, y: 0.45, z: 7.4, tiltX: 0.14, tiltY: 0, speed: 1 },
  baseline: { x: -0.35, y: 0.85, z: 6.9, tiltX: 0.28, tiltY: -0.32, speed: 0.68 },
  membership: { x: 0.45, y: 0.25, z: 6.7, tiltX: -0.06, tiltY: 0.36, speed: 0.65 },
  methylation: { x: 0.1, y: -0.45, z: 6.8, tiltX: 0.42, tiltY: 0.18, speed: 0.62 },
};

function createFallbackSvg(variant: ThreeHubVariant) {
  if (variant === "helix") {
    return (
      <svg
        viewBox="0 0 360 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="be-three-fallback-svg"
        aria-hidden="true"
      >
        <path
          d="M126 52C126 112 234 128 234 180C234 232 126 248 126 308"
          stroke="#3d5668"
          strokeOpacity="0.6"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M234 52C234 112 126 128 126 180C126 232 234 248 234 308"
          stroke="#6f8f72"
          strokeOpacity="0.65"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {[78, 108, 138, 180, 222, 252, 282].map((y, index) => (
          <line
            key={y}
            x1={index === 3 ? 132 : 148}
            y1={y}
            x2={index === 3 ? 228 : 212}
            y2={y}
            stroke="#9a958b"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
        ))}
        <circle cx="142" cy="84" r="5" fill="#3d5668" fillOpacity="0.72" />
        <circle cx="218" cy="126" r="5" fill="#6f8f72" fillOpacity="0.72" />
        <circle cx="180" cy="180" r="6" fill="#d8d5cc" stroke="#3d5668" />
        <circle cx="142" cy="234" r="5" fill="#6f8f72" fillOpacity="0.72" />
        <circle cx="218" cy="276" r="5" fill="#3d5668" fillOpacity="0.72" />
      </svg>
    );
  }

  if (variant === "compass") {
    return (
      <svg
        viewBox="0 0 360 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="be-three-fallback-svg"
        aria-hidden="true"
      >
        <circle
          cx="180"
          cy="180"
          r="122"
          stroke="#3d5668"
          strokeOpacity="0.42"
          strokeWidth="1.5"
        />
        <circle
          cx="180"
          cy="180"
          r="86"
          stroke="#9e8669"
          strokeOpacity="0.48"
          strokeWidth="1.5"
        />
        <circle
          cx="180"
          cy="180"
          r="50"
          stroke="#6f8492"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <circle cx="180" cy="180" r="14" fill="#d8d5cc" stroke="#3d5668" strokeOpacity="0.55" strokeWidth="1.5" />
        <line x1="180" y1="36" x2="180" y2="70" stroke="#3d5668" strokeOpacity="0.48" strokeWidth="1.5" />
        <line x1="180" y1="290" x2="180" y2="324" stroke="#3d5668" strokeOpacity="0.48" strokeWidth="1.5" />
        <line x1="36" y1="180" x2="70" y2="180" stroke="#3d5668" strokeOpacity="0.48" strokeWidth="1.5" />
        <line x1="290" y1="180" x2="324" y2="180" stroke="#3d5668" strokeOpacity="0.48" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="be-three-fallback-svg"
      aria-hidden="true"
    >
      {/* Subtle architectural vertical guides */}
      {[104, 180, 256].map((x) => (
        <line
          key={`vx-${x}`}
          x1={x}
          y1="72"
          x2={x}
          y2="288"
          stroke="#3d5668"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
      ))}
      {/* Three horizontal clinical panel reference bands (CMP, CBC, hs-CRP) */}
      {[112, 180, 248].map((y) => (
        <line
          key={`hy-${y}`}
          x1="60"
          y1={y}
          x2="300"
          y2={y}
          stroke="#3d5668"
          strokeOpacity="0.28"
          strokeWidth="1.25"
        />
      ))}
      <rect
        x="52"
        y="68"
        width="256"
        height="224"
        rx="18"
        stroke="#3d5668"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      {/* 9 aligned biomarker reference nodes */}
      <circle cx="104" cy="112" r="9" fill="#3d5668" fillOpacity="0.8" />
      <circle cx="180" cy="112" r="7" fill="#d8d5cc" stroke="#3d5668" strokeOpacity="0.65" strokeWidth="1.5" />
      <circle cx="256" cy="112" r="9" fill="#2ea89c" fillOpacity="0.72" />

      <circle cx="104" cy="180" r="7" fill="#d8d5cc" stroke="#545e65" strokeOpacity="0.55" strokeWidth="1.5" />
      <circle cx="180" cy="180" r="11" fill="#3d5668" fillOpacity="0.88" />
      <circle cx="256" cy="180" r="8" fill="#6f8f72" fillOpacity="0.74" />

      <circle cx="104" cy="248" r="8" fill="#6f8f72" fillOpacity="0.7" />
      <circle cx="180" cy="248" r="7" fill="#d8d5cc" stroke="#3d5668" strokeOpacity="0.6" strokeWidth="1.5" />
      <circle cx="256" cy="248" r="9" fill="#9e8669" fillOpacity="0.72" />
    </svg>
  );
}

function createOrbitPoints(radius: number, segments = 128): THREE.Vector3[] {
  return Array.from({ length: segments }, (_, i) => {
    const angle = (i / segments) * Math.PI * 2;
    return new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
  });
}

function createSoftDotTexture(): THREE.CanvasTexture | null {
  const doc = typeof document !== "undefined" ? document : null;
  if (!doc) return null;
  const size = 64;
  const canvas = doc.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  gradient.addColorStop(0, "rgba(255, 252, 245, 0.95)");
  gradient.addColorStop(0.42, "rgba(182, 192, 196, 0.55)");
  gradient.addColorStop(1, "rgba(182, 192, 196, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function ThreeHubStage({
  variant,
  focusGroup = "all",
  caption,
  className,
  ariaLabel,
}: ThreeHubStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const focusGroupRef = useRef<BiomarkerFocusGroup>(focusGroup);
  const staticRedrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    focusGroupRef.current = focusGroup;
    staticRedrawRef.current?.();
  }, [focusGroup]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    container.dataset.webglReady = "false";

    let renderer: THREE.WebGLRenderer;
    try {
      const context = canvas.getContext("webgl2", {
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      }) ?? canvas.getContext("webgl", {
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });

      if (!context) {
        return;
      }

      renderer = new THREE.WebGLRenderer({
        canvas,
        context,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const finePointerQuery = window.matchMedia("(pointer: fine)");
    let prefersReduced = reducedMotionQuery.matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
    camera.position.set(
      0,
      variant === "helix" ? 0.12 : 0.45,
      variant === "helix" ? 9.4 : 7.4,
    );

    // Calm gallery lighting matching ProAge Atlas warm mineral stone
    const ambient = new THREE.AmbientLight(0xf3efe6, 1.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff7ea, 2.8);
    keyLight.position.set(-4.5, 5.2, 6.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd2dde6, 2.1);
    rimLight.position.set(5.2, -1.6, -4.2);
    scene.add(rimLight);

    const bounceLight = new THREE.DirectionalLight(0xdfe6dc, 0.9);
    bounceLight.position.set(0, -4.5, 3);
    scene.add(bounceLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    const textures = new Set<THREE.Texture>();

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.add(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.add(m);
      return m;
    };

    const biomarkerNodes: BiomarkerNode[] = [];
    let helixGroup: THREE.Group | null = null;
    let helixMotes: THREE.Points | null = null;
    let compassRings: {
      outer: THREE.Group;
      middle: THREE.Group;
      inner: THREE.Group;
      core: THREE.Mesh;
    } | null = null;

    if (variant === "biomarkers") {
      // Brushed mineral core
      const coreGeo = trackGeo(new THREE.SphereGeometry(0.76, 48, 36));
      const coreMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0xd0ccc2,
          roughness: 0.38,
          metalness: 0.22,
          clearcoat: 0.35,
          clearcoatRoughness: 0.32,
          emissive: 0x3d5668,
          emissiveIntensity: 0.05,
        }),
      );
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      rootGroup.add(coreMesh);

      // Subtle inner brushed mineral meridian rings
      const meridianMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x6f7f8a,
          metalness: 0.42,
          roughness: 0.34,
          transparent: true,
          opacity: 0.65,
        }),
      );
      const meridianA = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(0.96, 0.014, 14, 96)),
        meridianMat,
      );
      meridianA.rotation.set(Math.PI / 2.2, 0.24, 0.15);
      rootGroup.add(meridianA);

      const meridianB = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(1.06, 0.01, 14, 96)),
        meridianMat,
      );
      meridianB.rotation.set(0.32, Math.PI / 3.1, -0.4);
      rootGroup.add(meridianB);

      // 3 orbital planes representing Baseline, Membership, and Methylation markers
      const planeConfigs: Array<{
        group: Exclude<BiomarkerFocusGroup, "all">;
        color: number;
        emissive: number;
        radius: number;
        tiltX: number;
        tiltZ: number;
        speed: number;
        sizes: [number, number, number];
        lineColor: number;
      }> = [
        {
          group: "baseline",
          color: 0x3d5668,
          emissive: 0x2f4d63,
          radius: 1.98,
          tiltX: 0.42,
          tiltZ: -0.28,
          speed: 0.18,
          sizes: [0.21, 0.18, 0.2],
          lineColor: 0x3d5668,
        },
        {
          group: "membership",
          color: 0x6f8f72,
          emissive: 0x4d7351,
          radius: 2.38,
          tiltX: -0.48,
          tiltZ: 0.38,
          speed: -0.14,
          sizes: [0.19, 0.22, 0.17],
          lineColor: 0x6f8f72,
        },
        {
          group: "methylation",
          color: 0xd8d5cc,
          emissive: 0x8b8477,
          radius: 1.68,
          tiltX: 0.92,
          tiltZ: 0.56,
          speed: 0.22,
          sizes: [0.17, 0.19, 0.16],
          lineColor: 0x8d887d,
        },
      ];

      const sphereGeo = trackGeo(new THREE.SphereGeometry(1, 36, 28));

      planeConfigs.forEach((plane, planeIdx) => {
        const pivot = new THREE.Group();
        pivot.rotation.set(plane.tiltX, planeIdx * 0.7, plane.tiltZ);
        rootGroup.add(pivot);

        const ringGeo = trackGeo(
          new THREE.BufferGeometry().setFromPoints(
            createOrbitPoints(plane.radius, 128),
          ),
        );
        const ringMat = trackMat(
          new THREE.LineBasicMaterial({
            color: plane.lineColor,
            transparent: true,
            opacity: 0.34,
          }),
        );
        const orbitLine = new THREE.LineLoop(ringGeo, ringMat);
        pivot.add(orbitLine);

        plane.sizes.forEach((size, idx) => {
          const baseAngle =
            (idx / 3) * Math.PI * 2 + planeIdx * 0.85;
          const mat = trackMat(
            new THREE.MeshPhysicalMaterial({
              color: plane.color,
              roughness: plane.group === "methylation" ? 0.24 : 0.2,
              metalness: plane.group === "methylation" ? 0.08 : 0.16,
              transmission: 0.28,
              thickness: 0.7,
              transparent: true,
              opacity: 0.92,
              clearcoat: 0.65,
              clearcoatRoughness: 0.18,
              emissive: plane.emissive,
              emissiveIntensity: 0.08,
            }),
          );
          const mesh = new THREE.Mesh(sphereGeo, mat);
          mesh.scale.setScalar(size);
          mesh.position.set(
            Math.cos(baseAngle) * plane.radius,
            0,
            Math.sin(baseAngle) * plane.radius,
          );
          pivot.add(mesh);

          biomarkerNodes.push({
            pivot,
            mesh,
            material: mat,
            ringMaterial: ringMat,
            group: plane.group,
            baseAngle,
            radius: plane.radius,
            baseScale: size,
            speed: plane.speed,
            bobOffset: planeIdx * 1.9 + idx * 2.1,
            bobAmp: 0.08 + idx * 0.015,
          });
        });
      });

      // Tiny subtle dust motes for depth
      const dustGeo = trackGeo(new THREE.BufferGeometry());
      const dustCount = 28;
      const dustPos = new Float32Array(dustCount * 3);
      for (let i = 0; i < dustCount; i++) {
        const theta = i * 2.39996;
        const r = 2.6 + ((i * 7) % 10) * 0.09;
        dustPos[i * 3] = Math.cos(theta) * r;
        dustPos[i * 3 + 1] = (((i * 13) % 19) / 19 - 0.5) * 3.4;
        dustPos[i * 3 + 2] = Math.sin(theta) * r * 0.85;
      }
      dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
      const dotTexture = createSoftDotTexture();
      if (dotTexture) textures.add(dotTexture);
      const dustMat = trackMat(
        new THREE.PointsMaterial({
          color: 0x6f7f8a,
          size: 0.09,
          map: dotTexture ?? undefined,
          transparent: true,
          opacity: 0.35,
          depthWrite: false,
        }),
      );
      rootGroup.add(new THREE.Points(dustGeo, dustMat));
    } else if (variant === "helix") {
      helixGroup = new THREE.Group();
      helixGroup.rotation.z = -0.32;
      rootGroup.add(helixGroup);

      const strandPointsA: THREE.Vector3[] = [];
      const strandPointsB: THREE.Vector3[] = [];
      const samples = 60;
      const radius = 0.94;
      const height = 4.6;
      const turns = 2.15;

      for (let i = 0; i <= samples; i++) {
        const t = i / samples;
        const angle = t * Math.PI * 2 * turns;
        const y = (t - 0.5) * height;
        strandPointsA.push(
          new THREE.Vector3(
            Math.cos(angle) * radius,
            y,
            Math.sin(angle) * radius,
          ),
        );
        strandPointsB.push(
          new THREE.Vector3(
            Math.cos(angle + Math.PI) * radius,
            y,
            Math.sin(angle + Math.PI) * radius,
          ),
        );
      }

      const curveA = new THREE.CatmullRomCurve3(strandPointsA);
      const curveB = new THREE.CatmullRomCurve3(strandPointsB);

      const strandMatA = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x3d5668,
          roughness: 0.28,
          metalness: 0.28,
          clearcoat: 0.45,
          clearcoatRoughness: 0.25,
        }),
      );
      const strandMatB = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x6f8f72,
          roughness: 0.3,
          metalness: 0.22,
          clearcoat: 0.42,
          clearcoatRoughness: 0.28,
        }),
      );

      helixGroup.add(
        new THREE.Mesh(
          trackGeo(new THREE.TubeGeometry(curveA, 96, 0.055, 14, false)),
          strandMatA,
        ),
      );
      helixGroup.add(
        new THREE.Mesh(
          trackGeo(new THREE.TubeGeometry(curveB, 96, 0.055, 14, false)),
          strandMatB,
        ),
      );

      const nodeGeo = trackGeo(new THREE.SphereGeometry(0.11, 24, 18));
      const nodeMatPearl = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0xdad7cf,
          roughness: 0.28,
          metalness: 0.14,
          clearcoat: 0.5,
        }),
      );
      const rungMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xa49f96,
          roughness: 0.42,
          metalness: 0.32,
          transparent: true,
          opacity: 0.72,
        }),
      );

      const rungCount = 17;
      const up = new THREE.Vector3(0, 1, 0);
      for (let i = 0; i < rungCount; i++) {
        const t = (i + 0.5) / rungCount;
        const pA = curveA.getPoint(t);
        const pB = curveB.getPoint(t);

        const nA = new THREE.Mesh(nodeGeo, i % 3 === 0 ? nodeMatPearl : strandMatA);
        nA.position.copy(pA);
        helixGroup.add(nA);

        const nB = new THREE.Mesh(nodeGeo, i % 3 === 1 ? nodeMatPearl : strandMatB);
        nB.position.copy(pB);
        helixGroup.add(nB);

        const delta = pB.clone().sub(pA);
        const rung = new THREE.Mesh(
          trackGeo(
            new THREE.CylinderGeometry(0.017, 0.017, delta.length(), 10),
          ),
          rungMat,
        );
        rung.position.copy(pA).add(pB).multiplyScalar(0.5);
        rung.quaternion.setFromUnitVectors(up, delta.normalize());
        helixGroup.add(rung);
      }

      // Delicate architectural orbital halo
      const haloMat = trackMat(
        new THREE.LineBasicMaterial({
          color: 0x3d5668,
          transparent: true,
          opacity: 0.22,
        }),
      );
      const halo = new THREE.LineLoop(
        trackGeo(new THREE.BufferGeometry().setFromPoints(createOrbitPoints(2.25, 128))),
        haloMat,
      );
      halo.rotation.set(0.32, 0, -0.32);
      rootGroup.add(halo);

      // Soft floating mineral motes
      const moteCount = 34;
      const motePos = new Float32Array(moteCount * 3);
      for (let i = 0; i < moteCount; i++) {
        const angle = i * 2.39996;
        const r = 1.6 + ((i * 11) % 13) * 0.12;
        motePos[i * 3] = Math.cos(angle) * r;
        motePos[i * 3 + 1] = (((i * 7) % 21) / 21 - 0.5) * 4.4;
        motePos[i * 3 + 2] = Math.sin(angle) * r;
      }
      const moteGeo = trackGeo(new THREE.BufferGeometry());
      moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
      const dotTexture = createSoftDotTexture();
      if (dotTexture) textures.add(dotTexture);
      const moteMat = trackMat(
        new THREE.PointsMaterial({
          color: 0x7b8d87,
          size: 0.12,
          map: dotTexture ?? undefined,
          transparent: true,
          opacity: 0.5,
          depthWrite: false,
        }),
      );
      helixMotes = new THREE.Points(moteGeo, moteMat);
      rootGroup.add(helixMotes);
    } else {
      // variant === "compass": 3 balanced concentric architectural rings
      const slateMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x3d5668,
          metalness: 0.42,
          roughness: 0.34,
          clearcoat: 0.35,
          clearcoatRoughness: 0.28,
        }),
      );
      const brassStoneMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0xa28b71,
          metalness: 0.5,
          roughness: 0.32,
          clearcoat: 0.3,
        }),
      );
      const silverSlateMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x7a8d99,
          metalness: 0.36,
          roughness: 0.38,
        }),
      );
      const pearlCoreMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0xdcd8ce,
          metalness: 0.14,
          roughness: 0.28,
          clearcoat: 0.55,
          clearcoatRoughness: 0.2,
          emissive: 0x8f8272,
          emissiveIntensity: 0.06,
        }),
      );

      const outer = new THREE.Group();
      outer.add(
        new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(2.15, 0.048, 20, 128)),
          slateMat,
        ),
      );
      // Four understated cardinal markers on outer ring
      const tickGeo = trackGeo(new THREE.BoxGeometry(0.04, 0.16, 0.08));
      [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].forEach((angle) => {
        const tick = new THREE.Mesh(tickGeo, brassStoneMat);
        tick.position.set(Math.cos(angle) * 2.15, Math.sin(angle) * 2.15, 0);
        tick.rotation.z = angle + Math.PI / 2;
        outer.add(tick);
      });
      rootGroup.add(outer);

      const middle = new THREE.Group();
      middle.rotation.set(0.55, 0.35, -0.2);
      middle.add(
        new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(1.64, 0.036, 18, 112)),
          brassStoneMat,
        ),
      );
      // Small opposing pin spheres
      const pinGeo = trackGeo(new THREE.SphereGeometry(0.068, 20, 16));
      const pinA = new THREE.Mesh(pinGeo, slateMat);
      pinA.position.set(1.64, 0, 0);
      const pinB = new THREE.Mesh(pinGeo, slateMat);
      pinB.position.set(-1.64, 0, 0);
      middle.add(pinA, pinB);
      rootGroup.add(middle);

      const inner = new THREE.Group();
      inner.rotation.set(-0.42, 0.72, 0.5);
      inner.add(
        new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(1.16, 0.026, 16, 96)),
          silverSlateMat,
        ),
      );
      rootGroup.add(inner);

      const core = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.54, 42, 32)),
        pearlCoreMat,
      );
      rootGroup.add(core);

      // Subtle architectural meridian ring behind the compass
      const backHalo = new THREE.LineLoop(
        trackGeo(new THREE.BufferGeometry().setFromPoints(createOrbitPoints(2.5, 128))),
        trackMat(
          new THREE.LineBasicMaterial({
            color: 0x3d5668,
            transparent: true,
            opacity: 0.16,
          }),
        ),
      );
      backHalo.rotation.x = Math.PI / 2;
      rootGroup.add(backHalo);

      compassRings = { outer, middle, inner, core };
    }

    // Smoothly damped state
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    const camCurrent = { x: camera.position.x, y: camera.position.y, z: camera.position.z };
    const rootTilt = { x: 0, y: 0 };
    let phase = 0;
    let lastTime = performance.now();
    let frameId = 0;
    let isVisible = true;
    let hasPaintedOnce = false;
    let disposed = false;

    const applySceneState = (dt: number, instant = false) => {
      const lerpAlpha = instant ? 1 : Math.min(1, dt * 3.2);
      const pointerAlpha = instant ? 1 : Math.min(1, dt * 4.5);

      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * pointerAlpha;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * pointerAlpha;

      const focus = focusGroupRef.current;
      const target =
        variant === "biomarkers"
          ? FOCUS_CAMERA_TARGETS[focus]
          : FOCUS_CAMERA_TARGETS.all;

      const targetZ = variant === "helix" ? 8.2 : target.z;

      camCurrent.x += (target.x + pointerCurrent.x * 0.42 - camCurrent.x) * lerpAlpha;
      camCurrent.y += (target.y - pointerCurrent.y * 0.34 - camCurrent.y) * lerpAlpha;
      camCurrent.z += (targetZ - camCurrent.z) * lerpAlpha;

      camera.position.set(camCurrent.x, camCurrent.y, camCurrent.z);
      camera.lookAt(0, 0, 0);

      rootTilt.x += (target.tiltX + pointerCurrent.y * 0.12 - rootTilt.x) * lerpAlpha;
      rootTilt.y += (target.tiltY + pointerCurrent.x * 0.16 - rootTilt.y) * lerpAlpha;

      phase += dt * target.speed;

      if (variant === "biomarkers") {
        rootGroup.rotation.x = rootTilt.x;
        rootGroup.rotation.y = rootTilt.y + phase * 0.09;

        biomarkerNodes.forEach((node) => {
          const isAll = focus === "all";
          const isFocused = isAll || node.group === focus;
          const angle = node.baseAngle + phase * node.speed;
          node.mesh.position.set(
            Math.cos(angle) * node.radius,
            Math.sin(phase * 0.75 + node.bobOffset) * node.bobAmp,
            Math.sin(angle) * node.radius,
          );

          const scaleTarget = isAll
            ? node.baseScale
            : isFocused
              ? node.baseScale * 1.24
              : node.baseScale * 0.84;
          const nextScale =
            node.mesh.scale.x + (scaleTarget - node.mesh.scale.x) * lerpAlpha;
          node.mesh.scale.setScalar(nextScale);

          const targetOpacity = isAll ? 0.92 : isFocused ? 0.98 : 0.34;
          node.material.opacity +=
            (targetOpacity - node.material.opacity) * lerpAlpha;

          const targetEmissive = isAll ? 0.09 : isFocused ? 0.36 : 0.02;
          node.material.emissiveIntensity +=
            (targetEmissive - node.material.emissiveIntensity) * lerpAlpha;

          const targetRingOpacity = isAll ? 0.34 : isFocused ? 0.62 : 0.12;
          node.ringMaterial.opacity +=
            (targetRingOpacity - node.ringMaterial.opacity) * lerpAlpha;
        });
      } else if (variant === "helix" && helixGroup) {
        helixGroup.rotation.y = phase * 0.28 + pointerCurrent.x * 0.25;
        helixGroup.rotation.x = pointerCurrent.y * 0.14;
        if (helixMotes) {
          helixMotes.rotation.y = -phase * 0.08;
        }
      } else if (variant === "compass" && compassRings) {
        compassRings.outer.rotation.y = Math.sin(phase * 0.26) * 0.36 + pointerCurrent.x * 0.22;
        compassRings.outer.rotation.x = Math.cos(phase * 0.2) * 0.18 + pointerCurrent.y * 0.18;

        compassRings.middle.rotation.y = 0.35 + phase * 0.22;
        compassRings.middle.rotation.x = 0.55 + Math.sin(phase * 0.32) * 0.22;

        compassRings.inner.rotation.z = 0.5 - phase * 0.28;
        compassRings.inner.rotation.x = -0.42 + Math.cos(phase * 0.38) * 0.28;

        const coreScale = 1 + Math.sin(phase * 0.85) * 0.035;
        compassRings.core.scale.setScalar(coreScale);
      }

      renderer.render(scene, camera);

      if (!hasPaintedOnce) {
        hasPaintedOnce = true;
        container.dataset.webglReady = "true";
      }
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height, false);
      if (prefersReduced || !isVisible) {
        applySceneState(0, true);
      }
    };

    const stopLoop = () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    const tick = (now: number) => {
      frameId = 0;
      if (disposed || prefersReduced || !isVisible || document.hidden) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      applySceneState(dt, false);
      frameId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (disposed || prefersReduced || !isVisible || document.hidden || frameId) {
        return;
      }
      lastTime = performance.now();
      frameId = requestAnimationFrame(tick);
    };

    staticRedrawRef.current = () => {
      if (disposed) return;
      if (prefersReduced) {
        applySceneState(0, true);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (prefersReduced || !finePointerQuery.matches) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      pointerTarget.x = Math.max(-1, Math.min(1, nx));
      pointerTarget.y = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const handleReducedMotionChange = (event: MediaQueryListEvent) => {
      prefersReduced = event.matches;
      if (prefersReduced) {
        stopLoop();
        applySceneState(0, true);
      } else {
        startLoop();
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = entry ? entry.isIntersecting : true;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(container);

    container.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    container.addEventListener("pointerleave", handlePointerLeave, {
      passive: true,
    });
    document.addEventListener("visibilitychange", handleVisibility);
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);

    resize();
    applySceneState(0, true);
    if (!prefersReduced) {
      startLoop();
    }

    return () => {
      disposed = true;
      staticRedrawRef.current = null;
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
      reducedMotionQuery.removeEventListener(
        "change",
        handleReducedMotionChange,
      );
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    };
  }, [variant]);

  return (
    <div
      ref={containerRef}
      className={cn("be-three-stage", `be-three-stage-${variant}`, className)}
      data-webgl-ready="false"
      role="img"
      aria-label={ariaLabel ?? DEFAULT_ARIA_LABELS[variant]}
    >
      <div className="be-three-fallback" aria-hidden="true">
        {createFallbackSvg(variant)}
      </div>
      <canvas ref={canvasRef} className="be-three-canvas" aria-hidden="true" />
      {caption ? <span className="be-three-caption">{caption}</span> : null}
    </div>
  );
}

export default ThreeHubStage;
