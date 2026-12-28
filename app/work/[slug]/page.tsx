import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Motion from "@/components/Motion";
import ProjectCover from "@/components/ProjectCover";
import { projects } from "@/data/content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Work — Ridoy Mojumder" };
  return {
    title: `${project.title} — Ridoy Mojumder`,
    description: project.note,
  };
}

export default async function CasePage(
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) notFound();
  const project = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <Motion />
      <Nav />
      <main>
        <section className="case-hero">
          <div className="wrap">
            <p className="eyebrow">{project.index} · {project.kind}</p>
            <h1 className="page-title">{project.title}<em>.</em></h1>
            <div className="case-meta">
              <div><span>Role</span><strong>{project.role}</strong></div>
              <div><span>Year</span><strong>{project.year}</strong></div>
              <div><span>Stack</span><strong>{project.stackList.join(" · ")}</strong></div>
              <div>
                <span>Live</span>
                {project.liveUrl ? (
                  <a className="case-live" href={project.liveUrl} target="_blank" rel="noreferrer">
                    {project.liveLabel ?? "Open live site"} <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <strong>Concept — no live site</strong>
                )}
              </div>
            </div>
            <div className="case-cover">
              <ProjectCover project={project} sizes="(max-width: 1440px) 100vw, 1360px" />
            </div>
          </div>
        </section>

        <section className="case-body">
          <div className="wrap case-body-grid">
            <div>
              <p className="eyebrow">Overview</p>
              <p className="case-overview">{project.overview}</p>
            </div>
            <div>
              <p className="eyebrow">What was built</p>
              <ul className="built-list">
                {project.built.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <div className="tags case-tags">
                {project.stackList.map((t) => <span key={t}>{t}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className="case-next">
          <div className="wrap">
            <p className="eyebrow">Next project</p>
            <Link href={`/work/${next.slug}`} className="next-link">
              {next.title} <span aria-hidden="true">→</span>
            </Link>
            <div className="footer-bar">
              <span>© 2026 Ridoy Mojumder</span>
              <Link href="/work">All work</Link>
              <Link href="/contact">Start a project</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
