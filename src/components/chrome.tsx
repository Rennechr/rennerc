import { Mail } from "lucide-react";
import { content } from "@/content";
import { HeaderMenu } from "./header-menu";

const { copy } = content;

export function Brand() {
  return (
    <a className="brand" href="/" aria-label={`${copy.company} – Startseite`}>
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
      <span>{copy.brand}<small> e.K.</small></span>
    </a>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#inhalt">Zum Inhalt springen</a>
      <div className="frame header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Hauptnavigation">
          {copy.nav.map(({ href, label }) => <a href={`/${href}`} key={href}>{label}</a>)}
        </nav>
        <a className="button header-contact" href="/#kontakt"><Mail size={17} aria-hidden="true" />Kontakt</a>
        <HeaderMenu items={copy.nav} />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="frame footer-inner">
        <div><Brand /><p>{copy.person} · {copy.region}</p></div>
        <nav aria-label="Rechtliches und Kontakt">
          <a href="/#kontakt">Kontakt</a>
          <a href="/impressum/">Impressum</a>
          <a href="/datenschutz/">Datenschutz</a>
        </nav>
      </div>
    </footer>
  );
}
