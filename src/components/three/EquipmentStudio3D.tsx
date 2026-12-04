import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import {
  createContactShadowTexture,
  createKnurlBumpTexture,
  createPlateFaceTexture,
  detectSoftwareWebGL,
} from './ironMaterials';

type ApparatusType = 'barbell' | 'kettlebell' | 'dumbbell';
type FinishType = 'crimson' | 'chrome' | 'obsidian';

interface ApparatusMeta {
  id: ApparatusType;
  label: string;
  spec: string;
  weightLabel: string;
}

const APPARATUS_OPTIONS: ApparatusMeta[] = [
  {
    id: 'barbell',
    label: 'Olympic Barbell',
    spec: '20 kg Competition Shaft · Needle Bearings',
    weightLabel: '160 KG LOADED',
  },
  {
    id: 'kettlebell',
    label: 'Competition Bell',
    spec: '32 kg Hollow-Core Steel · Uniform Diameter',
    weightLabel: '32 KG IRON',
  },
  {
    id: 'dumbbell',
    label: 'Knurled Dumbbell',
    spec: 'Machined Hex Heads · 28mm Diamond Grip',
    weightLabel: '45 KG PAIR',
  },
];

const FINISH_OPTIONS: { id: FinishType; label: string; colorHex: string }[] = [
  { id: 'crimson', label: 'Crimson Spec', colorHex: '#DC2626' },
  { id: 'chrome', label: 'Brushed Steel', colorHex: '#D4D4D8' },
  { id: 'obsidian', label: 'Matte Obsidian', colorHex: '#27272A' },
];

