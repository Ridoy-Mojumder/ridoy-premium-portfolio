"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import * as THREE from "three";
import { projects, type Project } from "@/data/content";

/**
 * Design-in-Motion conveyor — project cards as curved segments of one
 * shared cylinder (equal angular gaps, top/bottom edges on one curve),
 * scroll-driven rotation, hover zoom, click opens the case page.
 * Giant PROJECTS IN MOTION type closes in behind the ribbon.
 */

function drawCardTexture(project: Project): THREE.CanvasTexture {
  const W = 1024, H = 640;
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const paint = (img?: HTMLImageElement) => {
    ctx.fillStyle = "#111214";
    ctx.fillRect(0, 0, W, H);
    if (img) {
      const scale = Math.max(W / img.width, (H * 0.66) / img.height);
      const dw = img.width * scale, dh = img.height * scale;
      ctx.save();
      ctx.beginPath(); ctx.rect(0, 0, W, H * 0.66); ctx.clip();
      ctx.drawImage(img, (W - dw) / 2, (H * 0.66 - dh) / 2, dw, dh);
      ctx.restore();
    } else {
      ctx.fillStyle = "#e6e4e2";
      ctx.fillRect(0, 0, W, H * 0.66);
      ctx.fillStyle = "#272727";
      ctx.font = "italic 500 190px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText(project.monogram ?? "R.", W / 2, H * 0.44);
      ctx.textAlign = "left";
    }
    // ember index chip
    ctx.fillStyle = "#d9432b";
    ctx.fillRect(40, 36, 14, 14);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 30px 'Courier New', monospace";
    ctx.fillText(project.index, 68, 62);
    // title block
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 64px Archivo, Arial, sans-serif";
    ctx.fillText(project.title, 40, H * 0.66 + 84);
    ctx.fillStyle = "#9c9c9c";
    ctx.font = "400 30px Archivo, Arial, sans-serif";
    ctx.fillText(project.kind, 40, H * 0.66 + 132);
    ctx.fillStyle = "#767676";
    ctx.font = "600 24px 'Courier New', monospace";
    ctx.fillText(project.stack.toUpperCase(), 40, H - 38);
    // hairline frame
    ctx.strokeStyle = "#434343";
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, W - 2, H - 2);
    texture.needsUpdate = true;
  };

  paint();
  if (project.image) {
    const img = new Image();
    img.onload = () => paint(img);
    img.src = project.image;
  }
  return texture;
}

