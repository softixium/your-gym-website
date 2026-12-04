import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  createKnurlBumpTexture,
  createPlateFaceTexture,
  detectSoftwareWebGL,
} from './ironMaterials';

interface HeroIronCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

const _pointerTarget = new THREE.Vector2();

export const HeroIronCanvas: React.FC<HeroIronCanvasProps> = ({ scrollProgressRef }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 640;
    renderer.setSize(width, height);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-label', 'Interactive 3D calibrated competition plate');
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 6.2);

    // 3-Point Warm / Cool / Crimson Rim Rig
    const hemi = new THREE.HemisphereLight(0xd4e2ff, 0x160a0c, 0.75);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.4);
    keyLight.position.set(4.5, 5.5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdc2626, 2.8);
    rimLight.position.set(-4.5, 2.2, -3.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x94a3b8, 0.9);
    fillLight.position.set(0, -4, 3);
    scene.add(fillLight);

    // Composite 10-part Calibrated Competition Plate & Sleeve Assembly
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const knurlBump = createKnurlBumpTexture(maxAniso);
    const faceMap = createPlateFaceTexture('25 KG', 'CALIBRATED · ±10G', '#DC2626', maxAniso);

    const ironMat = new THREE.MeshPhysicalMaterial({
      color: 0x1a1a1f,
      metalness: 0.72,
      roughness: 0.42,
      clearcoat: 0.25,
      clearcoatRoughness: 0.35,
    });

    const faceMat = new THREE.MeshPhysicalMaterial({
      map: faceMap,
      metalness: 0.55,
      roughness: 0.48,
      clearcoat: 0.3,
    });

    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4d4d8,
      metalness: 0.96,
      roughness: 0.16,
      anisotropy: 0.8,
    });

    const knurledMat = new THREE.MeshPhysicalMaterial({
      color: 0xa1a1aa,
      metalness: 0.92,
      roughness: 0.28,
      bumpMap: knurlBump,
      bumpScale: 0.025,
    });

    const crimsonAnodizedMat = new THREE.MeshPhysicalMaterial({
      color: 0xdc2626,
      metalness: 0.82,
      roughness: 0.22,
      clearcoat: 0.7,
      clearcoatRoughness: 0.15,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc59b43,
      metalness: 0.9,
      roughness: 0.24,
    });

    const assembly = new THREE.Group();
    const disposables: { dispose: () => void }[] = [
      knurlBump,
      faceMap,
      ironMat,
      faceMat,
      chromeMat,
      knurledMat,
      crimsonAnodizedMat,
      brassMat,
      envTarget,
    ];

    // 1. Lathe outer competition plate profile (beveled lip + recessed web)
    const lathePoints = [
      new THREE.Vector2(0.32, -0.14),
      new THREE.Vector2(0.55, -0.14),
      new THREE.Vector2(0.58, -0.09),
      new THREE.Vector2(1.42, -0.09),
      new THREE.Vector2(1.48, -0.17),
      new THREE.Vector2(1.66, -0.17),
      new THREE.Vector2(1.72, -0.12),
      new THREE.Vector2(1.72, 0.12),
      new THREE.Vector2(1.66, 0.17),
      new THREE.Vector2(1.48, 0.17),
      new THREE.Vector2(1.42, 0.09),
      new THREE.Vector2(0.58, 0.09),
      new THREE.Vector2(0.55, 0.14),
      new THREE.Vector2(0.32, 0.14),
    ];
    const plateGeo = new THREE.LatheGeometry(lathePoints, 64);
    plateGeo.rotateX(Math.PI / 2);
    disposables.push(plateGeo);
    const plateMesh = new THREE.Mesh(plateGeo, ironMat);
    assembly.add(plateMesh);

    // 2 & 3. Front & Back Calibrated Face Discs
    const faceDiscGeo = new THREE.RingGeometry(0.56, 1.41, 64);
    disposables.push(faceDiscGeo);
    const frontFace = new THREE.Mesh(faceDiscGeo, faceMat);
    frontFace.position.z = 0.092;
    const backFace = new THREE.Mesh(faceDiscGeo, faceMat);
    backFace.rotation.y = Math.PI;
    backFace.position.z = -0.092;
    assembly.add(frontFace, backFace);

    // 4. Outer Crimson Precision Rim Ring
    const rimTorusGeo = new THREE.TorusGeometry(1.68, 0.024, 16, 72);
    disposables.push(rimTorusGeo);
    const frontRim = new THREE.Mesh(rimTorusGeo, crimsonAnodizedMat);
    frontRim.position.z = 0.145;
    const backRim = new THREE.Mesh(rimTorusGeo, crimsonAnodizedMat);
    backRim.position.z = -0.145;
    assembly.add(frontRim, backRim);

    // 5. Machined Chrome Center Hub Collar
    const hubGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.34, 48, 1, true);
    hubGeo.rotateX(Math.PI / 2);
    disposables.push(hubGeo);
    const hubMesh = new THREE.Mesh(hubGeo, chromeMat);
    assembly.add(hubMesh);

    // 6. Brass Internal Bushing Ring
    const bushingGeo = new THREE.TorusGeometry(0.34, 0.045, 16, 48);
    disposables.push(bushingGeo);
    const bushingFront = new THREE.Mesh(bushingGeo, brassMat);
    bushingFront.position.z = 0.15;
    const bushingBack = new THREE.Mesh(bushingGeo, brassMat);
    bushingBack.position.z = -0.15;
    assembly.add(bushingFront, bushingBack);

    // 7. Competition Barbell Sleeve Stub + Knurled Collar
    const sleeveGeo = new THREE.CylinderGeometry(0.29, 0.29, 1.35, 36);
    sleeveGeo.rotateX(Math.PI / 2);
    disposables.push(sleeveGeo);
    const sleeveMesh = new THREE.Mesh(sleeveGeo, chromeMat);
    sleeveMesh.position.z = 0.04;
    assembly.add(sleeveMesh);

    const collarGeo = new THREE.CylinderGeometry(0.37, 0.37, 0.24, 36);
    collarGeo.rotateX(Math.PI / 2);
    disposables.push(collarGeo);
    const collarMesh = new THREE.Mesh(collarGeo, crimsonAnodizedMat);
    collarMesh.position.z = 0.32;
    assembly.add(collarMesh);

    const knurlCapGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.45, 32);
    knurlCapGeo.rotateX(Math.PI / 2);
    disposables.push(knurlCapGeo);
    const knurlShaft = new THREE.Mesh(knurlCapGeo, knurledMat);
    knurlShaft.position.z = -0.75;
    assembly.add(knurlShaft);

    // 8. Six Socket-Head Hex Calibration Bolts
    const boltGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.22, 6);
    boltGeo.rotateX(Math.PI / 2);
    disposables.push(boltGeo);
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const bolt = new THREE.Mesh(boltGeo, chromeMat);
      bolt.position.set(Math.cos(angle) * 0.52, Math.sin(angle) * 0.52, 0.05);
      assembly.add(bolt);
    }

    assembly.rotation.set(0.22, -0.45, 0.08);
    scene.add(assembly);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer interaction + Drag spin
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let dragRotY = -0.45;
    let dragRotX = 0.22;

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      _pointerTarget.set(nx, ny);

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        dragRotY += dx * 0.008;
        dragRotX = THREE.MathUtils.clamp(dragRotX + dy * 0.006, -0.8, 0.8);
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.style.cursor = 'grabbing';
    };

    const onPointerUp = () => {
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
    };

    renderer.domElement.style.cursor = 'grab';
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 640;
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
      const elapsed = clock.getElapsedTime();
      const scrollVal = scrollProgressRef.current;

      if (!prefersReduced && !isDragging) {
        dragRotY += delta * 0.22;
      }

      const targetY = dragRotY + _pointerTarget.x * 0.35 + scrollVal * Math.PI * 1.4;
      const targetX = dragRotX - _pointerTarget.y * 0.22 + scrollVal * 0.45;
      const targetPosY = prefersReduced ? 0 : Math.sin(elapsed * 1.2) * 0.08;

      assembly.rotation.y = THREE.MathUtils.damp(assembly.rotation.y, targetY, 5, delta);
      assembly.rotation.x = THREE.MathUtils.damp(assembly.rotation.x, targetX, 5, delta);
      assembly.position.y = THREE.MathUtils.damp(assembly.position.y, targetPosY, 4, delta);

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
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  if (contextLost) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-sm border border-white/10 bg-[#111115] p-8 text-center">
        <div>
          <p className="font-display text-2xl uppercase tracking-wide text-white">
            25 KG Competition Steel
          </p>
          <p className="mt-2 text-sm text-zinc-400">
            Calibrated iron floor centerpiece · WebGL display paused
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full select-none">
      <div ref={mountRef} className="h-full w-full" />
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 text-center">
        <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-zinc-400/90">
          Drag to spin · Scroll reactive
        </span>
      </div>
    </div>
  );
};
