"use client";

import { useEffect, useState } from "react";

const WORDS = ["Frontend", "Framer", "Motion"];
const WIDTHS = ["4.02em", "3.05em", "2.95em"];

/** Rotating headline word — masked roll, rest of the line stays locked. */
function RotatingWord() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % WORDS.length), 2400);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="rotator" style={{ width: WIDTHS[index] }} aria-label={WORDS.join(", ")}>
      <span
        className="rotator-track"
        style={{ transform: `translateY(-${index * 1.16}em)` }}
        aria-hidden="true"
      >
        {WORDS.map((w) => (
          <span key={w} className="rotator-word">{w}</span>
        ))}
      </span>
    </span>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-content">
        <div className="hero-head">
          <p className="hero-badge"><i aria-hidden="true" /> Available for freelance &amp; contract work</p>
          <h1>
            <span className="line"><span>Ridoy</span></span>
            <span className="line"><span className="second">Mojumder<em>.</em></span></span>
          </h1>
        </div>
        <div className="hero-bottom">
          <div className="hero-copy">
            <p className="hero-line">
              I build <RotatingWord /> that people remember.
            </p>
            <p className="hero-sub">
              <strong>Frontend &amp; Framer Developer</strong> from Dhaka — fast React and
              Next.js interfaces, and Framer sites with the 3D detail that makes
              people stop scrolling.
            </p>
          </div>
          <div className="hero-ctas">
            <a href="#work" className="btn btn-solid">See the work ↓</a>
            <a href="/free-fix" className="btn btn-ghost">Free fix first</a>
          </div>
        </div>
        <div className="hero-meta">
          <span>EST. 2024 — Dhaka, Bangladesh</span>
          <span>React · Next.js · TypeScript · Framer</span>
          <span className="scroll-hint">Scroll<i aria-hidden="true" /></span>
        </div>
      </div>
    </section>
  );
}
