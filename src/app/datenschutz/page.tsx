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
      <h2>Verantwortliche Stelle</h2>
      <p>
        {copy.company}<br />
        Inhaber: {copy.person}<br />
        <span className="postal-address">{imprint.address}</span><br />
        Deutschland
        {contactEmail && <><br /><a href={`mailto:${contactEmail}`}>{contactEmail}</a></>}
      </p>
      <h2>Bereitstellung der Website</h2>
      <p>Diese statische Website wird bei der netcup GmbH, Emmy-Noether-Straße 10, 76131 Karlsruhe, Deutschland, gehostet.</p>
      <p>
        Beim Aufruf der Website erfasst der Hoster in Server-Logfiles die IP-Adresse, Datum und Uhrzeit des Zugriffs,
        die aufgerufene Seite, die Referrer-URL sowie Angaben zum Browser und Betriebssystem. Die Verarbeitung erfolgt
        auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse besteht im sicheren und stabilen Betrieb
        der Website.
      </p>
      <p>Die Logfiles werden gelöscht, sobald sie für die genannten Zwecke nicht mehr erforderlich sind.</p>
      <h2>Kontaktaufnahme und Projektanfragen</h2>
      <p>
        Das Formular erstellt im Browser aus Name, E-Mail-Adresse und Anliegen einen E-Mail-Entwurf in Ihrem
        E-Mail-Programm oder eine Textdatei. Dabei werden Ihre Eingaben nicht an einen Server der Website übertragen.
        Erst wenn Sie die E-Mail versenden, werden die Daten über die verwendeten E-Mail-Dienste übertragen.
      </p>
      <p>
        Wenn Sie per E-Mail oder über das Formular Kontakt aufnehmen, verarbeite ich die mitgeteilten Daten
        (z. B. Name, E-Mail-Adresse und Inhalt der Nachricht), um Ihre Anfrage zu bearbeiten und Anschlussfragen
        zu beantworten. Zielt Ihre Anfrage auf einen Vertrag oder auf vorvertragliche Maßnahmen, erfolgt die
        Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO. In allen anderen Fällen stützt sich die Verarbeitung
        auf Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse besteht darin, Ihre Anfrage zu beantworten.
      </p>
      <p>
        Die Daten werden gelöscht, sobald die Anfrage abschließend bearbeitet ist und keine gesetzlichen
        Aufbewahrungspflichten (z. B. nach HGB oder AO) entgegenstehen.
      </p>
      <h2>Schriften und Analyse</h2>
      <p>
        Die über Fontsource eingebundenen Schriften werden von dieser Website selbst ausgeliefert.
        Die Website setzt keine Cookies und verwendet keine Analyse- oder Tracking-Werkzeuge.
      </p>
      <h2>Betroffenenrechte</h2>
      <p>
        Sie haben unter den gesetzlichen Voraussetzungen das Recht auf Auskunft (Art. 15 DSGVO),
        Berichtigung (Art. 16 DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO)
        und Datenübertragbarkeit (Art. 20 DSGVO).
      </p>
      <p>
        <strong>Widerspruchsrecht nach Art. 21 DSGVO</strong><br />
        Sie können aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit Widerspruch gegen die
        Verarbeitung Ihrer personenbezogenen Daten einlegen, soweit sie auf Art. 6 Abs. 1 lit. f DSGVO beruht.
      </p>
      <p>Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3 DSGVO).</p>
      {contactEmail && <p>Für Anfragen zu diesen Rechten nutzen Sie bitte die oben genannte E-Mail-Adresse.</p>}
      <p>
        Sie haben außerdem das Recht, sich bei einer Datenschutzaufsichtsbehörde zu beschweren (Art. 77 DSGVO).
        Für Baden-Württemberg ist die folgende Aufsichtsbehörde zuständig.
      </p>
      <p>
        Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg<br />
        Heilbronner Straße 35<br />
        70191 Stuttgart
      </p>
    </main>
  );
}
