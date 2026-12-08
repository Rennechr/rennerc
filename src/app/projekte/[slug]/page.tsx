import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectVisual } from "@/components/visuals";
import { content } from "@/content";
import { projectPath, siteConfig } from "@/site-config";

const { projects, projectStatuses, copy } = content;
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    ...(siteConfig.origin && {
      alternates: { canonical: projectPath(slug) },
      openGraph: {
        type: "article",
        locale: copy.ogLocale,
        title: project.title,
        description: project.summary,
        url: projectPath(slug),
        images: project.image ? [project.image.src] : undefined,
      },
    }),
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  const sections = [
    ["Herausforderung", project.challenge],
    ["Lösungsansatz", project.approach],
    ["Mein Beitrag", project.contribution],
    ["Ergebnis und Entwicklungsstand", project.outcome],
  ];

  return (
    <main id="inhalt" tabIndex={-1}>
      <article className="frame detail-page">
        <nav className="breadcrumb" aria-label="Brotkrumennavigation"><a href="/">Startseite</a><span aria-hidden="true">/</span><a href="/#projekte">Projekte</a></nav>
        <div className="detail-hero">
          <div>
            <p className="eyebrow">{projectStatuses[project.status]}</p>
            <h1>{project.title}</h1>
            <p className="intro">{project.summary}</p>
            <p className="detail-discipline">{project.discipline}</p>
          </div>
          <ProjectVisual project={project} sizes="(max-width: 760px) 100vw, 46vw" />
        </div>
        <div className="detail-content">
          <div className="detail-story">
            {sections.map(([title, description]) => <section key={title}><h2>{title}</h2><p>{description}</p></section>)}
            {project.link && <p><a className="text-link" href={project.link.href}>{project.link.label} besuchen</a></p>}
          </div>
          <aside className="detail-tech" aria-labelledby="detail-tech-title">
            <h2 id="detail-tech-title">Eingesetzte Technologien</h2>
            <ul className="tags">{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
          </aside>
        </div>
        <div className="detail-actions"><a className="button button-outline" href="/#projekte">Weitere Projekte</a><a className="button button-accent" href="/#kontakt">Projekt besprechen</a></div>
      </article>
    </main>
  );
}
