"use client";

import { useState } from "react";
import { contactFormConfig } from "@/lib/contactConfig";
import { enquiryTypes } from "@/data/contact";

// Static hosting: the form validates in the browser, then opens the visitor's
// mail app with a pre-filled message (mailto). A hidden honeypot field drops
// naive bot submissions without opening anything.
const initialForm = { name: "", email: "", organisation: "", type: "", subject: "", message: "", website: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_MESSAGE = 20;
const MAX_MESSAGE = 4000;

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Enter your name.";
  if (!v.email.trim()) e.email = "Enter your email address.";
  else if (!EMAIL_PATTERN.test(v.email.trim())) e.email = "Enter a valid email address, like name@example.org.";
  if (!v.type) e.type = "Choose the type of enquiry.";
  if (!v.subject.trim()) e.subject = "Enter a subject.";
  if (v.message.trim().length < MIN_MESSAGE) e.message = `Write at least ${MIN_MESSAGE} characters so I can understand the request.`;
  return e;
}

function buildMailtoUrl(v) {
  const type = enquiryTypes.find((t) => t.id === v.type)?.label || "";
  const lines = [
    v.message.trim(),
    "",
    "—",
    `From: ${v.name.trim()}`,
    `Email: ${v.email.trim()}`,
    v.organisation.trim() && `Organisation: ${v.organisation.trim()}`,
    `Enquiry: ${type}`,
  ].filter((l) => l !== false && l !== "");
  const subject = `[${type}] ${v.subject.trim()}`;
  return `mailto:${contactFormConfig.recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

const inputCls = (err) =>
  `w-full border bg-white px-3.5 py-3 text-[1rem] text-forest-900 placeholder:text-forest-500/70 transition-colors focus:border-teal-600 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 ${
    err ? "border-earth-700" : "border-forest-300"
  }`;

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [sentUrl, setSentUrl] = useState("");

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(({ [name]: _removed, ...rest }) => rest);
    setStatus(null);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (form.website) {
      // Honeypot filled: behave as if sent, do nothing.
      setStatus({ type: "success", message: "Thank you." });
      return;
    }
    const found = validate(form);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      const n = Object.keys(found).length;
      setStatus({ type: "error", message: `${n} field${n > 1 ? "s need" : " needs"} attention. Check the highlighted field${n > 1 ? "s" : ""} below.` });
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    const url = buildMailtoUrl(form);
    setSentUrl(url);
    setStatus({
      type: "success",
      message: "Your email app should now open with the message ready. Press Send there to deliver it.",
    });
    window.location.href = url;
  };

  const remaining = MAX_MESSAGE - form.message.length;

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby="cf-note" className="border-t border-forest-900 pt-6">
      <p id="cf-note" className="text-[0.9375rem] text-forest-500">
        All fields are required unless marked optional. Sending opens your own email app — nothing is stored on this site.
      </p>

      <div aria-live="polite" role="status" className="mt-5">
        {status && (
          <div
            className={`border-l-2 px-4 py-3 text-[0.9375rem] leading-relaxed ${
              status.type === "success" ? "border-teal-600 bg-sage-100 text-forest-900" : "border-earth-700 bg-earth-500/10 text-forest-900"
            }`}
          >
            <p>{status.message}</p>
            {status.type === "success" && sentUrl && (
              <p className="mt-2">
                Nothing opened? <a href={sentUrl} className="link font-medium">Open the pre-filled email</a>, or write to{" "}
                <a href={`mailto:${contactFormConfig.recipient}`} className="link font-medium">{contactFormConfig.recipient}</a>.
              </p>
            )}
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input id="cf-name" name="name" value={form.name} onChange={onChange} autoComplete="name" required aria-invalid={!!errors.name || undefined} aria-describedby={errors.name ? "cf-name-error" : undefined} className={inputCls(errors.name)} />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input id="cf-email" name="email" type="email" inputMode="email" value={form.email} onChange={onChange} autoComplete="email" required aria-invalid={!!errors.email || undefined} aria-describedby={errors.email ? "cf-email-error" : undefined} className={inputCls(errors.email)} />
        </Field>
        <Field id="organisation" label="Organisation" optional>
          <input id="cf-organisation" name="organisation" value={form.organisation} onChange={onChange} autoComplete="organization" className={inputCls(false)} />
        </Field>
        <Field id="type" label="Type of enquiry" error={errors.type}>
          <select id="cf-type" name="type" value={form.type} onChange={onChange} required aria-invalid={!!errors.type || undefined} aria-describedby={errors.type ? "cf-type-error" : undefined} className={`${inputCls(errors.type)} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22><path d=%22M5 8l5 5 5-5%22 fill=%22none%22 stroke=%22%23102A30%22 stroke-width=%221.5%22/></svg>')] bg-[length:1.1rem] bg-[right_0.9rem_center] bg-no-repeat pr-10`}>
            <option value="">Choose…</option>
            {enquiryTypes.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field id="subject" label="Subject" error={errors.subject}>
          <input id="cf-subject" name="subject" value={form.subject} onChange={onChange} required aria-invalid={!!errors.subject || undefined} aria-describedby={errors.subject ? "cf-subject-error" : undefined} className={inputCls(errors.subject)} />
        </Field>
      </div>

      <div className="mt-5">
        <Field id="message" label="Message" error={errors.message} hint={`At least ${MIN_MESSAGE} characters.`}>
          <textarea id="cf-message" name="message" rows={7} maxLength={MAX_MESSAGE} value={form.message} onChange={onChange} required aria-invalid={!!errors.message || undefined} aria-describedby={`cf-message-hint${errors.message ? " cf-message-error" : ""}`} className={inputCls(errors.message)} />
        </Field>
        <p className="mt-1.5 text-right font-mono text-xs text-forest-500" aria-hidden="true">{remaining} characters left</p>
      </div>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} />
      </div>

      <button type="submit" className="group mt-6 inline-flex min-h-11 items-center gap-2 border border-teal-600 bg-teal-600 px-6 py-2.5 font-medium text-ivory-50 transition-colors hover:border-teal-700 hover:bg-teal-700">
        Compose email <span className="arrow" aria-hidden="true">→</span>
      </button>
    </form>
  );
}

function Field({ id, label, optional, error, hint, children }) {
  return (
    <div>
      <label htmlFor={`cf-${id}`} className="mb-2 block text-[0.9375rem] font-medium text-forest-900">
        {label}
        {optional && <span className="ml-1.5 font-normal text-forest-500">(optional)</span>}
      </label>
      {hint && <p id={`cf-${id}-hint`} className="-mt-1 mb-2 text-sm text-forest-500">{hint}</p>}
      {children}
      {error && (
        <p id={`cf-${id}-error`} className="mt-1.5 text-sm font-medium text-earth-700">
          <span aria-hidden="true">! </span>{error}
        </p>
      )}
    </div>
  );
}
