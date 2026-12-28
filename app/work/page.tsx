import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Motion from "@/components/Motion";
import ProjectCover from "@/components/ProjectCover";
import { projects } from "@/data/content";

export const metadata: Metadata = {
  title: "Work — Ridoy Mojumder",
  description: "Selected work by Ridoy Mojumder: Framer templates, a Next.js client storefront and a labelled concept build.",
};

export default function WorkIndex() {
  return (
    <>
      <Motion />
      <Nav />
      <main className="page-dark">
        <div className="wrap">
          <p className="eyebrow">Selected work · 2024 — 2026</p>
          <h1 className="page-title">Work in <span className="serif">motion</span></h1>
          <p className="page-lede">
            Templates people buy, storefronts people use, and one concept build —
            labelled honestly. Open a case page for the role, the stack and what
            was actually built.
          </p>
          <div className="work-index">
            {projects.map((p) => (
              <Link key={p.id} href={`/work/${p.slug}`} className="index-card">
                <span className="index-cover">
                  <ProjectCover project={p} sizes="(max-width: 1024px) 100vw, 640px" />
                </span>
                <span className="index-meta">
                  <span className="idx">{p.index}</span>
                  <span>
                    <span className="index-title">{p.title}</span>
                    <span className="kind">{p.kind}</span>
                    <span className="stack">{p.stack}</span>
                  </span>
                  <span className="arrow" aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
