# RenNovation e.K.

Deutschsprachige Portfolio- und Dienstleistungswebsite für Christian Renner. Next.js und TypeScript erzeugen für die Startseite, alle Projektansichten und die rechtlichen Seiten einen statischen Export.

## Entwickeln und bauen

Voraussetzung ist Node.js ab 20.9.

```powershell
npm ci
npm run dev
npm run typecheck
npm run build
```

Die Entwicklungsvorschau läuft unter `http://localhost:3000`. Der Produktionsbuild liegt in `out/`. Stellen Sie dieses Verzeichnis auf einem statischen Webserver mit Verzeichnisindizes bereit. Die Routen verwenden abschließende Schrägstriche.

## Inhalte pflegen

- Texte, Leistungen und Projekte liegen in `src/content/de/`. Die Website importiert diese Daten über `src/content/index.ts`. Diese Struktur ist für einen englischen Datensatz vorbereitet. Für die englische Fassung werden zusätzlich übersetzte Komponentenbeschriftungen und Routen mit `lang="en"` benötigt.
- `public/images/` enthält gekennzeichnete Illustrationen. Für freigegebene Projektbilder können Sie im jeweiligen Projektelement die Bilddatei, den Alternativtext sowie bei Bedarf die Bildunterschrift ersetzen. Eine 600 Pixel breite Bildvariante lässt sich über `smallSrc` hinterlegen.
- Das freigegebene Porträt kann in `public/images/` abgelegt und über `portrait` in `src/site-config.ts` eingetragen werden.

## Öffentliche Fassung vorbereiten

- Kopieren Sie `.env.example` nach `.env.local` und tragen Sie die freigegebene geschäftliche E-Mail-Adresse sowie die öffentliche URL ein. Die URL aktiviert Canonical- und Open-Graph-Metadaten mit absoluten URLs sowie die Sitemap. Bauen Sie die Website nach Änderungen neu.
- Die Kontaktmaske erzeugt aus den Eingaben einen lokalen Textentwurf zum Download. Sobald eine E-Mail-Adresse eingetragen ist, öffnet sie einen vorausgefüllten E-Mail-Entwurf im E-Mail-Programm. Der Versand erfolgt dort.
- Ergänzen Sie die Unternehmensdaten in `src/site-config.ts` und vervollständigen Sie die Impressums- und Datenschutzseiten für den gewählten Hoster und E-Mail-Dienst. Setzen Sie bei Bedarf anschließend deren Indexierung in den Seitenmetadaten frei.