export const EquipmentStudio3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const [apparatus, setApparatus] = useState<ApparatusType>('barbell');
  const [finish, setFinish] = useState<FinishType>('crimson');
  const [explodeAmount, setExplodeAmount] = useState<number>(0);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [resetSignal, setResetSignal] = useState<number>(0);

  const stateRef = useRef({
    apparatus,
    finish,
    explodeAmount,
    resetSignal,
    scrollAngle: 0,
  });

  stateRef.current.apparatus = apparatus;
  stateRef.current.finish = finish;
  stateRef.current.explodeAmount = explodeAmount;
  stateRef.current.resetSignal = resetSignal;

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = THREE.MathUtils.clamp((vh - rect.top) / (vh + rect.height), 0, 1);
      stateRef.current.scrollAngle = (progress - 0.5) * 0.9;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || 1000;
    const height = container.clientHeight || 560;
    renderer.setSize(width, height);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0b0e);
    scene.fog = new THREE.FogExp2(0x0b0b0e, 0.048);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(3.4, 2.0, 5.4);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 8.5;
    controls.minPolarAngle = 0.4;
    controls.maxPolarAngle = Math.PI / 2 - 0.08;
    controls.target.set(0, 0.65, 0);

    // Studio 3-Point Lighting Rig
    const hemi = new THREE.HemisphereLight(0xcbd5e1, 0x16090a, 0.65);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff0dd, 2.3);
    keyLight.position.set(4.5, 6.5, 4.5);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -4;
      keyLight.shadow.camera.right = 4;
      keyLight.shadow.camera.top = 4;
      keyLight.shadow.camera.bottom = -4;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdc2626, 2.4);
    rimLight.position.set(-4.5, 3.0, -4.0);
    scene.add(rimLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const knurlTex = createKnurlBumpTexture(maxAniso);
    const shadowTex = createContactShadowTexture();
    const plate25Tex = createPlateFaceTexture('25 KG', 'OLYMPIC SPEC', '#DC2626', maxAniso);
    const plate20Tex = createPlateFaceTexture('20 KG', 'COMPETITION', '#52525B', maxAniso);

    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4d4d8,
      metalness: 0.96,
      roughness: 0.16,
      anisotropy: 0.8,
    });
    const knurlMat = new THREE.MeshPhysicalMaterial({
      color: 0xa1a1aa,
      metalness: 0.9,
      roughness: 0.34,
      bumpMap: knurlTex,
      bumpScale: 0.03,
    });
    const darkRubberMat = new THREE.MeshPhysicalMaterial({
      color: 0x18181b,
      metalness: 0.15,
      roughness: 0.72,
    });
    const accentMat = new THREE.MeshPhysicalMaterial({
      color: 0xdc2626,
      metalness: 0.82,
      roughness: 0.24,
      clearcoat: 0.65,
    });
    const plate25Mat = new THREE.MeshPhysicalMaterial({
      map: plate25Tex,
      metalness: 0.55,
      roughness: 0.45,
      clearcoat: 0.25,
    });
    const plate20Mat = new THREE.MeshPhysicalMaterial({
      map: plate20Tex,
      metalness: 0.55,
      roughness: 0.48,
      clearcoat: 0.2,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc59b43,
      metalness: 0.92,
      roughness: 0.22,
    });

    // Architectural Pedestal Plinth + Contact Shadow
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0x121216,
      metalness: 0.35,
      roughness: 0.75,
    });
    const plinthGeo = new THREE.CylinderGeometry(3.2, 3.4, 0.18, 64);
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.position.y = -0.09;
    plinthMesh.receiveShadow = !isSoftwareGl;
    scene.add(plinthMesh);

    const plinthTrimGeo = new THREE.TorusGeometry(3.21, 0.015, 12, 72);
    plinthTrimGeo.rotateX(Math.PI / 2);
    const plinthTrim = new THREE.Mesh(plinthTrimGeo, accentMat);
    plinthTrim.position.y = 0.0;
    scene.add(plinthTrim);

    const contactShadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.75,
    });
    const contactPlaneGeo = new THREE.PlaneGeometry(4.4, 2.8);
    contactPlaneGeo.rotateX(-Math.PI / 2);
    const contactPlane = new THREE.Mesh(contactPlaneGeo, contactShadowMat);
    contactPlane.position.y = 0.015;
    scene.add(contactPlane);

    const disposables: { dispose: () => void }[] = [
      envTarget,
      knurlTex,
      shadowTex,
      plate25Tex,
      plate20Tex,
      chromeMat,
      knurlMat,
      darkRubberMat,
      accentMat,
      plate25Mat,
      plate20Mat,
      brassMat,
      plinthMat,
      plinthGeo,
      plinthTrimGeo,
      contactShadowMat,
      contactPlaneGeo,
    ];

    // Root stage rotated by scroll + subtle motion
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // --------------------------------------------------------
    // MODEL 1: OLYMPIC BARBELL & CALIBRATED PLATES (11 parts)
    // --------------------------------------------------------
    const barbellGroup = new THREE.Group();
    barbellGroup.position.y = 0.75;

    const shaftGeo = new THREE.CylinderGeometry(0.042, 0.042, 3.0, 28);
    shaftGeo.rotateZ(Math.PI / 2);
    disposables.push(shaftGeo);
    const shaftMesh = new THREE.Mesh(shaftGeo, knurlMat);
    shaftMesh.castShadow = !isSoftwareGl;
    barbellGroup.add(shaftMesh);

    const centerMarkGeo = new THREE.CylinderGeometry(0.044, 0.044, 0.18, 24);
    centerMarkGeo.rotateZ(Math.PI / 2);
    disposables.push(centerMarkGeo);
    const centerMark = new THREE.Mesh(centerMarkGeo, accentMat);
    barbellGroup.add(centerMark);

    const sleeveGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.85, 32);
    sleeveGeo.rotateZ(Math.PI / 2);
    const stopRingGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.08, 32);
    stopRingGeo.rotateZ(Math.PI / 2);
    const plateOuterGeo = new THREE.CylinderGeometry(0.72, 0.72, 0.11, 48);
    plateOuterGeo.rotateZ(Math.PI / 2);
    const plateInnerGeo = new THREE.CylinderGeometry(0.64, 0.64, 0.11, 48);
    plateInnerGeo.rotateZ(Math.PI / 2);
    const collarGeo = new THREE.CylinderGeometry(0.135, 0.135, 0.12, 32);
    collarGeo.rotateZ(Math.PI / 2);
    const bushingRingGeo = new THREE.TorusGeometry(0.078, 0.015, 12, 32);
    bushingRingGeo.rotateY(Math.PI / 2);
    const faceRingGeo = new THREE.CircleGeometry(0.69, 48);
    faceRingGeo.rotateY(Math.PI / 2);

    disposables.push(
      sleeveGeo,
      stopRingGeo,
      plateOuterGeo,
      plateInnerGeo,
      collarGeo,
      bushingRingGeo,
      faceRingGeo,
    );

    const explodeParts: { mesh: THREE.Object3D; baseX: number; explodeOffset: number }[] = [];

    [-1, 1].forEach((side) => {
      const sleeve = new THREE.Mesh(sleeveGeo, chromeMat);
      sleeve.position.x = side * 1.78;
      sleeve.castShadow = !isSoftwareGl;
      barbellGroup.add(sleeve);

      const stop = new THREE.Mesh(stopRingGeo, brassMat);
      stop.position.x = side * 1.38;
      barbellGroup.add(stop);

      const bushing = new THREE.Mesh(bushingRingGeo, brassMat);
      bushing.position.x = side * 1.44;
      barbellGroup.add(bushing);

      // Primary 25kg Plate
      const p1 = new THREE.Group();
      const p1Body = new THREE.Mesh(plateOuterGeo, darkRubberMat);
      p1Body.castShadow = !isSoftwareGl;
      const p1FaceOut = new THREE.Mesh(faceRingGeo, plate25Mat);
      p1FaceOut.position.x = side * 0.056;
      if (side < 0) p1FaceOut.rotation.y = Math.PI;
      p1.add(p1Body, p1FaceOut);
      p1.position.x = side * 1.54;
      barbellGroup.add(p1);
      explodeParts.push({ mesh: p1, baseX: side * 1.54, explodeOffset: side * 0.25 });

      // Secondary 20kg Plate
      const p2 = new THREE.Group();
      const p2Body = new THREE.Mesh(plateInnerGeo, darkRubberMat);
      p2Body.castShadow = !isSoftwareGl;
      const p2FaceOut = new THREE.Mesh(faceRingGeo, plate20Mat);
      p2FaceOut.scale.setScalar(0.88);
      p2FaceOut.position.x = side * 0.056;
      if (side < 0) p2FaceOut.rotation.y = Math.PI;
      p2.add(p2Body, p2FaceOut);
      p2.position.x = side * 1.68;
      barbellGroup.add(p2);
      explodeParts.push({ mesh: p2, baseX: side * 1.68, explodeOffset: side * 0.5 });

      // Precision Lock Collar
      const collar = new THREE.Mesh(collarGeo, accentMat);
      collar.position.x = side * 1.84;
      collar.castShadow = !isSoftwareGl;
      barbellGroup.add(collar);
      explodeParts.push({ mesh: collar, baseX: side * 1.84, explodeOffset: side * 0.78 });
    });

    stageGroup.add(barbellGroup);

    // --------------------------------------------------------
    // MODEL 2: COMPETITION KETTLEBELL (5 distinct parts)
    // --------------------------------------------------------
    const kettleGroup = new THREE.Group();

    const kbProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.55, 0.0),
      new THREE.Vector2(0.76, 0.14),
      new THREE.Vector2(0.86, 0.45),
      new THREE.Vector2(0.85, 0.82),
      new THREE.Vector2(0.72, 1.15),
      new THREE.Vector2(0.46, 1.34),
      new THREE.Vector2(0.0, 1.36),
    ];
    const kbBodyGeo = new THREE.LatheGeometry(kbProfile, 48);
    disposables.push(kbBodyGeo);
    const kbBody = new THREE.Mesh(kbBodyGeo, darkRubberMat);
    kbBody.castShadow = !isSoftwareGl;
    kettleGroup.add(kbBody);

    const kbHandleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.42, 1.24, 0),
      new THREE.Vector3(-0.52, 1.72, 0),
      new THREE.Vector3(0, 1.86, 0),
      new THREE.Vector3(0.52, 1.72, 0),
      new THREE.Vector3(0.42, 1.24, 0),
    ]);
    const kbHandleGeo = new THREE.TubeGeometry(kbHandleCurve, 44, 0.095, 20, false);
    disposables.push(kbHandleGeo);
    const kbHandle = new THREE.Mesh(kbHandleGeo, chromeMat);
    kbHandle.castShadow = !isSoftwareGl;
    kettleGroup.add(kbHandle);

    const kbCollarRingGeo = new THREE.TorusGeometry(0.115, 0.025, 12, 24);
    disposables.push(kbCollarRingGeo);
    [-0.44, 0.44].forEach((x) => {
      const ring = new THREE.Mesh(kbCollarRingGeo, accentMat);
      ring.position.set(x, 1.3, 0);
      ring.rotation.x = Math.PI / 2;
      kettleGroup.add(ring);
    });

    const kbBadgeGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.06, 36);
    kbBadgeGeo.rotateX(Math.PI / 2);
    disposables.push(kbBadgeGeo);
    const kbBadge = new THREE.Mesh(kbBadgeGeo, plate25Mat);
    kbBadge.position.set(0, 0.72, 0.83);
    kettleGroup.add(kbBadge);

    kettleGroup.visible = false;
    stageGroup.add(kettleGroup);

    // --------------------------------------------------------
    // MODEL 3: KNURLED HEX DUMBBELL (8 distinct parts)
    // --------------------------------------------------------
    const dumbbellGroup = new THREE.Group();
    dumbbellGroup.position.y = 0.62;

    const dbHandleGeo = new THREE.CylinderGeometry(0.085, 0.085, 1.15, 32);
    dbHandleGeo.rotateZ(Math.PI / 2);
    disposables.push(dbHandleGeo);
    const dbHandle = new THREE.Mesh(dbHandleGeo, knurlMat);
    dbHandle.castShadow = !isSoftwareGl;
    dumbbellGroup.add(dbHandle);

    const hexHeadGeo = new THREE.CylinderGeometry(0.58, 0.58, 0.46, 6);
    hexHeadGeo.rotateZ(Math.PI / 2);
    const hexChamferGeo = new THREE.CylinderGeometry(0.46, 0.58, 0.08, 6);
    hexChamferGeo.rotateZ(Math.PI / 2);
    const dbRingGeo = new THREE.TorusGeometry(0.24, 0.028, 12, 32);
    dbRingGeo.rotateY(Math.PI / 2);
    const dbEndCapGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.04, 24);
    dbEndCapGeo.rotateZ(Math.PI / 2);
    disposables.push(hexHeadGeo, hexChamferGeo, dbRingGeo, dbEndCapGeo);

    const dbExplodeParts: { mesh: THREE.Object3D; baseX: number; explodeOffset: number }[] = [];

    [-1, 1].forEach((side) => {
      const headGroup = new THREE.Group();
      const head = new THREE.Mesh(hexHeadGeo, darkRubberMat);
      head.castShadow = !isSoftwareGl;
      const chamferOut = new THREE.Mesh(hexChamferGeo, darkRubberMat);
      chamferOut.position.x = side * 0.27;
      if (side < 0) chamferOut.rotation.y = Math.PI;
      const ring = new THREE.Mesh(dbRingGeo, accentMat);
      ring.position.x = side * 0.31;
      const cap = new THREE.Mesh(dbEndCapGeo, chromeMat);
      cap.position.x = side * 0.31;
      headGroup.add(head, chamferOut, ring, cap);
      headGroup.position.x = side * 0.78;
      dumbbellGroup.add(headGroup);
      dbExplodeParts.push({ mesh: headGroup, baseX: side * 0.78, explodeOffset: side * 0.48 });
    });

    dumbbellGroup.visible = false;
    stageGroup.add(dumbbellGroup);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let lastResetSignal = stateRef.current.resetSignal;
    let lastFinish: FinishType = stateRef.current.finish;
    let currentExplode = 0;

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1000;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const {
        apparatus: activeApp,
        finish: activeFinish,
        explodeAmount: targetExplode,
        resetSignal: curReset,
        scrollAngle,
      } = stateRef.current;

      // Toggle visible model
      barbellGroup.visible = activeApp === 'barbell';
      kettleGroup.visible = activeApp === 'kettlebell';
      dumbbellGroup.visible = activeApp === 'dumbbell';

      // Update finish materials smoothly
      if (activeFinish !== lastFinish) {
        lastFinish = activeFinish;
        if (activeFinish === 'crimson') {
          accentMat.color.setHex(0xdc2626);
          darkRubberMat.color.setHex(0x18181b);
          darkRubberMat.metalness = 0.2;
          darkRubberMat.roughness = 0.72;
        } else if (activeFinish === 'chrome') {
          accentMat.color.setHex(0xe4e4e7);
          darkRubberMat.color.setHex(0x52525b);
          darkRubberMat.metalness = 0.85;
          darkRubberMat.roughness = 0.25;
        } else {
          accentMat.color.setHex(0x3f3f46);
          darkRubberMat.color.setHex(0x0f0f12);
          darkRubberMat.metalness = 0.12;
          darkRubberMat.roughness = 0.84;
        }
      }

      // Reset camera preset when requested
      if (curReset !== lastResetSignal) {
        lastResetSignal = curReset;
        camera.position.set(3.4, 2.0, 5.4);
        controls.target.set(0, 0.65, 0);
      }

      // Smoothly damp exploded assembly & scroll rotation
      currentExplode = THREE.MathUtils.damp(currentExplode, targetExplode, 7, delta);
      explodeParts.forEach((p) => {
        p.mesh.position.x = p.baseX + p.explodeOffset * currentExplode;
      });
      dbExplodeParts.forEach((p) => {
        p.mesh.position.x = p.baseX + p.explodeOffset * currentExplode;
      });
      if (activeApp === 'kettlebell') {
        kbHandle.position.y = currentExplode * 0.28;
      }

      stageGroup.rotation.y = THREE.MathUtils.damp(
        stageGroup.rotation.y,
        scrollAngle + clock.getElapsedTime() * 0.12,
        4,
        delta,
      );

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const currentMeta = APPARATUS_OPTIONS.find((a) => a.id === apparatus) ?? APPARATUS_OPTIONS[0];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="equipment-studio-heading"
      className="relative border-y border-white/10 bg-[#0B0B0E] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#DC2626]">
              Interactive Equipment Inspection
            </p>
            <h2
              id="equipment-studio-heading"
              className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white md:text-5xl"
            >
              Calibrated Iron Architecture
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Orbit, inspect finishes, and separate collar assemblies on the same calibrated steel
            featured across our strength floor.
          </p>
        </div>

        {/* Dedicated Unobstructed 3D Viewport Container */}
        <div className="relative h-[500px] w-full overflow-hidden rounded-sm border border-white/10 bg-[#0B0B0E] md:h-[580px]">
          {/* Minimal Top-Left Spec Strip (never blocks center model) */}
          <div className="pointer-events-none absolute left-5 top-5 z-10 max-w-xs">
            <div className="font-display text-2xl font-bold uppercase tracking-wide text-white">
              {currentMeta.label}
            </div>
            <div className="mt-1 flex items-center gap-2 font-mono-tabular text-xs text-zinc-400">
              <span>{currentMeta.weightLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{currentMeta.spec}</span>
            </div>
          </div>

          {/* Top-Right Subtle Interaction Cue */}
          <div className="pointer-events-none absolute right-5 top-5 z-10 hidden sm:block">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-zinc-500">
              Drag to Orbit · Scroll to Zoom
            </span>
          </div>

          {/* Isolated Three.js Mount */}
          <div ref={mountRef} className="h-full w-full" />

          {/* Collapsible Bottom Control Dock (Zero backdrop-filter over WebGL) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex flex-col items-center px-4">
            <button
              type="button"
              onClick={() => setDockCollapsed((prev) => !prev)}
              className="pointer-events-auto mb-2 inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-[#121216] px-3 py-1.5 font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-zinc-300 transition-colors hover:border-[#DC2626] hover:text-white"
            >
              {dockCollapsed ? (
                <>
                  <ChevronUp className="h-3.5 w-3.5" />
                  <span>Show Controls</span>
                </>
              ) : (
                <>
                  <ChevronDown className="h-3.5 w-3.5" />
                  <span>Hide Controls</span>
                </>
              )}
            </button>

            <div
              className={`pointer-events-auto w-full max-w-[920px] rounded-sm border border-white/12 bg-[#111115]/95 px-4 py-3 transition-transform duration-300 ${
                dockCollapsed ? 'translate-y-[140%] opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                {/* Apparatus Selector */}
                <div className="flex items-center gap-1 rounded-sm border border-white/10 bg-[#08080A] p-1">
                  {APPARATUS_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setApparatus(opt.id)}
                      className={`whitespace-nowrap shrink-0 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                        apparatus === opt.id
                          ? 'bg-[#DC2626] text-white'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {/* Finish Swatches */}
                <div className="flex items-center gap-2">
                  <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-zinc-500">
                    Finish
                  </span>
                  {FINISH_OPTIONS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFinish(f.id)}
                      title={f.label}
                      aria-label={`Select ${f.label} finish`}
                      className={`flex h-7 items-center gap-1.5 rounded-sm border px-2.5 text-xs transition-colors ${
                        finish === f.id
                          ? 'border-white bg-white/10 text-white'
                          : 'border-white/10 bg-[#08080A] text-zinc-400 hover:border-white/30'
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-xs"
                        style={{ backgroundColor: f.colorHex }}
                      />
                      <span className="hidden sm:inline whitespace-nowrap">{f.label}</span>
                    </button>
                  ))}
                </div>

                {/* Exploded Assembly Slider + Reset */}
                <div className="flex items-center gap-3">
                  <label
                    htmlFor="explode-range"
                    className="font-mono-tabular text-[11px] uppercase tracking-wider text-zinc-400 whitespace-nowrap"
                  >
                    Explode
                  </label>
                  <input
                    id="explode-range"
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={explodeAmount}
                    onChange={(e) => setExplodeAmount(parseFloat(e.target.value))}
                    className="h-1.5 w-24 cursor-pointer accent-[#DC2626]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setExplodeAmount(0);
                      setResetSignal((n) => n + 1);
                    }}
                    aria-label="Reset 3D camera"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/10 bg-[#08080A] text-zinc-300 transition-colors hover:border-[#DC2626] hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
