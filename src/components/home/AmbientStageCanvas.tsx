"use client";

import React, { useEffect, useRef } from "react";
import { MotionValue } from "framer-motion";
import * as THREE from "three";

interface AmbientStageCanvasProps {
  scrollYProgress: MotionValue<number>;
  accentHex: string;
  isDarkStage: boolean;
  disabled?: boolean;
}

/**
 * Subtle Three.js WebGL ambient layer (z-0) behind the lookbook watermark and photos.
 * Renders a slow silk-like cloth wave mesh and fine floating motes that drift with scroll.
 */
export function AmbientStageCanvas({
  scrollYProgress,
  accentHex,
  isDarkStage,
  disabled = false,
}: AmbientStageCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const targetColorsRef = useRef({
    mesh: new THREE.Color(isDarkStage ? "#faf9f6" : accentHex || "#141414"),
    mote: new THREE.Color(isDarkStage ? "#ffffff" : accentHex || "#3a3a3a"),
    meshOpacity: isDarkStage ? 0.08 : 0.055,
    moteOpacity: isDarkStage ? 0.24 : 0.16,
  });

  useEffect(() => {
    targetColorsRef.current = {
      mesh: new THREE.Color(isDarkStage ? "#faf9f6" : accentHex || "#141414"),
      mote: new THREE.Color(isDarkStage ? "#ffffff" : accentHex || "#3a3a3a"),
      meshOpacity: isDarkStage ? 0.08 : 0.055,
      moteOpacity: isDarkStage ? 0.24 : 0.16,
    };
  }, [accentHex, isDarkStage]);

  useEffect(() => {
    if (disabled) return;
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const width = host.clientWidth || window.innerWidth;
    const height = host.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    // Architectural silk-drape wireframe wave
    const planeGeo = new THREE.PlaneGeometry(16, 8, 42, 22);
    const basePositions = Float32Array.from(planeGeo.attributes.position.array);
    const planeMat = new THREE.MeshBasicMaterial({
      color: targetColorsRef.current.mesh.clone(),
      wireframe: true,
      transparent: true,
      opacity: targetColorsRef.current.meshOpacity,
    });
    const waveMesh = new THREE.Mesh(planeGeo, planeMat);
    waveMesh.rotation.x = -0.35;
    waveMesh.position.y = -0.4;
    scene.add(waveMesh);

    // Fine floating cotton/studio motes
    const moteCount = 65;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.random() - 0.5) * 14;
      motePositions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      motePositions[i * 3 + 2] = (Math.random() - 0.5) * 3;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
    const moteMat = new THREE.PointsMaterial({
      color: targetColorsRef.current.mote.clone(),
      size: 0.045,
      transparent: true,
      opacity: targetColorsRef.current.moteOpacity,
      depthWrite: false,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const renderFrame = () => {
      const t = clock.getElapsedTime();
      const scroll = scrollYProgress.get();

      // Smoothly adapt stage colors
      const target = targetColorsRef.current;
      planeMat.color.lerp(target.mesh, 0.06);
      moteMat.color.lerp(target.mote, 0.06);
      planeMat.opacity += (target.meshOpacity - planeMat.opacity) * 0.06;
      moteMat.opacity += (target.moteOpacity - moteMat.opacity) * 0.06;

      // Undulate cloth wave gently with time + scroll progress
      const posAttr = planeGeo.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const phase = scroll * Math.PI * 2.2;
      for (let i = 0; i < posAttr.count; i++) {
        const ix = i * 3;
        const bx = basePositions[ix];
        const by = basePositions[ix + 1];
        arr[ix + 2] =
          Math.sin(bx * 0.55 + t * 0.65 + phase) * 0.42 +
          Math.cos(by * 0.8 + t * 0.45) * 0.24;
      }
      posAttr.needsUpdate = true;

      waveMesh.rotation.z = pointerX * 0.04 - scroll * 0.08;
      waveMesh.position.x = -scroll * 1.4 + pointerX * 0.25;
      waveMesh.position.y = -0.35 + pointerY * -0.15;

      motes.position.x = -scroll * 2.1 + pointerX * 0.35;
      motes.rotation.y = t * 0.03 + scroll * 0.4;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      planeGeo.dispose();
      planeMat.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [disabled, scrollYProgress]);

  if (disabled) return null;

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  );
}
