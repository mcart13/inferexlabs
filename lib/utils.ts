import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Escape a string for safe interpolation into an HTML context (e.g. email
 * bodies). Prevents HTML/markup injection from user-supplied form fields.
 * Escape BEFORE any intentional `\n` -> `<br/>` substitution.
 */
export function escapeHtml(value: string | null | undefined): string {
  return (value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Strip CR/LF (and collapse whitespace) and length-cap a value before using it
 * in an email header such as a subject line. Prevents header injection.
 */
export function sanitizeHeader(value: string | null | undefined, maxLength = 120): string {
  return (value ?? "")
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, maxLength);
}
