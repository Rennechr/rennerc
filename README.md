# RenNovation

Inhaber: Christian Renner

Next.js und TypeScript erzeugen einen statischen Export der deutschsprachigen Portfolio- und Dienstleistungswebsite mit Startseite, Projektansichten und rechtlichen Seiten.

## Entwickeln und bauen

Voraussetzung ist Node.js ab 20.9.

```powershell
npm ci
npm run dev
npm run typecheck
npm run build
```

Die Entwicklungsvorschau läuft unter `http://localhost:3000`. Der Produktionsbuild liegt in `out/`. Stellen Sie dieses Verzeichnis auf einem statischen Webserver mit Verzeichnisindizes bereit. Die Routen verwenden abschließende Schrägstriche.

## Umgebungsvariablen

Kopieren Sie `.env.example` nach `.env.local` und tragen Sie die Werte ein. `.env.local` ist durch Git ignoriert. GitHub Actions setzt die Produktionswerte beim Build.

| Variable | Produktionswert | Verwendung |
| --- | --- | --- |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `info@rennerc.de` | Kontaktlinks und Empfänger für Projektanfragen |
| `NEXT_PUBLIC_SITE_URL` | `https://rennerc.de` | Basis-URL für Canonical- und Open-Graph-Metadaten sowie die Sitemap |

Bauen Sie die Website nach Änderungen an den Umgebungsvariablen neu.

## Deployment

GitHub Actions baut und prüft den statischen Export bei jedem Push auf `main` sowie bei manueller Ausführung des Workflows `Deploy to netcup`. Der Workflow synchronisiert den Inhalt von `out/` per SFTP mit `/httpdocs/` im netcup-Konto. Beim Abgleich werden veraltete Dateien ausschließlich in `/httpdocs/` gelöscht. Die mitgelieferte `.htaccess` leitet HTTP auf HTTPS um und verweist bei 404-Fehlern auf `/404.html`.

Hinterlegen Sie unter **Settings → Secrets and variables → Actions** diese Repository-Secrets.

- `NETCUP_SFTP_HOST` für den SFTP-Hostnamen, bei Bedarf mit Port, ohne Protokoll und Pfad
- `NETCUP_SFTP_USER` für den SFTP-Benutzernamen
- `NETCUP_SFTP_PASSWORD` für das SFTP-Passwort

## Inhalte pflegen

- Texte, Leistungen und Projekte liegen in `src/content/de/`. Die Website importiert diese Daten über `src/content/index.ts`. Diese Struktur ist für einen englischen Datensatz vorbereitet. Für die englische Fassung werden zusätzlich übersetzte Komponentenbeschriftungen und Routen mit `lang="en"` benötigt.
- `public/images/` enthält gekennzeichnete Illustrationen. Für freigegebene Projektbilder können Sie im jeweiligen Projektelement die Bilddatei, den Alternativtext sowie bei Bedarf die Bildunterschrift ersetzen. Eine 600 Pixel breite Bildvariante lässt sich über `smallSrc` hinterlegen.
- Das freigegebene Porträt kann in `public/images/` abgelegt und über `portrait` in `src/site-config.ts` eingetragen werden.

## Öffentliche Fassung vorbereiten

- Die Kontaktmaske erzeugt aus den Eingaben einen lokalen Textentwurf zum Download. Sobald eine E-Mail-Adresse eingetragen ist, öffnet sie einen vorausgefüllten E-Mail-Entwurf im E-Mail-Programm. Der Versand erfolgt dort.
- Ergänzen Sie die Geschäftsanschrift in `src/site-config.ts` sowie die offenen Angaben zur Speicherdauer der Server-Logfiles, zu Projektanfragen und zu Betroffenenrechten in der Datenschutzerklärung. Setzen Sie bei Bedarf anschließend die Indexierung der rechtlichen Seiten in den Seitenmetadaten frei.
