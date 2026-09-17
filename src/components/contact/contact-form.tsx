"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AlertCircle, ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { submitContact, type ContactResult } from "@/app/actions/contact";
import { CustomSelect } from "./custom-select";

const SERVICE_OPTIONS = [
  "Web Development",
  "Mobile App Development",
  "Custom Business Software",
  "AI & Automation",
  "Digital Growth",
  "Not sure yet",
];

const BUDGET_OPTIONS = [
  { value: "", label: "Prefer to discuss" },
  { value: "Under $1,000", label: "Under $1,000" },
  { value: "$1,000 — $3,000", label: "$1,000 — $3,000" },
  { value: "$3,000 — $7,500", label: "$3,000 — $7,500" },
  { value: "$7,500+", label: "$7,500+" },
];

const TIMELINE_OPTIONS = [
  { value: "", label: "Flexible" },
  { value: "As soon as possible", label: "As soon as possible" },
  { value: "1 — 2 months", label: "1 — 2 months" },
  { value: "3 — 6 months", label: "3 — 6 months" },
  { value: "Exploring for later", label: "Exploring for later" },
];

const empty = {
  name: "",
  email: "",
  company: "",
  service: "",
  budget: "",
  timeline: "",
  message: "",
  consent: false,
  website_hp: "",
};

