export type FormVariant = "project" | "free-fix";

export type FormValues = {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  website: string;
  broken: string;
  message: string;
};

export const emptyValues: FormValues = {
  name: "", email: "", projectType: "", budget: "",
  website: "", broken: "", message: "",
};

export type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateForm(v: FormValues, variant: FormVariant): FormErrors {
  const errors: FormErrors = {};
  if (v.name.trim().length < 2) errors.name = "Please add your name.";
  if (!EMAIL_RE.test(v.email.trim())) errors.email = "Please add a valid email address.";
  if (variant === "project") {
    if (!v.projectType) errors.projectType = "Please choose a project type.";
    if (v.message.trim().length < 10)
      errors.message = "Tell me a little more — at least a sentence about the project.";
  } else {
    try {
      const url = new URL(v.website.trim());
      if (!/^https?:$/.test(url.protocol)) throw new Error("protocol");
    } catch {
      errors.website = "Please add your website URL, starting with https://";
    }
    if (!v.broken) errors.broken = "Please choose what is broken.";
  }
  return errors;
}

export const CONTACT_EMAIL = "hridoymoju463@gmail.com";

/**
 * There is no email provider wired up yet, so the form honestly composes a
 * mailto: link. Nothing is "sent" by the site — the visitor's own mail app
 * opens with everything prefilled and they press send themselves.
 */
export function buildMailto(v: FormValues, variant: FormVariant): string {
  const subject =
    variant === "free-fix"
      ? `Free fix request — ${v.website.trim()}`
      : `New project (${v.projectType}) — ${v.name.trim()}`;
  const lines =
    variant === "free-fix"
      ? [
          `Name: ${v.name.trim()}`,
          `Email: ${v.email.trim()}`,
          `Website: ${v.website.trim()}`,
          `What is broken: ${v.broken}`,
          "",
          v.message.trim() || "(no extra details)",
        ]
      : [
          `Name: ${v.name.trim()}`,
          `Email: ${v.email.trim()}`,
          `Project type: ${v.projectType}`,
          `Budget: ${v.budget.trim() || "not stated"}`,
          "",
          v.message.trim(),
        ];
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}
