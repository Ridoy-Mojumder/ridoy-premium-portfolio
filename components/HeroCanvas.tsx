"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/**
 * Signature hero object — the v2 composition Ridoy approved, polished:
 * glossy black clearcoat torus ring, ember faceted core, orbiting silver
 * + ember spheres, two thin orbit hairlines (silver + ember), ember rim
 * light. One fixed canvas behind hero + manifesto + marquee:
 *   1. loader vanishes -> ring/core/spheres converge in (one shot)
 *   2. manifesto scroll -> core + spheres drift apart across the text
 *      while the ring tilts/opens (scroll-scrubbed, reversible)
 *   3. marquee -> everything rejoins, then fades before the light chapter
 * Hero placement keeps RIDOY MOJUMDER. fully readable: object sits
 * centre-right above the outline line, never clips the viewport edge,
 * never covers the final R/period; phone parks it above the badge.
 * DPR capped, pauses when faded/hidden, disposes, reduced-motion static.
 */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => { const t = clamp01(v); return t * t * (3 - 2 * t); };
const easeOut = (v: number) => 1 - Math.pow(1 - clamp01(v), 4);

function orbitLine(rx: number, ry: number, color: number, opacity: number) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 160; i++) {
    const a = (i / 160) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * rx, Math.sin(a) * ry, 0));
  }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
  return new THREE.Line(geo, mat);
}

