"use client";

import { useState, type FormEvent } from "react";
import { SITE, WHATSAPP_NUMBER } from "./links";

const QUERY_TYPES = ["Comercial", "Técnico", "Seleccionar"];

/** Builds the WhatsApp message from the submitted fields (empty fields are skipped). */
function buildMessage(fields: [string, string][]): string {
  const lines = fields
    .filter(([, value]) => value.trim() !== "")
    .map(([label, value]) => `*${label}:* ${value.trim()}`);
  return ["*Nuevo mensaje desde el formulario de contacto*", "", ...lines].join("\n");
}

export function ContactForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (name: string) => String(data.get(name) ?? "");
    const text = buildMessage([
      ["Nombre", get("name")],
      ["Correo", get("email")],
      ["Tipo de consulta", get("type")],
      ["Asunto", get("subject")],
      ["Mensaje", get("message")],
      ["Aviso legal", data.get("privacy") ? "Acepta la política de privacidad" : ""],
    ]);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    // "noopener" would make window.open return null, so detach the opener manually instead.
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url; // popup blocked: open WhatsApp in this tab
    setSent(true);
  };

  return (
    <form className="st-form" onSubmit={onSubmit} id="formulario">
      <div className="st-form__field">
        <label htmlFor="cf-name">Nombre</label>
        <input id="cf-name" name="name" type="text" placeholder="Tu nombre..." autoComplete="name" />
      </div>
      <div className="st-form__field">
        <label htmlFor="cf-email" className="is-required">
          Correo
        </label>
        <input id="cf-email" name="email" type="email" placeholder="Tu correo" required autoComplete="email" />
      </div>
      <div className="st-form__field">
        <label htmlFor="cf-type">Tipo de consulta</label>
        <div className="st-form__select">
          <select id="cf-type" name="type" defaultValue={QUERY_TYPES[0]}>
            {QUERY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="st-form__field">
        <label htmlFor="cf-subject">Asunto</label>
        <input id="cf-subject" name="subject" type="text" placeholder="Escribe el asunto..." />
      </div>
      <div className="st-form__field">
        <label htmlFor="cf-message">Mensaje</label>
        <textarea id="cf-message" name="message" rows={4} placeholder="Escribe tu mensaje" />
      </div>
      <fieldset className="st-form__field">
        <legend className="is-required">Aviso legal</legend>
        <label className="st-form__check">
          <input type="checkbox" name="privacy" required />
          <span>
            He leído y acepto la{" "}
            <a href={`${SITE}/politica-privacidad/`} target="_blank" rel="noopener noreferrer">
              política de privacidad
            </a>
          </span>
        </label>
      </fieldset>
      <button type="submit" className="st-form__submit">
        Enviar
        <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
          <path d="M1 6h13M9 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>
      {sent && (
        <p className="st-form__notice" role="status">
          Te hemos abierto WhatsApp con tu mensaje. Pulsa enviar en WhatsApp para completar el envío.
        </p>
      )}
    </form>
  );
}
