"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import ProjectCover from "./ProjectCover";
import { projects } from "@/data/content";

/**
 * Selected Work — pinned horizontal gallery. The section is tall, the
 * inner stage sticks, and vertical scroll travels the track sideways
 * with a progress hairline. Phone falls back to a vertical stack
 * (no trapped scroll); reduced-motion gets the stack too.
 */
export default function HorizontalWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = window.matchMedia("(max-width: 820px)").matches;
    if (reduced || phone) return;

    let raf = 0;
    let current = 0;
    const update = () => {
      raf = requestAnimationFrame(update);
      const rect = section.getBoundingClientRect();
      const travel = section.offsetHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(travel, 1)));
      current += (progress - current) * 0.09;
      if (Math.abs(progress - current) < 0.0004) current = progress;
      const maxX = Math.max(track.scrollWidth - window.innerWidth, 0);
      track.style.transform = `translate3d(${-current * maxX}px, 0, 0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${current})`;
      if (countRef.current) {
        const n = Math.min(projects.length, 1 + Math.floor(current * projects.length));
        countRef.current.textContent = `0${n} / 0${projects.length}`;
      }
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="hwork" id="work" ref={sectionRef}>
      <div className="hwork-sticky">
        <div className="wrap hwork-head">
          <div className="head-block">
            <p className="eyebrow">Selected work · 2024 — 2026</p>
            <h2>Work that<br />travels</h2>
          </div>
          <div className="hwork-meta">
            <span className="mono-label">Keep scrolling — it moves sideways</span>
            <span className="hwork-count" ref={countRef}>01 / 0{projects.length}</span>
          </div>
        </div>

        <div className="hwork-viewport">
          <div className="hwork-track" ref={trackRef}>
            {projects.map((p) => (
              <Link key={p.id} href={`/work/${p.slug}`} className="hcard">
                <span className="hcard-cover">
                  <ProjectCover project={p} sizes="(max-width: 820px) 100vw, 62vw" />
                  <span className="hcard-index">{p.index}</span>
                </span>
                <span className="hcard-meta">
                  <span className="hcard-title">{p.title}</span>
                  <span className="hcard-kind">{p.kind}</span>
                  <span className="hcard-stack">{p.stack} · {p.year}</span>
                </span>
                <span className="hcard-note">{p.note}</span>
                <span className="hcard-open">Open case <i aria-hidden="true">→</i></span>
              </Link>
            ))}
            <Link href="/work" className="hcard hcard-end">
              <span className="hcard-end-title">All<br />work</span>
              <span className="hcard-open">View index <i aria-hidden="true">→</i></span>
            </Link>
          </div>
        </div>

        <div className="wrap hwork-progress" aria-hidden="true">
          <span className="hwork-bar" ref={barRef} />
        </div>
      </div>
    </section>
  );
}
