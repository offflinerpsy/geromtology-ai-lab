'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import Link from '@/components/site/research-link';

export type AtlasSystemId = 'heart' | 'brain' | 'kidneys' | 'liver' | 'muscle' | 'skin';

interface AtlasSystem {
  id: AtlasSystemId;
  label: string;
  shortLabel: string;
  color: string;
  emissive: string;
  summary: string;
  keyMarkers: string[];
  links: { label: string; href: string }[];
  askQuery: string;
}

const SYSTEMS: AtlasSystem[] = [
  {
    id: 'heart',
    label: 'Heart & Vascular System',
    shortLabel: 'Heart',
    color: '#D45238',
    emissive: '#5C180B',
    summary: 'Routine LDL alone misses lipid particle burden and inherited Lp(a). Compare mass vs. particle units and inflammatory markers together.',
    keyMarkers: ['TG/HDL ratio (mg/dL)', 'Non-HDL cholesterol', 'Lp(a) (mg/dL vs nmol/L)', 'hs-CRP (mg/L)'],
    links: [
      { label: 'TG/HDL Ratio Calculator', href: '/calculators/triglyceride-hdl-ratio' },
      { label: 'TG/HDL Ratio Guide', href: '/articles/triglyceride-to-hdl-ratio-explained' },
      { label: 'Non-HDL Calculator', href: '/calculators/non-hdl-cholesterol-calculator' },
      { label: 'Lp(a) Test Guide', href: '/articles/lipoprotein-a-test' },
    ],
    askQuery: 'How do ApoB, Lp(a), and TG/HDL ratio compare for cardiovascular risk?',
  },
  {
    id: 'brain',
    label: 'Brain, Memory & Sleep',
    shortLabel: 'Brain',
    color: '#5C8FE8',
    emissive: '#112E5E',
    summary: 'Cognitive longevity connects sleep architecture, vascular health, and mood screening. Explore SuperAger imaging evidence and nap timing.',
    keyMarkers: ['Nap duration (min)', 'PHQ-9 / GAD-7 check-ins', 'Blood pressure trend'],
    links: [
      { label: 'SuperAgers Brain Scans', href: '/articles/superagers-memory-brain-scans' },
      { label: 'Ideal Nap Length', href: '/articles/how-long-should-a-nap-be' },
      { label: 'Health Check-Ins', href: '/tools/check-ins' },
    ],
    askQuery: 'What brain imaging features are linked with cognitive SuperAgers?',
  },
  {
    id: 'kidneys',
    label: 'Kidneys & Filtration',
    shortLabel: 'Kidneys',
    color: '#2EA89C',
    emissive: '#0B433E',
    summary: 'Creatinine and eGFR interact with muscle mass and hydration. Interpret trends alongside repeat testing rather than a single lab slip.',
    keyMarkers: ['eGFR (CKD-EPI 2021)', 'Serum creatinine (mg/dL)', 'Albumin context'],
    links: [
      { label: 'eGFR Kidney Calculator', href: '/calculators/egfr-kidney-calculator' },
      { label: 'CBC Blood Test Guide', href: '/articles/what-is-a-cbc-blood-test' },
    ],
    askQuery: 'How does muscle mass affect creatinine-based eGFR estimates?',
  },
  {
    id: 'liver',
    label: 'Liver & Metabolic Axis',
    shortLabel: 'Metabolic',
    color: '#D9A043',
    emissive: '#593A08',
    summary: 'Insulin resistance and metabolic aging appear years before fasting glucose crosses diagnostic thresholds. Track PhenoAge and HOMA-IR in browser memory.',
    keyMarkers: ['HOMA-IR', 'Waist-to-height ratio', 'PhenoAge (9 US markers)', 'Ferritin (ng/mL)'],
    links: [
      { label: 'PhenoAge Calculator', href: '/calculators/phenoage-biological-age-calculator' },
      { label: 'HOMA-IR Calculator', href: '/calculators/homa-ir-calculator' },
      { label: 'Ferritin Range Guide', href: '/articles/ferritin-normal-range' },
    ],
    askQuery: 'What does HOMA-IR measure compared with fasting glucose and A1C?',
  },
  {
    id: 'muscle',
    label: 'Skeletal Muscle & Balance 50+',
    shortLabel: 'Muscle 50+',
    color: '#46C27D',
    emissive: '#0F4D2A',
    summary: 'Preserving quads, glutes, calves, and grip strength protects joint stability and independence after 50. Pair progressive resistance with protein targets.',
    keyMarkers: ['Daily protein (g/kg)', 'Grip strength', 'SARC-F reflection'],
    links: [
      { label: 'Protein Intake Calculator', href: '/calculators/protein-intake-calculator' },
      { label: 'Back & Posture Strength 50+', href: '/articles/posture-and-back-strength-after-50' },
      { label: 'Balance Exercises 50+', href: '/articles/balance-exercises-for-seniors' },
      { label: 'Strength After 80', href: '/articles/strength-training-after-80' },
    ],
    askQuery: 'How much daily protein supports muscle preservation after age 50?',
  },
  {
    id: 'skin',
    label: 'Skin Barrier & Collagen',
    shortLabel: 'Skin',
    color: '#E07F5A',
    emissive: '#5E240E',
    summary: 'Separate laboratory mechanism claims from human facial trials. Sunscreen and retinoids lead human evidence; topical peptides remain optional extras.',
    keyMarkers: ['SPF 30+ daily UV defense', 'Topical retinoid evidence', 'GHK-Cu (PDB 1BKV context)'],
    links: [
      { label: 'Copper Peptides (GHK-Cu)', href: '/articles/copper-peptides-for-skin' },
      { label: 'Zone 2 Heart Rate', href: '/calculators/zone-2-heart-rate' },
    ],
    askQuery: 'How does human evidence for topical GHK-Cu compare with retinoids?',
  },
];

