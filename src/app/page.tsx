import type { Metadata } from "next";
import { ChevronDown, Mail, MapPin, Plus } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { ProjectGallery } from "@/components/project-gallery";
import { Illustration, TechnicalIcon } from "@/components/visuals";
import { content } from "@/content";
import { siteConfig } from "@/site-config";

const { copy, services, projects, projectStatuses } = content;
const previews = projects.map(({ slug, title, status, discipline, summary, image, icon }) => ({
  slug, title, status, discipline, summary, image, icon,
}));

export const metadata: Metadata = siteConfig.origin ? {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: copy.ogLocale,
    title: `${copy.company} – Engineering, Software & Automation`,
    description: copy.description,
    url: "/",
    images: [{ url: "/images/engineering-studie.webp", width: 1200, height: 1150, alt: "Illustration einer industriellen Spindel in Explosionsdarstellung" }],
  },
} : {};

export default function Home() {
  return (
    <main id="inhalt" tabIndex={-1}>
      <section className="hero frame" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">{copy.person} <span className="eyebrow-divider" /> {copy.company}</p>
          <h1 id="hero-title">{copy.heroTitle.map((line, index) => <span className={index === 2 ? "accent-text" : ""} key={line}>{line}</span>)}</h1>
          <p className="intro">{copy.heroDescription}</p>
          <div className="hero-actions">
            <a className="button button-accent" href="#kontakt">Projekt besprechen</a>
            <a className="button button-outline" href="#projekte">Projekte entdecken</a>
          </div>
        </div>
        <figure className="hero-visual">
          <Illustration src="/images/engineering-studie.webp" smallSrc="/images/engineering-studie-small.webp" alt="Industrielle Spindel in einer CAD-inspirierten Explosionsdarstellung" width={1200} height={1150} sizes="(max-width: 760px) 100vw, 48vw" priority />
          <div className="hero-corners" aria-hidden="true"><i /><i /><i /><i /></div>
          <figcaption className="visual-caption">Engineering-Studie · Illustration</figcaption>
        </figure>
        <div className="hero-info">
          <span><MapPin size={16} aria-hidden="true" />{copy.region}</span>
          <a href="#leistungen">Leistungen im Überblick<ChevronDown size={17} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="services-section section-pad" id="leistungen" tabIndex={-1} aria-labelledby="services-title">
        <div className="frame">
          <div className="section-heading heading-split">
            <div><p className="eyebrow">Leistungen</p><h2 id="services-title">Von der Software<br />bis zur Maschine.</h2></div>
            <p>Ich unterstütze Industrie, Maschinenbau, Mittelstand und Start-ups bei Aufgaben, die mehrere technische Disziplinen verbinden.</p>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <article className="service" key={service.id}>
                <div className="service-symbol"><TechnicalIcon name={service.icon} /></div>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
              </article>
            ))}
          </div>
          <a className="text-link" href="#technologien">Technologien und Kompetenzen im Überblick</a>
        </div>
      </section>

      <section className="projects-section section-pad" id="projekte" tabIndex={-1} aria-labelledby="projects-title">
        <div className="frame">
          <div className="section-heading heading-split">
            <div><p className="eyebrow">Portfolio</p><h2 id="projects-title">Ausgewählte Projekte</h2></div>
            <p>Einblicke in konkrete Aufgaben, meinen Beitrag und den Entwicklungsstand. Industrielle Projektdetails sind teilweise anonymisiert.</p>
          </div>
          <ProjectGallery projects={previews} statuses={projectStatuses} />
        </div>
      </section>

      <section className="about-section section-pad" id="ueber-mich" tabIndex={-1} aria-labelledby="about-title">
        <div className="frame about-grid">
          <figure className="portrait">
            {siteConfig.portrait ? <img {...siteConfig.portrait} alt={copy.person} loading="lazy" decoding="async" /> : (
              <><div className="portrait-initials" aria-hidden="true">CR</div><figcaption className="visual-caption">Porträtfoto folgt</figcaption></>
            )}
          </figure>
          <div className="about-copy">
            <p className="eyebrow">Über mich</p>
            <h2 id="about-title">{copy.person}</h2>
            {copy.profile.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <details className="experience">
              <summary>Studium & Berufspraxis <Plus size={19} aria-hidden="true" /></summary>
              <dl>{copy.background.map(([field, detail]) => <div key={field}><dt>{field}</dt><dd>{detail}</dd></div>)}</dl>
            </details>
          </div>
        </div>
      </section>

      <section className="tech-section section-pad" id="technologien" tabIndex={-1} aria-labelledby="tech-title">
        <div className="frame tech-grid">
          <div className="section-heading">
            <p className="eyebrow">Werkzeuge & Methoden</p>
            <h2 id="tech-title">Technologien und Kompetenzen</h2>
            <p>Sprachen, Systeme und Engineering-Werkzeuge für die Aufgaben, die ich in Projekten übernehme.</p>
          </div>
          <div className="tech-list">
            {services.map((service, index) => (
              <details key={service.id} open={index === 0}>
                <summary><TechnicalIcon name={service.icon} size={21} /><span>{service.title}</span><Plus size={19} aria-hidden="true" /></summary>
                <ul className="tags">{service.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="process-section section-pad" id="zusammenarbeit" tabIndex={-1} aria-labelledby="process-title">
        <div className="frame">
          <div className="section-heading heading-split">
            <div><p className="eyebrow">Zusammenarbeit</p><h2 id="process-title">Vom Problem<br />zur Lösung.</h2></div>
            <p>Wir beginnen mit Ihrem Prozess und dem gewünschten Ergebnis. Umfang und Vorgehen wachsen aus der Aufgabe.</p>
          </div>
          <ol className="process-grid">
            {copy.process.map(([title, detail], index) => (
              <li key={title}><span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{detail}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="contact-section section-pad" id="kontakt" tabIndex={-1} aria-labelledby="contact-title">
        <div className="frame contact-grid">
          <div className="section-heading">
            <p className="eyebrow">Kontakt</p>
            <h2 id="contact-title">Was möchten<br />Sie lösen?</h2>
            <p>{copy.contact.intro}</p>
            <ul className="contact-links">
              <li><MapPin size={18} aria-hidden="true" />{copy.region}</li>
              <li><Mail size={18} aria-hidden="true" />{siteConfig.contactEmail ? <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a> : <span>{copy.contact.pending}</span>}</li>
            </ul>
          </div>
          <ContactForm email={siteConfig.contactEmail} contact={copy.contact} />
        </div>
      </section>
    </main>
  );
}
