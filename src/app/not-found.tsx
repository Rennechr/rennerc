export default function NotFound() {
  return (
    <main className="frame legal-page" id="inhalt" tabIndex={-1}>
      <h1>Seite nicht gefunden</h1>
      <p>Die angeforderte Seite ist unter dieser Adresse nicht verfügbar.</p>
      <a className="button button-outline" href="/">Zur Startseite</a>
    </main>
  );
}
