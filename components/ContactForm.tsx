"use client";

import { useState } from "react";
import { Loader2, Check, AlertCircle } from "lucide-react";
import { SERVICE_OPTIONS } from "@/lib/data/categories";

type Field = "name" | "email" | "phone" | "service" | "date" | "message";
type FormState = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "success" | "error";

const EMPTY: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  date: "",
  message: "",
};

function validateField(field: Field, value: string): string | undefined {
  const v = value.trim();
  switch (field) {
    case "name":
      if (!v) return "Please enter your name.";
      return;
    case "email":
      if (!v) return "Please enter your email so I can reply.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
        return "That email doesn’t look right — check for a typo.";
      return;
    case "phone":
      // Optional, but if given must look like a phone number.
      if (v && !/^[+\d][\d\s()-]{6,}$/.test(v))
        return "Enter a valid phone number, or leave this blank.";
      return;
    case "service":
      if (!v) return "Pick the option that fits best.";
      return;
    case "message":
      if (!v) return "Tell me a little about what you have in mind.";
      if (v.length < 10) return "A sentence or two more would help.";
      return;
    default:
      return; // date is optional, always valid
  }
}

const inputBase =
  "w-full rounded-sm border bg-surface px-4 py-3 text-base text-ink placeholder:text-ink-soft/50 transition-colors duration-200 focus:outline-none focus-visible:outline-none";

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const setField = (field: Field, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    // Clear an error as the user corrects it.
    if (errors[field]) {
      setErrors((e) => ({ ...e, [field]: validateField(field, value) }));
    }
  };

  const onBlur = (field: Field) =>
    setErrors((e) => ({ ...e, [field]: validateField(field, form[field]) }));

  const validateAll = (): boolean => {
    const next: Errors = {};
    (Object.keys(form) as Field[]).forEach((field) => {
      const err = validateField(field, form[field]);
      if (err) next[field] = err;
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAll()) return;
    setStatus("sending");
    try {
      // Stubbed submit — POSTs to /api/contact, which logs and returns ok.
      // Swap the route body for a real provider (e.g. Resend) later.
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setForm(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-start border border-border bg-surface p-8">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent-strong">
          <Check size={22} strokeWidth={1.5} />
        </span>
        <h2 className="mt-5 font-heading text-2xl font-normal">Thank you — it’s through.</h2>
        <p className="mt-2 text-base text-ink-soft">
          I’ll be in touch within a day. If it’s urgent, WhatsApp is quickest.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-xs font-medium text-accent-strong underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <FormRow
        id="name"
        label="Name"
        value={form.name}
        error={errors.name}
        onChange={(v) => setField("name", v)}
        onBlur={() => onBlur("name")}
        autoComplete="name"
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <FormRow
          id="email"
          label="Email"
          type="email"
          value={form.email}
          error={errors.email}
          onChange={(v) => setField("email", v)}
          onBlur={() => onBlur("email")}
          autoComplete="email"
        />
        <FormRow
          id="phone"
          label="Phone"
          optional
          type="tel"
          value={form.phone}
          error={errors.phone}
          onChange={(v) => setField("phone", v)}
          onBlur={() => onBlur("phone")}
          autoComplete="tel"
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* Service dropdown */}
        <div>
          <label htmlFor="service" className="mb-2 block text-xs font-medium text-ink">
            Service interested in
          </label>
          <select
            id="service"
            value={form.service}
            onChange={(e) => setField("service", e.target.value)}
            onBlur={() => onBlur("service")}
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? "service-error" : undefined}
            className={`${inputBase} ${
              errors.service ? "border-destructive" : "border-border focus:border-accent"
            }`}
          >
            <option value="">Select one…</option>
            {SERVICE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {errors.service && <FieldError id="service-error" message={errors.service} />}
        </div>

        <FormRow
          id="date"
          label="Preferred date"
          optional
          type="date"
          value={form.date}
          error={errors.date}
          onChange={(v) => setField("date", v)}
          onBlur={() => onBlur("date")}
        />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="mb-2 block text-xs font-medium text-ink">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          value={form.message}
          onChange={(e) => setField("message", e.target.value)}
          onBlur={() => onBlur("message")}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          placeholder="A little about the shoot — date, place, and what matters to you."
          className={`${inputBase} resize-y ${
            errors.message ? "border-destructive" : "border-border focus:border-accent"
          }`}
        />
        {errors.message && <FieldError id="message-error" message={errors.message} />}
      </div>

      {status === "error" && (
        <p className="flex items-center gap-2 text-xs text-destructive" role="alert">
          <AlertCircle size={16} strokeWidth={1.5} />
          Something went wrong sending that. Please try again, or WhatsApp me directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-ink px-7 py-3.5 text-base font-medium text-bg transition-colors duration-200 hover:bg-accent hover:text-ink disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? (
          <>
            <Loader2 size={20} strokeWidth={1.5} className="animate-spin" />
            Sending…
          </>
        ) : (
          "Send enquiry"
        )}
      </button>
    </form>
  );
}

/* ── Small field helpers ─────────────────────────────────────────────────── */

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} className="mt-2 text-xs text-destructive">
      {message}
    </p>
  );
}

interface FormRowProps {
  id: Field;
  label: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  type?: string;
  optional?: boolean;
  autoComplete?: string;
}

function FormRow({
  id,
  label,
  value,
  error,
  onChange,
  onBlur,
  type = "text",
  optional = false,
  autoComplete,
}: FormRowProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-medium text-ink">
        {label}
        {optional && <span className="ml-1 font-normal text-ink-soft">(optional)</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${inputBase} ${
          error ? "border-destructive" : "border-border focus:border-accent"
        }`}
      />
      {error && <FieldError id={`${id}-error`} message={error} />}
    </div>
  );
}
