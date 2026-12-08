"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Download, Mail } from "lucide-react";
import type { content } from "@/content";

type ContactCopy = Record<keyof typeof content.copy.contact, string>;

export function ContactForm({ email, contact }: { email: string | null; contact: ContactCopy }) {
  const [status, setStatus] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  function prepareRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const message = String(data.get("message") ?? "").trim();
    if (!message) {
      setStatus(contact.emptyMessage);
      form.querySelector("textarea")?.focus();
      return;
    }

    const subject = "Projektanfrage an RenNovation e.K.";
    const body = [
      `Name: ${String(data.get("name") ?? "").trim()}`,
      `E-Mail: ${String(data.get("email") ?? "").trim()}`,
      "",
      message,
    ].join("\r\n");

    if (email) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    } else {
      const url = URL.createObjectURL(new Blob([`${subject}\r\n\r\n${body}`], { type: "text/plain;charset=utf-8" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = "rennovation-projektanfrage.txt";
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
    setStatus(email ? contact.mailReady : contact.draftReady);
  }

  const SubmitIcon = email ? Mail : Download;

  return (
    <form className="contact-form" onSubmit={prepareRequest} onInput={() => status && setStatus("")} aria-labelledby="contact-title" aria-describedby="contact-handling">
      <fieldset className="form-fields" disabled={!ready}>
        <legend className="sr-only">Angaben zur Projektanfrage</legend>
        <label htmlFor="contact-name">Name<input id="contact-name" name="name" autoComplete="name" maxLength={120} required /></label>
        <label htmlFor="contact-email">E-Mail<input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        <label className="message-field" htmlFor="contact-message">Ihre technische Herausforderung
          <textarea id="contact-message" name="message" rows={5} maxLength={1500} placeholder="Was soll funktionieren, was ist heute die Hürde?" required />
        </label>
      </fieldset>
      <p id="contact-handling" className="contact-handling">{email ? contact.withEmail : contact.localDraft}</p>
      <button className="button button-accent" type="submit" disabled={!ready}><SubmitIcon size={18} aria-hidden="true" />{email ? contact.submitEmail : contact.submitDraft}</button>
      <p className="form-status" role="status">{status}</p>
      <noscript><p>Für die Anfragevorbereitung benötigen Sie JavaScript. {email && <a href={`mailto:${email}`}>Schreiben Sie mir direkt per E-Mail.</a>}</p></noscript>
    </form>
  );
}
