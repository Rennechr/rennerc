import {
  AppWindow, Box, Braces, CircuitBoard, Network, Plane, ScanLine, Wrench,
  Workflow,
} from "lucide-react";
import type { IconName, ProjectImage, ProjectPreview } from "@/content/types";

const icons = {
  code: Braces, box: Box, robot: Workflow, scan: ScanLine, chip: CircuitBoard,
  web: AppWindow, network: Network, plane: Plane, tools: Wrench,
};

export function TechnicalIcon({ name, size = 25 }: { name: IconName; size?: number }) {
  const Icon = icons[name];
  return <Icon size={size} strokeWidth={1.45} aria-hidden="true" />;
}

export function Illustration({
  src, smallSrc, alt, width, height, sizes, priority = false,
}: ProjectImage & { sizes: string; priority?: boolean }) {
  return (
    <img
      src={src}
      srcSet={smallSrc ? `${smallSrc} 600w, ${src} ${width}w` : undefined}
      sizes={smallSrc ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
    />
  );
}

export function ProjectVisual({ project, sizes }: { project: Pick<ProjectPreview, "image" | "icon">; sizes: string }) {
  const caption = project.image ? project.image.caption : "Projektbild folgt";
  return (
    <figure className={`project-visual ${project.image ? "" : "project-diagram"}`}>
      {project.image ? <Illustration {...project.image} sizes={sizes} /> : (
        <div className="diagram-center"><TechnicalIcon name={project.icon} size={68} /></div>
      )}
      {caption && <figcaption className="visual-caption">{caption}</figcaption>}
    </figure>
  );
}
