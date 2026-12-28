import Image from "next/image";
import type { Project } from "@/data/content";

export default function ProjectCover({ project, sizes }: { project: Project; sizes?: string }) {
  if (project.image) {
    return (
      <Image
        key={project.id}
        src={project.image}
        alt={`${project.title} — ${project.kind}`}
        width={1600}
        height={1000}
        sizes={sizes ?? "(max-width: 1024px) 100vw, 640px"}
      />
    );
  }
  return (
    <div className="preview-type" key={project.id} aria-label={`${project.title} — ${project.kind}`}>
      <span className="mono">{project.monogram}</span>
      <span className="pt">{project.title}</span>
    </div>
  );
}
