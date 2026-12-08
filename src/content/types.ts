export type IconName = "code" | "box" | "robot" | "scan" | "chip" | "web" | "network" | "plane" | "tools";

export type Service = {
  id: string;
  icon: IconName;
  title: string;
  summary: string;
  skills: readonly string[];
};

export type ProjectStatus = "implemented" | "experience" | "research" | "inProgress";

export type ProjectImage = {
  src: string;
  smallSrc?: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type ProjectPreview = {
  slug: string;
  title: string;
  status: ProjectStatus;
  discipline: string;
  summary: string;
  icon: IconName;
  image?: ProjectImage;
};

export type Project = ProjectPreview & {
  challenge: string;
  approach: string;
  contribution: string;
  outcome: string;
  technologies: readonly string[];
  link?: { href: string; label: string };
};