export default function HeroCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = window.innerWidth < 640;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, phone ? 1.75 : 2));
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.55;
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 10.5);

    const group = new THREE.Group();
    scene.add(group);

    // --- Ring: glossy obsidian torus, clearcoat highlights ---
    const ringMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b0b0d, roughness: 0.17, metalness: 0.38,
      clearcoat: 1, clearcoatRoughness: 0.05,
      specularIntensity: 1.25, envMapIntensity: 0.85,
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.42, 72, 200), ringMat);
    group.add(ring);

    // --- Core: ember faceted icosahedron ---
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0xb9341f, roughness: 0.24, metalness: 0.3, flatShading: true,
      clearcoat: 1, clearcoatRoughness: 0.08,
      specularIntensity: 1.1, envMapIntensity: 0.9, emissive: 0x2a0803,
    });
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.72, 0), coreMat);
    group.add(core);

    // --- Orbiting spheres ---
    const silverMat = new THREE.MeshPhysicalMaterial({
      color: 0xd8d8d8, roughness: 0.13, metalness: 0.96,
      clearcoat: 1, clearcoatRoughness: 0.06,
      specularIntensity: 1.25, envMapIntensity: 1.6,
    });
    const emberMat = new THREE.MeshPhysicalMaterial({
      color: 0xe8641e, roughness: 0.18, metalness: 0.45,
      clearcoat: 1, clearcoatRoughness: 0.08,
      specularIntensity: 1.2, envMapIntensity: 1.35, emissive: 0x2e0d03,
    });
    const spheres = [
      { mesh: new THREE.Mesh(new THREE.SphereGeometry(0.17, 48, 32), silverMat), rx: 2.88, ry: 0.96, speed: 0.42, phase: 0.35 },
      { mesh: new THREE.Mesh(new THREE.SphereGeometry(0.115, 40, 28), emberMat), rx: 2.62, ry: 0.88, speed: -0.55, phase: 2.6 },
      { mesh: new THREE.Mesh(new THREE.SphereGeometry(0.075, 32, 24), silverMat), rx: 2.88, ry: 0.96, speed: 0.42, phase: 3.5 },
    ];
    spheres.forEach((s) => group.add(s.mesh));

    // --- Orbit hairlines ---
    const orbitA = orbitLine(2.88, 0.96, 0xd8d8d8, 0.5);
    const orbitB = orbitLine(2.62, 0.88, 0xd9432b, 0.65);
    orbitA.rotation.z = -0.32;
    orbitB.rotation.z = -0.26;
    group.add(orbitA, orbitB);

    // --- Lighting: white key, silver back-rim, ember rim + glow ---
    scene.add(new THREE.AmbientLight(0xd8d8d8, 0.65));
    const key = new THREE.DirectionalLight(0xffffff, 5.8);
    key.position.set(5, 6, 7);
    scene.add(key);
    const rimSilver = new THREE.DirectionalLight(0xe8e8ec, 4.0);
    rimSilver.position.set(7, 3, -4);
    scene.add(rimSilver);
    const rimEmber = new THREE.DirectionalLight(0xd9432b, 4.6);
    rimEmber.position.set(-7, -2, -3);
    scene.add(rimEmber);
    const glow = new THREE.PointLight(0xe8641e, 30, 18);
    glow.position.set(-3.4, -2.4, 3.2);
    scene.add(glow);
    const fill = new THREE.DirectionalLight(0x9c9c9c, 1.5);
    fill.position.set(-4, 4, 6);
    scene.add(fill);

    // --- Anchors + badge box ---
    let anchors = { manifesto: 0, marquee: 0, snapshot: 0 };
    let badgeTop = 0;
    const measure = () => {
      const top = (sel: string) => {
        const el = document.querySelector<HTMLElement>(sel);
        return el ? el.getBoundingClientRect().top + window.scrollY : 0;
      };
      anchors = { manifesto: top(".manifesto"), marquee: top(".marquee-band"), snapshot: top(".snapshot") };
      const badge = document.querySelector<HTMLElement>(".hero-badge");
      if (badge) badgeTop = badge.getBoundingClientRect().top + window.scrollY;
    };
    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      measure();
    };
    resize();
    window.addEventListener("resize", resize);
    const remeasure = window.setTimeout(measure, 900);
    if (document.fonts?.ready) document.fonts.ready.then(() => measure()).catch(() => {});

    let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;
    const onMouse = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!phone) window.addEventListener("mousemove", onMouse, { passive: true });

    let introStart = reduced ? -1e9 : Number.POSITIVE_INFINITY;
    const startIntro = () => { if (!Number.isFinite(introStart)) introStart = performance.now(); };
    if ((window as unknown as { __rmLoaderDone?: boolean }).__rmLoaderDone) startIntro();
    window.addEventListener("rm:loader-done", startIntro);
    const fallback = window.setTimeout(startIntro, 2400);

    const clock = new THREE.Clock();
    let raf = 0;

    const render = () => {
      const t = reduced ? 1.2 : clock.getElapsedTime();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const y = window.scrollY;

      const breakP = smooth((y - (anchors.manifesto - vh * 0.72)) / (vh * 0.95));
      const rejoinP = smooth((y - (anchors.marquee - vh * 1.2)) / (vh * 0.7));
      const fadeP = smooth((y - (anchors.snapshot - vh * 0.6)) / (vh * 0.5));
      const explode = breakP * (1 - rejoinP);
      const intro = reduced ? 1 : easeOut((performance.now() - introStart) / 1500);

      mount.style.opacity = String(intro * (1 - fadeP));
      mount.style.visibility = fadeP >= 1 ? "hidden" : "visible";
      if (fadeP >= 1) return;

      mouseX += (targetX - mouseX) * 0.045;
      mouseY += (targetY - mouseY) * 0.045;

      // Ring: slow continuous turn + float; tilts/opens on manifesto
      ring.rotation.set(
        0.16 + Math.sin(t * 0.28) * 0.1 - mouseY * 0.1 + explode * 0.55,
        -0.55 + Math.sin(t * 0.35) * 0.24 + mouseX * 0.18 + explode * 0.7,
        -0.22 + Math.sin(t * 0.2) * 0.05
      );
      ring.position.set(explode * 0.85, Math.sin(t * 0.7) * 0.07, 0);

      // Core: counter-rotation, drifts across text when exploded
      core.rotation.set(t * 0.32, -t * 0.45, t * 0.18);
      const converge = 1 - intro;
      core.position.set(
        -explode * 1.25 + converge * 1.5,
        Math.sin(t * 0.9) * 0.08 - explode * 0.75 - converge * 1.0,
        explode * 0.5
      );
      core.scale.setScalar(1 + explode * 0.18);

      // Spheres ride their orbit paths; radius expands when exploded
      for (const s of spheres) {
        const a = s.phase + t * s.speed;
        const expand = 1 + explode * 0.42 + converge * 0.5;
        const lx = Math.cos(a) * s.rx * expand;
        const ly = Math.sin(a) * s.ry * expand;
        const rot = s.rx > 2.75 ? -0.32 : -0.26;
        s.mesh.position.set(
          lx * Math.cos(rot) - ly * Math.sin(rot),
          lx * Math.sin(rot) + ly * Math.cos(rot) + Math.sin(t * 0.8 + s.phase) * 0.04,
          Math.sin(a) * 0.65
        );
      }
      const orbitScale = 1 + explode * 0.3 + converge * 0.35;
      orbitA.scale.setScalar(orbitScale);
      orbitB.scale.setScalar(orbitScale);
      (orbitA.material as THREE.LineBasicMaterial).opacity = 0.5 * (1 - explode * 0.45);
      (orbitB.material as THREE.LineBasicMaterial).opacity = 0.65 * (1 - explode * 0.45);

      // Placement (viewport px -> world). Ring outer diameter = 3.94 units.
      const visibleH = 2 * 10.5 * Math.tan(THREE.MathUtils.degToRad(18));
      const visibleW = visibleH * (vw / vh);
      const pxPerUnit = vh / visibleH;
      const isPhone = vw < 640;
      const isTablet = !isPhone && vw < 1024;
      let scale: number, centreXPx: number, centreYPx: number;
      if (isPhone) {
        const top = badgeTop > 0 ? badgeTop : vh * 0.28;
        const diameter = Math.max(118, Math.min(168, top - 92));
        scale = diameter / (3.94 * pxPerUnit);
        centreXPx = vw * 0.62;
        centreYPx = 84 + diameter / 2;
      } else if (isTablet) {
        const diameter = Math.min(320, vw * 0.4);
        scale = diameter / (3.94 * pxPerUnit);
        centreXPx = vw * 0.64;
        centreYPx = vh * 0.34;
      } else {
        const diameter = Math.min(388, vw * 0.272);
        scale = diameter / (3.94 * pxPerUnit);
        centreXPx = vw * 0.645;
        centreYPx = vh * 0.345;
      }
      const heroX = (centreXPx / vw - 0.5) * visibleW;
      const heroY = (0.5 - centreYPx / vh) * visibleH;

      const centreScale = scale * (isPhone ? 1.15 : 1.08);
      const baseScale = scale + (centreScale - scale) * breakP;
      group.scale.setScalar(baseScale * (0.84 + intro * 0.16) * (1 - fadeP * 0.3));
      group.position.set(
        heroX * (1 - breakP) + mouseX * 0.12,
        heroY * (1 - breakP) - mouseY * 0.08 - fadeP * 0.8,
        0
      );
      group.rotation.y = mouseX * 0.06;
      group.rotation.x = -mouseY * 0.04;

      camera.position.x = mouseX * 0.28;
      camera.position.y = -mouseY * 0.18;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    const cleanup = () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("rm:loader-done", startIntro);
      window.clearTimeout(fallback);
      window.clearTimeout(remeasure);
      group.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Line) {
          o.geometry.dispose();
          (o.material as THREE.Material).dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) mount.removeChild(renderer.domElement);
    };

    if (reduced) {
      render();
      const onScroll = () => render();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => { window.removeEventListener("scroll", onScroll); cleanup(); };
    }
    const loop = () => { raf = requestAnimationFrame(loop); if (!document.hidden) render(); };
    loop();
    return () => { cancelAnimationFrame(raf); cleanup(); };
  }, []);

  if (failed) return <div className="hero-object-fallback" aria-hidden="true"><i /></div>;
  return <div ref={mountRef} className="hero-canvas" aria-hidden="true" />;
}
