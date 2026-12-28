"use client";

import { useId, useState } from "react";
import {
  buildMailto, emptyValues, validateForm,
  type FormErrors, type FormValues, type FormVariant,
} from "@/lib/contact";

const PROJECT_TYPES = ["Frontend (React / Next.js)", "Framer build", "Free fix", "Other"];
const BROKEN = ["Layout / spacing", "Mobile view", "Animation / motion", "Form or button", "Speed", "Something else"];

export default function ContactForm({ variant = "project" }: { variant?: FormVariant }) {
  const uid = useId().replace(/[:]/g, "");
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [mailto, setMailto] = useState<string | null>(null);

  const set = (key: keyof FormValues) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
    setMailto(null);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateForm(values, variant);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    const link = buildMailto(values, variant);
    setMailto(link);
    window.location.href = link;
  };

  const field = (
    key: keyof FormValues, label: string, input: React.ReactNode, optional = false,
  ) => (
    <div className="field">
      <label htmlFor={`${uid}-${key}`}>
        {label}{optional && <span className="optional"> (optional)</span>}
      </label>
      {input}
      {errors[key] && (
        <p className="field-error" id={`${uid}-${key}-error`} role="alert">{errors[key]}</p>
      )}
    </div>
  );

  const attrs = (key: keyof FormValues) => ({
    id: `${uid}-${key}`,
    name: key,
    value: values[key],
    onChange: set(key),
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${uid}-${key}-error` : undefined,
  });

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        {field("name", "Your name", (
          <input {...attrs("name")} type="text" autoComplete="name" placeholder="Full name" />
        ))}
        {field("email", "Email", (
          <input {...attrs("email")} type="email" autoComplete="email" placeholder="you@company.com" />
        ))}
        {variant === "project" ? (
          <>
            {field("projectType", "Project type", (
              <select {...attrs("projectType")}>
                <option value="">Choose one…</option>
                {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            ))}
            {field("budget", "Budget", (
              <input {...attrs("budget")} type="text" placeholder="e.g. $500–$1,000" />
            ), true)}
          </>
        ) : (
          <>
            {field("website", "Website URL", (
              <input {...attrs("website")} type="url" inputMode="url" placeholder="https://yoursite.com" />
            ))}
            {field("broken", "What is broken?", (
              <select {...attrs("broken")}>
                <option value="">Choose one…</option>
                {BROKEN.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            ))}
          </>
        )}
      </div>
      {field("message", variant === "free-fix" ? "Anything else I should know?" : "About the project", (
        <textarea
          {...attrs("message")} rows={5}
          placeholder={variant === "free-fix"
            ? "Which page or section, and what should it look like?"
            : "What are you building, and what does success look like?"}
        />
      ), variant === "free-fix")}

      <div className="form-foot">
        <button type="submit" className="btn btn-solid">
          {variant === "free-fix" ? "Request my free fix" : "Send via email"} <span aria-hidden="true">↗</span>
        </button>
        <p className="form-note">
          This form opens your own mail app with everything prefilled — nothing is
          sent until you press send there.
        </p>
      </div>
      {mailto && (
        <p className="form-status" role="status">
          Your mail app should open now. If it did not,{" "}
          <a href={mailto}>tap here to open it</a> — your message is already written.
        </p>
      )}
    </form>
  );
}