export function ContactForm() {
  const [form, setForm] = useState(empty);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<ContactResult | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLButtonElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!showToast) return;
    const timer = setTimeout(() => setShowToast(false), 4500);
    return () => clearTimeout(timer);
  }, [showToast]);

  const update = (name: keyof typeof form, value: string | boolean) => {
    setForm((current) => ({ ...current, [name]: value }));
    if (result?.errors?.[name]) {
      setResult((current) => {
        if (!current || !current.errors) return current;
        const remaining = { ...current.errors };
        delete remaining[name];
        return { ...current, errors: remaining };
      });
    }
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setResult(null);
    setShowToast(false);
    try {
      const response = await submitContact(form);
      setResult(response);
      if (response.success) {
        setForm(empty);
      } else {
        setShowToast(true);
        if (response.errors && Object.keys(response.errors).length > 0) {
          const errorOrder = ["name", "email", "service", "message", "consent"] as const;
          const refMap: Record<string, React.RefObject<HTMLElement | null>> = {
            name: nameRef,
            email: emailRef,
            service: serviceRef,
            message: messageRef,
            consent: consentRef,
          };
          for (const key of errorOrder) {
            if (response.errors[key]) {
              const targetEl = refMap[key]?.current;
              if (targetEl) {
                const rect = targetEl.getBoundingClientRect();
                if (rect.top < 80 || rect.bottom > window.innerHeight) {
                  targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
                }
                targetEl.focus({ preventScroll: true });
              }
              break;
            }
          }
        }
      }
    } finally {
      setBusy(false);
    }
  }

  const fieldError = (name: string) => result?.errors?.[name];

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="form-row two">
        <div className="form-field">
          <label htmlFor="contact-name">
            <span>Name</span>
            <span className="req" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            ref={nameRef}
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            autoComplete="name"
            aria-invalid={!!fieldError("name")}
            aria-describedby={fieldError("name") ? "name-error" : undefined}
          />
          <div className="field-message" aria-live="polite">
            {fieldError("name") ? (
              <span id="name-error" className="field-error">{fieldError("name")}</span>
            ) : (
              <span aria-hidden="true">&nbsp;</span>
            )}
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="contact-email">
            <span>Email</span>
            <span className="req" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            ref={emailRef}
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            autoComplete="email"
            aria-invalid={!!fieldError("email")}
            aria-describedby={fieldError("email") ? "email-error" : undefined}
          />
          <div className="field-message" aria-live="polite">
            {fieldError("email") ? (
              <span id="email-error" className="field-error">{fieldError("email")}</span>
            ) : (
              <span aria-hidden="true">&nbsp;</span>
            )}
          </div>
        </div>
      </div>

      <div className="form-row two">
        <div className="form-field">
          <label htmlFor="contact-company">
            <span>Company</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            value={form.company}
            onChange={(e) => update("company", e.target.value)}
            autoComplete="organization"
          />
          <div className="field-message" aria-live="polite">
            <span aria-hidden="true">&nbsp;</span>
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="contact-service">
            <span>What do you need?</span>
            <span className="req" aria-hidden="true">*</span>
          </label>
          <CustomSelect
            id="contact-service"
            ref={serviceRef}
            value={form.service}
            onChange={(val) => update("service", val)}
            placeholder="Select a service"
            options={SERVICE_OPTIONS}
            invalid={!!fieldError("service")}
            ariaDescribedBy={fieldError("service") ? "service-error" : undefined}
          />
          <div className="field-message" aria-live="polite">
            {fieldError("service") ? (
              <span id="service-error" className="field-error">{fieldError("service")}</span>
            ) : (
              <span aria-hidden="true">&nbsp;</span>
            )}
          </div>
        </div>
      </div>

      <div className="form-row two">
        <div className="form-field">
          <label htmlFor="contact-budget">
            <span>Budget range</span>
          </label>
          <CustomSelect
            id="contact-budget"
            value={form.budget}
            onChange={(val) => update("budget", val)}
            placeholder="Prefer to discuss"
            options={BUDGET_OPTIONS}
          />
          <div className="field-message" aria-live="polite">
            <span aria-hidden="true">&nbsp;</span>
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="contact-timeline">
            <span>Ideal timeline</span>
          </label>
          <CustomSelect
            id="contact-timeline"
            value={form.timeline}
            onChange={(val) => update("timeline", val)}
            placeholder="Flexible"
            options={TIMELINE_OPTIONS}
          />
          <div className="field-message" aria-live="polite">
            <span aria-hidden="true">&nbsp;</span>
          </div>
        </div>
      </div>

      <div className="form-field full-field">
        <label htmlFor="contact-message">
          <span>Tell us about the project</span>
          <span className="req" aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          ref={messageRef}
          rows={3}
          className="contact-message-textarea"
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder="What are you trying to build, improve, or automate?"
          aria-invalid={!!fieldError("message")}
          aria-describedby={fieldError("message") ? "message-error" : undefined}
        />
        <div className="field-message" aria-live="polite">
          {fieldError("message") ? (
            <span id="message-error" className="field-error">{fieldError("message")}</span>
          ) : (
            <span aria-hidden="true">&nbsp;</span>
          )}
        </div>
      </div>

      <label className="honeypot" aria-hidden="true">
        Website
        <input tabIndex={-1} name="website_hp" autoComplete="off" value={form.website_hp} onChange={(e) => update("website_hp", e.target.value)} />
      </label>

      <div className="consent-field">
        <label className="consent-row" htmlFor="contact-consent">
          <input
            id="contact-consent"
            name="consent"
            ref={consentRef}
            type="checkbox"
            checked={form.consent}
            onChange={(e) => update("consent", e.target.checked)}
            aria-invalid={!!fieldError("consent")}
            aria-describedby={fieldError("consent") ? "consent-error" : undefined}
          />
          <span>
            I agree that Hantalyze may contact me about this inquiry.
            <span className="req" aria-hidden="true">*</span>
          </span>
        </label>
        <div className="field-message" aria-live="polite">
          {fieldError("consent") ? (
            <span id="consent-error" className="field-error">{fieldError("consent")}</span>
          ) : (
            <span aria-hidden="true">&nbsp;</span>
          )}
        </div>
      </div>

      <div className="form-actions">
        <button className="primary-button" type="submit" disabled={busy}>
          {busy ? <LoaderCircle className="spin" aria-hidden="true" /> : <ArrowUpRight aria-hidden="true" />}
          {busy ? "Sending…" : "Send Project Brief"}
        </button>
        <span>We usually reply within one business day.</span>
      </div>

      {result?.success && (
        <div className="form-status success" role="status">
          <CheckCircle2 aria-hidden="true" />
          <div>
            <strong>Inquiry received</strong>
            <span>{result.message}</span>
          </div>
        </div>
      )}

      {showToast && mounted && createPortal(
        <div
          className="form-toast form-toast-error"
          role="alert"
          aria-live="assertive"
          onClick={() => setShowToast(false)}
          title="Click to dismiss"
          style={{ cursor: "pointer" }}
        >
          <AlertCircle aria-hidden="true" />
          <span>{result?.message || "Please review the highlighted fields."}</span>
        </div>,
        document.body
      )}
    </form>
  );
}
