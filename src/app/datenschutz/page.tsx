import type { Metadata } from "next";
import { content } from "@/content";
import { siteConfig } from "@/site-config";

export const metadata: Metadata = { title: "Datenschutz", robots: { index: false, follow: true } };

export default function Privacy() {
  const { copy } = content;
  const { contactEmail, imprint } = siteConfig;

  return (
    <main className="frame legal-page" id="inhalt" tabIndex={-1}>
      <p className="eyebrow">{copy.company}</p>
      <h1>Datenschutz</h1>
      <p className="legal-note">Vorläufige Fassung mit noch offenen Angaben.</p>
      <h2>Verantwortliche Stelle</h2>
      <p>{copy.company}<br />Inhaber: {copy.person}<br /><span className="postal-address">{imprint.address || "[Platzhalter: Geschäftsanschrift]"}</span><br />
        {contactEmail ? <a href={`mailto:${contactEmail}`}>{contactEmail}</a> : "[Platzhalter: geschäftliche E-Mail-Adresse]"}</p>
      <h2>Bereitstellung der Website</h2>
      <p>Die Website wird bei der netcup GmbH, Emmy-Noether-Straße 10, 76131 Karlsruhe, Deutschland, gehostet.</p>
      <p>Beim Aufruf der Website verarbeitet der Hoster technisch erforderliche Zugriffsdaten in Server-Logfiles. Dazu gehören beispielsweise die IP-Adresse, Datum und Uhrzeit des Zugriffs, die aufgerufene Seite und der Browser (User-Agent). Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse besteht im sicheren und stabilen Betrieb der Website.</p>
      <p className="legal-note">[Speicherdauer der Logfiles: noch zu ergänzen]</p>
      <h2>Projektanfragen</h2>
      <p>Das Formular erstellt im Browser aus Name, E-Mail-Adresse und Anliegen einen E-Mail-Entwurf oder eine Textdatei. Beim Versand per E-Mail werden die Daten über die verwendeten E-Mail-Dienste übertragen.</p>
      <p>[Platzhalter: Verarbeitung und Löschung eingehender Anfragen]</p>
      <h2>Schriften und Analyse</h2>
      <p>Die Website liefert ihre Schriften zusammen mit den übrigen Dateien aus. Der Website-Code setzt keine Tracking- oder Analysewerkzeuge ein.</p>
      <h2>Betroffenenrechte</h2>
      <p>[Platzhalter: vollständige Angaben zu Betroffenenrechten und Beschwerdemöglichkeit]</p>
    </main>
  );
}
