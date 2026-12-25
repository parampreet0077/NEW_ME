'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function DemoOne3DMonogram() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.05, 14.6);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const dissolveUniforms = {
      uCutY: { value: -10.0 },
      uInvPsMatrix: { value: new THREE.Matrix4() },
    };

    function applyDotDissolve(mat: THREE.MeshStandardMaterial) {
      mat.onBeforeCompile = function (shader) {
        shader.uniforms.uCutY = dissolveUniforms.uCutY;
        shader.uniforms.uInvPsMatrix = dissolveUniforms.uInvPsMatrix;
        shader.vertexShader = shader.vertexShader
          .replace(
            '#include <common>',
            '#include <common>\nuniform mat4 uInvPsMatrix;\nvarying vec3 vPsPos;'
          )
          .replace(
            '#include <begin_vertex>',
            '#include <begin_vertex>\nvPsPos = (uInvPsMatrix * modelMatrix * vec4(transformed, 1.0)).xyz;'
          );
        shader.fragmentShader = shader.fragmentShader
          .replace(
            '#include <common>',
            '#include <common>\nuniform float uCutY;\nvarying vec3 vPsPos;\nfloat psHash(vec3 p) {\n  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));\n  p *= 17.0;\n  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));\n}'
          )
          .replace(
            '#include <clipping_planes_fragment>',
            '#include <clipping_planes_fragment>\nif (uCutY > -5.0) {\n  float cellCoarse = psHash(floor(vPsPos * 8.5));\n  float cellFine = psHash(floor(vPsPos * 20.0));\n  float dotNoise = mix(cellCoarse, cellFine, 0.45);\n  float localEdge = uCutY + (dotNoise - 0.5) * 0.95;\n  if (vPsPos.y < localEdge) discard;\n}'
          );
      };
      mat.customProgramCacheKey = function () {
        return 'ps-dot-dissolve-v1';
      };
    }

    // Studio 3-Point Lighting on Warm Ivory
    scene.add(new THREE.AmbientLight(0xfff8f2, 1.45));

    const keyLight = new THREE.DirectionalLight(0xfffbf5, 2.5);
    keyLight.position.set(4, 7, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdbeafe, 1.4);
    fillLight.position.set(-6, 2, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x1d4ed8, 2.0);
    rimLight.position.set(1, -4, -4);
    scene.add(rimLight);

    const psRoot = new THREE.Group();
    const baseScale = 1.728;
    psRoot.scale.set(baseScale * 0.86, baseScale * 0.86, baseScale * 0.86);
    psRoot.position.x = 0.22;
    psRoot.rotation.y = 0;
    psRoot.rotation.x = 0;
    scene.add(psRoot);

    const frontMat = new THREE.MeshStandardMaterial({
      color: 0x5d606a,
      metalness: 0.65,
      roughness: 0.22,
      side: THREE.DoubleSide,
    });

    const sideMat = new THREE.MeshStandardMaterial({
      color: 0xc8cad2,
      metalness: 0.88,
      roughness: 0.16,
      side: THREE.DoubleSide,
    });

    applyDotDissolve(frontMat);
    applyDotDissolve(sideMat);

    const extrudeSettings = {
      depth: 0.82,
      bevelEnabled: true,
      bevelThickness: 0.09,
      bevelSize: 0.07,
      bevelSegments: 6,
      curveSegments: 36,
    };

    // Bold, Wide 3D Letter "P"
    const pShape = new THREE.Shape();
    pShape.moveTo(0, -1.35);
    pShape.lineTo(0, 1.35);
    pShape.lineTo(1.36, 1.35);
    pShape.bezierCurveTo(2.2, 1.35, 2.38, 0.9, 2.38, 0.44);
    pShape.bezierCurveTo(2.38, -0.02, 2.2, -0.42, 1.36, -0.42);
    pShape.lineTo(0.78, -0.42);
    pShape.lineTo(0.78, -1.35);
    pShape.lineTo(0, -1.35);

    const pHole = new THREE.Path();
    pHole.moveTo(0.78, 0.14);
    pHole.lineTo(0.78, 0.78);
    pHole.lineTo(1.26, 0.78);
    pHole.bezierCurveTo(1.56, 0.78, 1.62, 0.6, 1.62, 0.46);
    pHole.bezierCurveTo(1.62, 0.3, 1.56, 0.14, 1.26, 0.14);
    pHole.lineTo(0.78, 0.14);
    pShape.holes.push(pHole);

    const pGeo = new THREE.ExtrudeGeometry(pShape, extrudeSettings);
    pGeo.center();
    pGeo.scale(1.5, 1, 1);
    const pMesh = new THREE.Mesh(pGeo, [frontMat, sideMat]);
    pMesh.position.set(-2.35, 0.08, 0.06);

    // Bold, Wide 3D Letter "S"
    const sShape = new THREE.Shape();
    sShape.moveTo(0.05, -0.88);
    sShape.bezierCurveTo(0.38, -1.3, 0.96, -1.42, 1.44, -1.38);
    sShape.bezierCurveTo(2.14, -1.32, 2.32, -0.84, 2.32, -0.46);
    sShape.bezierCurveTo(2.32, 0.06, 1.84, 0.28, 1.2, 0.4);
    sShape.bezierCurveTo(0.76, 0.48, 0.72, 0.6, 0.72, 0.7);
    sShape.bezierCurveTo(0.72, 0.84, 0.9, 0.9, 1.18, 0.9);
    sShape.bezierCurveTo(1.44, 0.9, 1.58, 0.8, 1.66, 0.66);
    sShape.lineTo(2.24, 0.88);
    sShape.bezierCurveTo(2.04, 1.28, 1.6, 1.42, 1.14, 1.42);
    sShape.bezierCurveTo(0.42, 1.42, 0.04, 1.02, 0.04, 0.56);
    sShape.bezierCurveTo(0.04, 0.06, 0.52, -0.16, 1.16, -0.28);
    sShape.bezierCurveTo(1.56, -0.36, 1.62, -0.48, 1.62, -0.6);
    sShape.bezierCurveTo(1.62, -0.78, 1.4, -0.88, 1.12, -0.88);
    sShape.bezierCurveTo(0.82, -0.88, 0.64, -0.76, 0.56, -0.6);
    sShape.lineTo(0.05, -0.88);

    const sGeo = new THREE.ExtrudeGeometry(sShape, extrudeSettings);
    sGeo.center();
    sGeo.scale(1.5, 1, 1);
    const sMesh = new THREE.Mesh(sGeo, [frontMat, sideMat]);
    sMesh.position.set(1.95, -0.06, -0.06);

    psRoot.add(pMesh, sMesh);

    // Dust Disintegration Particle System
    const dustPositions: number[] = [];
    const dustHome: number[] = [];
    const dustColors: number[] = [];
    const dustVel: number[] = [];
    const dustOrder: number[] = [];

    function sampleMeshParticles(
      geo: THREE.BufferGeometry,
      offsetX: number,
      offsetY: number,
      offsetZ: number,
      targetCount: number,
      r: number,
      g: number,
      b: number
    ) {
      const posAttr = geo.attributes.position;
      const indexAttr = geo.index;
      const triCount = indexAttr
        ? Math.floor(indexAttr.count / 3)
        : Math.floor(posAttr.count / 3);
      for (let n = 0; n < targetCount; n++) {
        const triIdx = Math.floor(Math.random() * triCount) * 3;
        const i0 = indexAttr ? indexAttr.getX(triIdx) : triIdx;
        const i1 = indexAttr ? indexAttr.getX(triIdx + 1) : triIdx + 1;
        const i2 = indexAttr ? indexAttr.getX(triIdx + 2) : triIdx + 2;

        let u = Math.random();
        let v = Math.random();
        if (u + v > 1) {
          u = 1 - u;
          v = 1 - v;
        }
        const w = 1 - u - v;

        const x =
          w * posAttr.getX(i0) + u * posAttr.getX(i1) + v * posAttr.getX(i2) + offsetX;
        const y =
          w * posAttr.getY(i0) + u * posAttr.getY(i1) + v * posAttr.getY(i2) + offsetY;
        const z =
          w * posAttr.getZ(i0) + u * posAttr.getZ(i1) + v * posAttr.getZ(i2) + offsetZ;

        dustPositions.push(x, y, z);
        dustHome.push(x, y, z);
        const shade = 0.78 + Math.random() * 0.42;
        dustColors.push(
          Math.min(1, r * shade),
          Math.min(1, g * shade),
          Math.min(1, b * shade)
        );
        dustVel.push(
          (Math.random() - 0.35) * 2.2,
          1.2 + Math.random() * 2.4,
          (Math.random() - 0.5) * 1.8
        );
        dustOrder.push(
          Math.max(0, Math.min(1, (y + 1.48) / 2.96 + (Math.random() - 0.5) * 0.08))
        );
      }
    }

    sampleMeshParticles(pGeo, -2.35, 0.08, 0.06, 5400, 0.2, 0.22, 0.27);
    sampleMeshParticles(sGeo, 1.95, -0.06, -0.06, 5400, 0.2, 0.22, 0.27);

    const dustGeo = new THREE.BufferGeometry();
    const dustPosAttr = new THREE.Float32BufferAttribute(dustPositions, 3);
    dustGeo.setAttribute('position', dustPosAttr);
    dustGeo.setAttribute('color', new THREE.Float32BufferAttribute(dustColors, 3));

    const dotCanvas = document.createElement('canvas');
    dotCanvas.width = 64;
    dotCanvas.height = 64;
    const dCtx = dotCanvas.getContext('2d');
    if (dCtx) {
      const dGrad = dCtx.createRadialGradient(32, 32, 4, 32, 32, 30);
      dGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      dGrad.addColorStop(0.6, 'rgba(255, 255, 255, 0.92)');
      dGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      dCtx.fillStyle = dGrad;
      dCtx.fillRect(0, 0, 64, 64);
    }
    const dotTex = new THREE.CanvasTexture(dotCanvas);

    const dustMat = new THREE.PointsMaterial({
      size: 0.23,
      map: dotTex,
      alphaTest: 0.02,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    const dustPoints = new THREE.Points(dustGeo, dustMat);
    dustPoints.visible = false;
    psRoot.add(dustPoints);

    // Contact Shadow
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const sGrad = sCtx.createRadialGradient(128, 128, 16, 128, 128, 128);
      sGrad.addColorStop(0, 'rgba(31, 27, 21, 0.14)');
      sGrad.addColorStop(0.55, 'rgba(31, 27, 21, 0.05)');
      sGrad.addColorStop(1, 'rgba(31, 27, 21, 0)');
      sCtx.fillStyle = sGrad;
      sCtx.fillRect(0, 0, 256, 256);
    }

    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowGeo = new THREE.PlaneGeometry(11.8, 4.8);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.set(0.22, -3.15, 0);
    scene.add(shadowDisc);

    let snapPhase: 'idle' | 'disintegrating' | 'gone' | 'reassembling' = 'idle';
    let snapTimer = 0;
    const DISINTEGRATE_DUR = 3.6;
    const GONE_PAUSE_DUR = 1.0;
    const REASSEMBLE_DUR = 3.2;

    const handleClick = () => {
      if (snapPhase !== 'idle') return;
      snapPhase = 'disintegrating';
      snapTimer = 0;
      dustPoints.visible = true;
    };

    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      targetMouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetMouseY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const handlePointerLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };

    stage.addEventListener('click', handleClick);
    stage.addEventListener('pointermove', handlePointerMove);
    stage.addEventListener('pointerleave', handlePointerLeave);

    const resize = () => {
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      if (width === 0 || height === 0) return;
      const aspect = width / height;
      camera.aspect = aspect;
      // Pull camera back on narrow portrait viewports so full 3D "PS" monogram stays unclipped
      camera.position.z = aspect < 1 ? Math.min(27, 14.6 / Math.max(aspect, 0.54)) : 14.6;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    resize();
    window.addEventListener('resize', resize);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();
    let isPageVisible = !document.hidden;
    let rafId = 0;

    const handleVisibility = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible && !prefersReducedMotion) {
        clock.getDelta();
        rafId = requestAnimationFrame(animate);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    function easeOutCubic(x: number) {
      return 1 - Math.pow(1 - x, 3);
    }

    function animate() {
      if (!isPageVisible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const damp = 1 - Math.exp(-5.5 * dt);

      smoothMouseX += (targetMouseX - smoothMouseX) * damp;
      smoothMouseY += (targetMouseY - smoothMouseY) * damp;

      if (!prefersReducedMotion) {
        const introT = Math.min(1, t / 1.1);
        const introEase = easeOutCubic(introT);
        const curScale = baseScale * (0.86 + 0.14 * introEase);
        psRoot.scale.set(curScale, curScale, curScale);

        const targetRotY =
          -0.28 * introEase + smoothMouseX * 0.22 + Math.sin(t * 0.5) * 0.08 * introEase;
        const targetRotX =
          0.07 * introEase + smoothMouseY * 0.14 + Math.cos(t * 0.42) * 0.03 * introEase;
        psRoot.rotation.y += (targetRotY - psRoot.rotation.y) * damp;
        psRoot.rotation.x += (targetRotX - psRoot.rotation.x) * damp;

        const floatRoot = Math.sin(t * 1.1) * 0.16;
        psRoot.position.y = floatRoot;

        pMesh.position.y = 0.08 + Math.sin(t * 1.3) * 0.13;
        pMesh.rotation.z = Math.sin(t * 0.75) * 0.025;
        pMesh.rotation.y = Math.sin(t * 0.6) * 0.045;

        sMesh.position.y = -0.06 + Math.sin(t * 1.3 + 1.1) * 0.13;
        sMesh.rotation.z = Math.cos(t * 0.7) * 0.025;
        sMesh.rotation.y = Math.cos(t * 0.6) * 0.045;

        let solidVis = 1;
        let cutY = -10.0;
        if (snapPhase === 'disintegrating') {
          snapTimer += dt;
          const p = Math.min(1, snapTimer / DISINTEGRATE_DUR);
          cutY = -2.05 + p * 4.1;
          solidVis = Math.max(0, 1 - p);
          dustMat.opacity =
            p < 0.8 ? Math.min(1, p * 5.0) : Math.max(0, 1 - (p - 0.8) / 0.2);

          const arr = dustPosAttr.array as Float32Array;
          for (let i = 0; i < dustOrder.length; i++) {
            const localP = Math.max(
              0,
              Math.min(1, (p * 1.25 - dustOrder[i] * 0.85) / 0.4)
            );
            const e = localP * localP;
            const idx = i * 3;
            arr[idx] = dustHome[idx] + dustVel[idx] * e * 2.15;
            arr[idx + 1] = dustHome[idx + 1] + dustVel[idx + 1] * e * 2.25;
            arr[idx + 2] = dustHome[idx + 2] + dustVel[idx + 2] * e * 1.6;
          }
          dustPosAttr.needsUpdate = true;

          if (p >= 1) {
            snapPhase = 'gone';
            snapTimer = 0;
            pMesh.visible = sMesh.visible = false;
          }
        } else if (snapPhase === 'gone') {
          snapTimer += dt;
          cutY = 3.0;
          solidVis = 0;
          dustMat.opacity = 0;
          if (snapTimer >= GONE_PAUSE_DUR) {
            snapPhase = 'reassembling';
            snapTimer = 0;
            pMesh.visible = sMesh.visible = true;
          }
        } else if (snapPhase === 'reassembling') {
          snapTimer += dt;
          const p = Math.min(1, snapTimer / REASSEMBLE_DUR);
          const rev = 1 - p;
          cutY = 2.05 - p * 4.1;
          solidVis = Math.min(1, p);
          dustMat.opacity =
            p < 0.82 ? Math.min(1, p * 5.0) : Math.max(0, 1 - (p - 0.82) / 0.18);

          const arr = dustPosAttr.array as Float32Array;
          for (let i = 0; i < dustOrder.length; i++) {
            const localP = Math.max(
              0,
              Math.min(1, (rev * 1.25 - dustOrder[i] * 0.85) / 0.4)
            );
            const e = localP * localP;
            const idx = i * 3;
            arr[idx] = dustHome[idx] + dustVel[idx] * e * 2.15;
            arr[idx + 1] = dustHome[idx + 1] + dustVel[idx + 1] * e * 2.25;
            arr[idx + 2] = dustHome[idx + 2] + dustVel[idx + 2] * e * 1.6;
          }
          dustPosAttr.needsUpdate = true;

          if (p >= 1) {
            snapPhase = 'idle';
            snapTimer = 0;
            cutY = -10.0;
            solidVis = 1;
            dustPoints.visible = false;
          }
        }

        psRoot.updateMatrixWorld();
        dissolveUniforms.uCutY.value = cutY;
        dissolveUniforms.uInvPsMatrix.value.copy(psRoot.matrixWorld).invert();

        const shadowScale = 1 - floatRoot * 0.22;
        shadowDisc.scale.set(shadowScale, shadowScale, 1);
        shadowMat.opacity = (1 - floatRoot * 0.35) * (0.15 + 0.85 * solidVis);
      }

      renderer.render(scene, camera);
      if (!prefersReducedMotion && isPageVisible) {
        rafId = requestAnimationFrame(animate);
      }
    }

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      stage.removeEventListener('click', handleClick);
      stage.removeEventListener('pointermove', handlePointerMove);
      stage.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
      pGeo.dispose();
      sGeo.dispose();
      dustGeo.dispose();
      shadowGeo.dispose();
      frontMat.dispose();
      sideMat.dispose();
      dustMat.dispose();
      shadowMat.dispose();
      dotTex.dispose();
      shadowTex.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      className="relative w-full border-t border-[#18243A]/10 overflow-hidden"
      style={{
        background:
          'radial-gradient(860px 480px at 84% 18%, rgba(220, 235, 255, 0.55), transparent 72%), radial-gradient(820px 460px at 14% 78%, rgba(234, 231, 255, 0.6), transparent 72%), radial-gradient(640px 360px at 50% 45%, rgba(248, 250, 255, 0.92), transparent 76%), linear-gradient(180deg, #F8FAFF 0%, #E5F0FF 55%, #EAE7FF 100%)',
      }}
    >
      {/* Subtle UI Dot Matrix Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(rgba(24, 36, 58, 0.08) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />

      <div className="relative z-10 w-full px-5 sm:px-10 lg:px-14 pt-6 sm:pt-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#18243A]/10 pb-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#1D4ED8]">
            01
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#18243A]">
            Demo One
          </h2>
        </div>
        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#434655]">
          Interactive 3D · Tap Sculpture
        </span>
      </div>

      <div
        ref={stageRef}
        aria-label="3D PS Monogram Sculpture"
        className="relative z-10 w-full h-[380px] sm:h-[580px] lg:h-[760px] cursor-pointer"
      >
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>
    </div>
  );
}
