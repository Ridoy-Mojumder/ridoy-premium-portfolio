"use client";

import { useRef } from "react";

/**
 * About — giant outline name behind, tilting R-monogram panel,
 * short intro, meta rows. Quiet on purpose: one idea, no clutter.
 */
export default function About() {
  const panelRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = panelRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 12}deg)`;
  };
  const onLeave = () => {
    if (panelRef.current) panelRef.current.style.transform = "";
  };

  return (
    <section className="about" id="about">
      <div className="about-giant" aria-hidden="true">RIDOY</div>
      <div className="wrap about-grid">
        <figure className="portrait" data-reveal>
          <div
            className="portrait-art"
            ref={panelRef}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            aria-hidden="true"
          >
            <span className="portrait-r">R<i>.</i></span>
            <span className="portrait-tag mono-label">Frontend · Framer · Motion</span>
          </div>
          <figcaption><span>Ridoy Mojumder</span><span>Dhaka, BD</span></figcaption>
        </figure>

        <div className="about-copy">
          <div className="head-block" data-reveal>
            <p className="eyebrow">About</p>
            <h2>Learner to<br />earning professional</h2>
          </div>
          <p data-reveal>
            Final-year CSE student at BUBT, working developer from Dhaka. Two years
            shipping client sites at <strong>CodeShaper</strong> and{" "}
            <strong>Basecom</strong> — React and Next.js interfaces on one side,
            pixel-faithful Framer builds on the other.
          </p>
          <p data-reveal>
            My rule: <strong>minimal on the surface, masterful underneath.</strong>{" "}
            Few colours, honest type, one 3D moment that earns its place — and code
            clean enough that the next developer thanks me.
          </p>
          <div className="about-meta" data-reveal>
            <div className="meta-row"><span>Based</span><strong>Dhaka, Bangladesh — remote worldwide</strong></div>
            <div className="meta-row"><span>Stack</span><strong>React · Next.js · TypeScript · Framer · Three.js</strong></div>
            <div className="meta-row"><span>Now</span><strong>Templates, client builds, one free fix at a time</strong></div>
          </div>
        </div>
      </div>
    </section>
  );
}
