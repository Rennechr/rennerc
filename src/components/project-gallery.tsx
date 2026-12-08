"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { ProjectPreview, ProjectStatus } from "@/content/types";
import { projectPath } from "@/site-config";
import { ProjectVisual } from "./visuals";

type Props = { projects: readonly ProjectPreview[]; statuses: Record<ProjectStatus, string> };

export function ProjectGallery({ projects, statuses }: Props) {
  const [filter, setFilter] = useState<ProjectStatus | "all">("all");
  const shown = projects.filter((project) => filter === "all" || project.status === filter);
  const filters = Object.entries(statuses) as [ProjectStatus, string][];

  return (
    <>
      <fieldset className="project-filters">
        <legend className="sr-only">Projekte filtern</legend>
        <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>Alle Projekte</button>
        {filters.map(([id, label]) => (
          <button type="button" key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
        ))}
      </fieldset>
      <p className="sr-only" aria-live="polite">{shown.length} {shown.length === 1 ? "Projekt" : "Projekte"}</p>
      <div className="project-grid">
        {shown.map((project) => {
          const featured = project === projects[0];
          const illustrated = featured || Boolean(project.image);
          return (
            <article key={project.slug} className={`project-card ${featured ? "project-featured" : ""} ${!illustrated ? "project-compact" : ""}`}>
              {illustrated && <ProjectVisual project={project} sizes={featured ? "(max-width: 720px) 100vw, 56vw" : "(max-width: 720px) 100vw, 46vw"} />}
              <a className="project-card-link" href={projectPath(project.slug)}>
                <div className="project-card-meta"><span>{statuses[project.status]}</span><span>{project.discipline}</span></div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <span className="project-read">Projekt ansehen <Plus size={17} aria-hidden="true" /></span>
              </a>
            </article>
          );
        })}
      </div>
    </>
  );
}