export default function LongevityBodyAtlas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<AtlasSystemId>('heart');
  const [exploded, setExploded] = useState(false);
  const [zoom, setZoom] = useState(9.8);
  const [webglError, setWebglError] = useState(false);

  const selectedRef = useRef<AtlasSystemId>(selectedId);
  const explodedRef = useRef<boolean>(exploded);
  const zoomRef = useRef<number>(zoom);
  useEffect(() => { selectedRef.current = selectedId; }, [selectedId]);
  useEffect(() => { explodedRef.current = exploded; }, [exploded]);
  useEffect(() => { zoomRef.current = zoom; }, [zoom]);

  const active = useMemo(() => SYSTEMS.find((s) => s.id === selectedId) ?? SYSTEMS[0], [selectedId]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      queueMicrotask(() => setWebglError(true));
      return;
    }

    const w = el.clientWidth || 640;
    const h = el.clientHeight || 520;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    el.innerHTML = '';
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 60);
    camera.position.set(0, 0.1, zoomRef.current);

    scene.add(new THREE.HemisphereLight(0xdcebf2, 0x152028, 1.25));
    const key = new THREE.DirectionalLight(0xfff7ea, 2.4);
    key.position.set(4, 7, 6);
    scene.add(key);
    const rim = new THREE.PointLight(0x34d2b3, 14, 24);
    rim.position.set(-4.5, 2, -2);
    scene.add(rim);

    const root = new THREE.Group();
    scene.add(root);

    // Translucent sculptural body reference shell
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0xaabac4,
      transparent: true,
      opacity: 0.18,
      roughness: 0.35,
      metalness: 0.08,
      clearcoat: 0.5,
      depthWrite: false,
    });
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.76, 1.35, 16, 28), shellMat);
    torso.scale.set(1.06, 1.0, 0.66);
    torso.position.y = 0.22;
    root.add(torso);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 20), shellMat);
    head.scale.set(0.92, 1.08, 0.96);
    head.position.y = 1.78;
    root.add(head);

    const legGeo = new THREE.CapsuleGeometry(0.24, 1.55, 10, 18);
    [-0.36, 0.36].forEach((lx) => {
      const leg = new THREE.Mesh(legGeo, shellMat);
      leg.position.set(lx, -1.62, 0);
      root.add(leg);
    });
    const armGeo = new THREE.CapsuleGeometry(0.16, 1.35, 10, 16);
    [-1.08, 1.08].forEach((ax) => {
      const arm = new THREE.Mesh(armGeo, shellMat);
      arm.position.set(ax, 0.26, 0);
      arm.rotation.z = ax < 0 ? 0.16 : -0.16;
      root.add(arm);
    });

    // Selectable anatomical system meshes
    const systemGroups: Record<AtlasSystemId, { group: THREE.Group; base: THREE.Vector3; explodeOffset: THREE.Vector3; mats: THREE.MeshStandardMaterial[] }> = {} as never;
    const pickables: THREE.Object3D[] = [];

    function registerSystem(id: AtlasSystemId, base: THREE.Vector3, explodeOffset: THREE.Vector3, builder: (mat: THREE.MeshStandardMaterial, grp: THREE.Group) => void) {
      const meta = SYSTEMS.find((s) => s.id === id)!;
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(meta.color),
        emissive: new THREE.Color(meta.emissive),
        emissiveIntensity: 0.45,
        roughness: 0.32,
        metalness: 0.18,
      });
      const grp = new THREE.Group();
      grp.position.copy(base);
      builder(mat, grp);
      grp.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          child.userData.systemId = id;
          pickables.push(child);
        }
      });
      root.add(grp);
      systemGroups[id] = { group: grp, base, explodeOffset, mats: [mat] };
    }

    registerSystem('brain', new THREE.Vector3(0, 1.82, 0.04), new THREE.Vector3(0, 0.72, 0.45), (mat, g) => {
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.24, 20, 16), mat);
      l.scale.set(0.86, 0.92, 1.05); l.position.set(-0.11, 0, 0);
      const r = l.clone(); r.position.x = 0.11;
      g.add(l, r);
    });
    registerSystem('heart', new THREE.Vector3(-0.12, 0.62, 0.18), new THREE.Vector3(-0.95, 0.35, 0.85), (mat, g) => {
      const hCore = new THREE.Mesh(new THREE.SphereGeometry(0.26, 22, 18), mat);
      hCore.scale.set(0.92, 1.12, 0.88);
      const arch = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.055, 12, 24, Math.PI * 1.1), mat);
      arch.position.set(0.06, 0.24, 0);
      g.add(hCore, arch);
    });
    registerSystem('liver', new THREE.Vector3(0.28, 0.16, 0.12), new THREE.Vector3(1.05, 0.12, 0.62), (mat, g) => {
      const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.32, 20, 16), mat);
      lobe.scale.set(1.28, 0.62, 0.78);
      g.add(lobe);
    });
    registerSystem('kidneys', new THREE.Vector3(0, -0.22, -0.18), new THREE.Vector3(0, -0.18, -1.05), (mat, g) => {
      const kl = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.16, 8, 16), mat);
      kl.position.set(-0.28, 0, 0); kl.rotation.z = 0.22;
      const kr = kl.clone(); kr.position.x = 0.28; kr.rotation.z = -0.22;
      g.add(kl, kr);
    });
    registerSystem('muscle', new THREE.Vector3(0, -1.42, 0.06), new THREE.Vector3(0, -0.52, 0.82), (mat, g) => {
      [-0.36, 0.36].forEach((qx) => {
        const quad = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.68, 10, 16), mat);
        quad.position.set(qx, 0.26, 0.10);
        const calf = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.56, 10, 16), mat);
        calf.position.set(qx, -0.58, -0.06);
        g.add(quad, calf);
      });
    });
    registerSystem('skin', new THREE.Vector3(1.08, 0.32, 0.05), new THREE.Vector3(0.92, 0.42, 0.12), (mat, g) => {
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.88, 22, 1, true), mat);
      band.rotation.z = -0.16;
      const matD = mat.clone();
      matD.side = THREE.DoubleSide;
      matD.transparent = true;
      matD.opacity = 0.72;
      band.material = matD;
      g.add(band);
    });

    // Subtle pointer drag to orbit + raycast click to pick organ system
    let rotY = 0.22;
    let rotX = 0.08;
    let dragging = false;
    let moved = false;
    let lastX = 0;
    let lastY = 0;
    const raycaster = new THREE.Raycaster();
    const ptr = new THREE.Vector2();

    function onDown(e: PointerEvent) {
      dragging = true;
      moved = false;
      lastX = e.clientX;
      lastY = e.clientY;
    }
    function onMove(e: PointerEvent) {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
      rotY += dx * 0.0085;
      rotX = Math.max(-0.45, Math.min(0.45, rotX + dy * 0.005));
      lastX = e.clientX;
      lastY = e.clientY;
    }
    function onUp(e: PointerEvent) {
      if (!moved) {
        const rect = renderer.domElement.getBoundingClientRect();
        ptr.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        ptr.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(ptr, camera);
        const hits = raycaster.intersectObjects(pickables, false);
        const sid = hits[0]?.object?.userData?.systemId as AtlasSystemId | undefined;
        if (sid) setSelectedId(sid);
      }
      dragging = false;
    }

    renderer.domElement.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    let raf = 0;
    let visible = true;
    const obs = new IntersectionObserver((entries) => { visible = entries[0]?.isIntersecting ?? true; }, { threshold: 0 });
    obs.observe(el);

    const onResize = () => {
      const nw = el.clientWidth || 640;
      const nh = el.clientHeight || 520;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    let t = 0;
    function renderLoop() {
      raf = requestAnimationFrame(renderLoop);
      if (!visible) return;
      t += 0.012;
      if (!dragging && !reduced) rotY += 0.0028;
      root.rotation.y += (rotY - root.rotation.y) * 0.14;
      root.rotation.x += (rotX - root.rotation.x) * 0.14;
      camera.position.z += (zoomRef.current - camera.position.z) * 0.14;
      camera.lookAt(0, -0.18, 0);

      const ex = explodedRef.current ? 1 : 0;
      const sel = selectedRef.current;
      (Object.keys(systemGroups) as AtlasSystemId[]).forEach((id) => {
        const entry = systemGroups[id];
        const targetPos = entry.base.clone().addScaledVector(entry.explodeOffset, ex);
        entry.group.position.lerp(targetPos, 0.12);
        const isSel = id === sel;
        entry.mats.forEach((m) => {
          m.emissiveIntensity = isSel ? 0.95 + (reduced ? 0 : Math.sin(t * 3.0) * 0.25) : 0.22;
        });
        const sc = isSel ? 1.12 : 0.96;
        entry.group.scale.lerp(new THREE.Vector3(sc, sc, sc), 0.12);
      });
      renderer.render(scene, camera);
    }
    renderLoop();

    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      renderer.dispose();
    };
  }, []);

  return (
    <div style={{ display: 'grid', gap: '28px', gridTemplateColumns: 'minmax(0, 1fr)' }} className="atlas-explorer-grid">
      <div
        style={{
          display: 'grid',
          gap: '24px',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          alignItems: 'start',
        }}
      >
        <div
          style={{
            position: 'relative',
            borderRadius: '14px',
            overflow: 'hidden',
            background: 'radial-gradient(circle at 50% 35%, #11323F 0%, #07131B 75%)',
            border: '1px solid rgba(255,255,255,0.12)',
            minHeight: '460px',
          }}
        >
          <div
            ref={containerRef}
            style={{ width: '100%', height: '480px', touchAction: 'none', cursor: 'grab' }}
            aria-label="Interactive 3D Longevity Body Atlas"
          />
          {webglError && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FAF7F1', padding: '24px', textAlign: 'center' }}>
              WebGL is unavailable in this browser. Use the system buttons below to explore linked calculators and guides.
            </div>
          )}
          <div style={{ position: 'absolute', top: '14px', left: '14px', right: '14px', display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'space-between', alignItems: 'center' }}>
            <button
              type="button"
              onClick={() => setExploded((v) => !v)}
              style={{
                padding: '8px 14px',
                borderRadius: '8px',
                border: '1px solid rgba(52,210,179,0.55)',
                background: exploded ? '#2EA89C' : 'rgba(7,19,27,0.78)',
                color: '#FAF7F1',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {exploded ? 'Assemble view' : 'Exploded view'}
            </button>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 12px', borderRadius: '8px', background: 'rgba(7,19,27,0.78)', color: '#D6E2E8', fontSize: '12px', fontWeight: 600 }}>
              Zoom
              <input
                type="range"
                min={6.0}
                max={12.0}
                step={0.2}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                style={{ width: '88px', accentColor: '#34D2B3' }}
              />
            </label>
          </div>
          <div style={{ position: 'absolute', bottom: '12px', left: '14px', right: '14px', color: 'rgba(250,247,241,0.72)', fontSize: '12px' }}>
            Drag to rotate · Tap any anatomical system to inspect biomarkers &amp; free tools.
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }} role="tablist" aria-label="Body systems">
            {SYSTEMS.map((sys) => {
              const isOn = sys.id === selectedId;
              return (
                <button
                  key={sys.id}
                  type="button"
                  role="tab"
                  aria-selected={isOn}
                  onClick={() => setSelectedId(sys.id)}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '999px',
                    border: `1.5px solid ${isOn ? sys.color : 'rgba(17,24,36,0.18)'}`,
                    background: isOn ? '#111824' : '#FAF7F1',
                    color: isOn ? '#FAF7F1' : '#111824',
                    fontSize: '13px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {sys.shortLabel}
                </button>
              );
            })}
          </div>

          <div
            style={{
              padding: '24px',
              borderRadius: '12px',
              background: '#FAF7F1',
              border: '1px solid rgba(17,24,36,0.12)',
              borderTop: `4px solid ${active.color}`,
            }}
          >
            <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#475569', marginBottom: '6px' }}>
              Selected longevity system
            </p>
            <h2 style={{ fontFamily: 'var(--font-heading, Manrope), sans-serif', fontSize: '26px', fontWeight: 800, color: '#111824', marginBottom: '10px' }}>
              {active.label}
            </h2>
            <p style={{ fontSize: '15px', lineHeight: 1.55, color: '#334155', marginBottom: '16px' }}>{active.summary}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
              {active.keyMarkers.map((mk) => (
                <span key={mk} style={{ padding: '5px 10px', borderRadius: '6px', background: '#ECE6DB', color: '#1E293B', fontSize: '12px', fontWeight: 600 }}>
                  {mk}
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {active.links.map((lk) => (
                <Link
                  key={lk.href}
                  href={lk.href}
                  style={{
                    display: 'inline-flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    background: '#111824',
                    color: '#FAF7F1',
                    textDecoration: 'none',
                    fontSize: '14px',
                    fontWeight: 700,
                  }}
                >
                  <span>{lk.label}</span>
                  <span>Explore</span>
                </Link>
              ))}
              <Link
                href={`/laboratory/ask?q=${encodeURIComponent(active.askQuery)}`}
                style={{
                  display: 'inline-flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  background: '#ECE6DB',
                  color: '#111824',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: 700,
                }}
              >
                <span>Ask Evidence Copilot (PubMed)</span>
                <span>Ask</span>
              </Link>
            </div>
          </div>

          <p style={{ fontSize: '12px', lineHeight: 1.5, color: '#64748B' }}>
            Educational anatomical explorer — not a diagnostic, medical, or surgical tool. Open-source anatomy UX inspired by BodyParts3D (CC BY 4.0) &amp; human-atlas.
          </p>
        </div>
      </div>
    </div>
  );
}