export default function Conveyor() {
  const sectionRef = useRef<HTMLElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const mount = mountRef.current;
    if (!section || !mount) return;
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
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.35, 9.2);
    camera.lookAt(0, 0, 0);

    const group = new THREE.Group();
    group.position.z = -4.55;
    group.rotation.x = 0.06;
    scene.add(group);

    // One shared cylinder: every card is a segment of radius R,
    // equal angular width + equal angular gap, edges on one curve.
    const R = 5.4;
    const CARD_H = 2.72;
    const CARD_ANGLE = 0.62;
    const GAP_ANGLE = 0.17;
    const STEP = CARD_ANGLE + GAP_ANGLE;
    const mid = (projects.length - 1) / 2;

    type Card = { mesh: THREE.Mesh; centre: number; hover: number; slug: string };
    const cards: Card[] = projects.map((p, i) => {
      const centre = (i - mid) * STEP;
      const geo = new THREE.CylinderGeometry(
        R, R, CARD_H, 32, 1, true, centre - CARD_ANGLE / 2, CARD_ANGLE
      );
      const mat = new THREE.MeshBasicMaterial({
        map: drawCardTexture(p), side: THREE.FrontSide, toneMapped: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData.slug = p.slug;
      group.add(mesh);
      return { mesh, centre, hover: 0, slug: p.slug };
    });

    // Top/bottom lining hairlines on the same curve
    const lining = (yPos: number, color: number, opacity: number) => {
      const pts: THREE.Vector3[] = [];
      const span = mid * STEP + CARD_ANGLE / 2 + 0.28;
      for (let i = 0; i <= 96; i++) {
        const a = -span + (i / 96) * span * 2;
        pts.push(new THREE.Vector3(Math.sin(a) * R, yPos, Math.cos(a) * R));
      }
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color, transparent: true, opacity })
      );
      group.add(line);
      return line;
    };
    const lineTop = lining(CARD_H / 2 + 0.14, 0x9c9c9c, 0.4);
    const lineBottom = lining(-CARD_H / 2 - 0.14, 0xd9432b, 0.55);

    const resize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      group.scale.setScalar(phone ? 0.66 : w < 1024 ? 0.85 : 1);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.02 });
    io.observe(section);

    // Hover raycast + click to case
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-10, -10);
    let hovered: Card | null = null;
    const onMove = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    const onLeave = () => { pointer.set(-10, -10); };
    const onClick = () => { if (hovered) router.push(`/work/${hovered.slug}`); };
    mount.addEventListener("pointermove", onMove);
    mount.addEventListener("pointerleave", onLeave);
    mount.addEventListener("click", onClick);

    let raf = 0;
    let rotation = 1.62;
    const render = () => {
      const rect = section.getBoundingClientRect();
      const travel = section.offsetHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(travel, 1)));
      const target = 1.62 - progress * 3.24;
      rotation += (target - rotation) * (reduced ? 1 : 0.075);
      group.rotation.y = rotation;

      // Background type closes in as the ribbon travels
      if (bgRef.current) {
        const spread = 1 - progress;
        bgRef.current.style.setProperty("--bg-shift", `${spread * 7}vw`);
        bgRef.current.style.setProperty("--bg-scale", String(1.07 - progress * 0.07));
      }

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(cards.map((c) => c.mesh));
      hovered = hits.length
        ? cards.find((c) => c.mesh === hits[0].object) ?? null
        : null;
      mount.style.cursor = hovered ? "pointer" : "default";
      for (const card of cards) {
        card.hover += ((card === hovered ? 1 : 0) - card.hover) * 0.12;
        const out = card.hover * 0.34;
        card.mesh.position.set(
          Math.sin(card.centre) * out, card.hover * 0.05, Math.cos(card.centre) * out
        );
        const s = 1 + card.hover * 0.045;
        card.mesh.scale.set(s, s, 1);
      }
      renderer.render(scene, camera);
    };

    if (reduced) {
      render();
      const onScroll = () => render();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", onScroll);
        cleanup();
      };
    }
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (visible && !document.hidden) render();
    };
    loop();

    function cleanup() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mount?.removeEventListener("pointermove", onMove);
      mount?.removeEventListener("pointerleave", onLeave);
      mount?.removeEventListener("click", onClick);
      cards.forEach((c) => {
        c.mesh.geometry.dispose();
        const m = c.mesh.material as THREE.MeshBasicMaterial;
        m.map?.dispose();
        m.dispose();
      });
      [lineTop, lineBottom].forEach((l) => {
        l.geometry.dispose();
        (l.material as THREE.Material).dispose();
      });
      renderer.dispose();
      if (mount && renderer.domElement.parentElement === mount) mount.removeChild(renderer.domElement);
    }
    return cleanup;
  }, [router]);

  return (
    <section className="conveyor" ref={sectionRef} aria-label="Projects in motion">
      <div className="conveyor-sticky">
        <div className="conveyor-bg" ref={bgRef} aria-hidden="true">
          <span className="bg-line bg-line-a">Projects</span>
          <span className="bg-line bg-line-b">in motion<i>.</i></span>
        </div>
        <div className="wrap conveyor-head">
          <p className="eyebrow">Design in motion</p>
          <span className="mono-label">Hover a card — click to open the case</span>
        </div>
        {failed ? (
          <div className="wrap conveyor-fallback">
            {projects.map((p) => (
              <a key={p.id} href={`/work/${p.slug}`}>{p.index} — {p.title} →</a>
            ))}
          </div>
        ) : (
          <div ref={mountRef} className="conveyor-canvas" role="img"
            aria-label="Curved ribbon of project cards: Kairo, Vino, Velora Smile, Bon Bon Shop, Agentic Bazaar" />
        )}
        <div className="wrap conveyor-foot">
          <span className="mono-label">One cylinder · equal gaps · scroll to travel</span>
          <a href="/work" className="conveyor-all">All work →</a>
        </div>
      </div>
    </section>
  );
}
