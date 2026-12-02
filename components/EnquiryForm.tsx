"use client";
import { useState, type FormEvent } from "react";
import { copy } from "@/data/content";
import { whatsapp } from "@/data/config";
import { Icon } from "./Icon";
export function EnquiryForm() {
  const t = copy.contact;
  const [error, setError] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (key: string) => String(form.get(key) ?? "").trim();
    if (!value("name") || !value("message")) {
      setError(true);
      return;
    }
    setError(false);
    window.location.assign(
      whatsapp(
        copy.messages.form(value("name"), value("piece"), value("message")),
      ),
    );
  }
  return (
    <form className="enquiry-form" onSubmit={submit}>
      <h2>{t.form}</h2>
      <p>{t.intro}</p>
      <label>
        {t.name}
        <input
          name="name"
          required
          maxLength={100}
          autoComplete="name"
          placeholder={t.namePlaceholder}
        />
      </label>
      <label>
        {t.piece}
        <input name="piece" maxLength={160} placeholder={t.piecePlaceholder} />
      </label>
      <label>
        {t.message}
        <textarea
          name="message"
          required
          maxLength={1500}
          rows={4}
          placeholder={t.messagePlaceholder}
        />
      </label>
      {error && <p role="alert">{t.error}</p>}
      <button type="submit" className="btn btn-gold">
        <Icon name="whatsapp" />
        {copy.actions.enquiry}
      </button>
    </form>
  );
}
