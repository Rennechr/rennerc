import type { Metadata } from "next";
import { content } from "@/content";
import { siteConfig } from "@/site-config";

export const metadata: Metadata = { title: "Impressum", robots: { index: false, follow: true } };

export default function Imprint() {
  const { copy } = content;
  const { imprint, contactEmail } = siteConfig;

  return (
    <main className="frame legal-page" id="inhalt" tabIndex={-1}>
      <p className="eyebrow">{copy.company}</p>
      <h1>Impressum</h1>
      <h2>Anbieter</h2>
      <p>
        {copy.company}<br />
        Inhaber: {copy.person}<br />
        <span className="postal-address">{imprint.address}</span><br />
        Deutschland
      </p>
      {contactEmail && (
        <>
          <h2>Kontakt</h2>
          <p><a href={`mailto:${contactEmail}`}>{contactEmail}</a></p>
        </>
      )}
      {imprint.taxId && (
        <dl><dt>Umsatzsteuer-Identifikationsnummer</dt><dd>{imprint.taxId}</dd></dl>
      )}
    </main>
  );
}
