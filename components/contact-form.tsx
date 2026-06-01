"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loader2, ArrowRight, Check } from "lucide-react";

interface ContactFormProps {
  disabled: boolean;
  disabledReason?: string;
}

interface FormState {
  name: string;
  email: string;
  company: string;
  ats: string;
  message: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  ats: "",
  message: ""
};

export function ContactForm({ disabled, disabledReason }: ContactFormProps) {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const onChange = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Valid email is required";
    }
    if (!form.company.trim()) next.company = "Company is required";
    if (!form.ats.trim()) next.ats = "ATS is required";
    if (form.message.trim().length < 10) next.message = "Please provide more detail";
    return next;
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (disabled) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    setServerError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        setStatus("error");
        setServerError(payload?.error ?? "Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
      setForm(initialState);

      // Fire GTM/GA4 conversion event
      if (typeof window !== "undefined" && (window as any).dataLayer) {
        (window as any).dataLayer.push({
          event: "generate_lead",
          lead_source: "contact_form"
        });
      }
    } catch (error) {
      setStatus("error");
      setServerError("Network error. Please try again.");
    }
  };

  const inputClasses =
    "flex h-12 w-full bg-background border border-border px-4 py-3 text-sm text-cream placeholder:text-muted-foreground focus:outline-none focus:border-amber/50 focus:ring-1 focus:ring-amber/50 disabled:cursor-not-allowed disabled:opacity-50 transition-colors font-mono";

  const labelClasses = "font-mono text-[10px] uppercase tracking-widest text-muted-foreground";

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {disabled && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 text-sm text-red-400 font-mono">
          {disabledReason ?? "Email configuration missing."}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label className={labelClasses}>Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => onChange("name", e.target.value)}
            className={cn(inputClasses, errors.name && "border-red-500 focus:border-red-500")}
            disabled={disabled}
            placeholder="Jane Doe"
          />
          {errors.name && <p className="text-xs text-red-400 font-mono">{errors.name}</p>}
        </div>

        <div className="space-y-2">
          <label className={labelClasses}>Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => onChange("email", e.target.value)}
            className={cn(inputClasses, errors.email && "border-red-500 focus:border-red-500")}
            disabled={disabled}
            placeholder="jane@company.com"
          />
          {errors.email && <p className="text-xs text-red-400 font-mono">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label className={labelClasses}>Company</label>
          <input
            type="text"
            value={form.company}
            onChange={(e) => onChange("company", e.target.value)}
            className={cn(inputClasses, errors.company && "border-red-500 focus:border-red-500")}
            disabled={disabled}
            placeholder="Acme Corp"
          />
          {errors.company && <p className="text-xs text-red-400 font-mono">{errors.company}</p>}
        </div>

        <div className="space-y-2">
          <label className={labelClasses}>Stack (CRM / ERP / Data warehouse)</label>
          <input
            type="text"
            value={form.ats}
            onChange={(e) => onChange("ats", e.target.value)}
            className={cn(inputClasses, errors.ats && "border-red-500 focus:border-red-500")}
            disabled={disabled}
            placeholder="Salesforce, NetSuite, Snowflake, etc."
          />
          {errors.ats && <p className="text-xs text-red-400 font-mono">{errors.ats}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <label className={labelClasses}>How can we help?</label>
        <textarea
          value={form.message}
          onChange={(e) => onChange("message", e.target.value)}
          className={cn(
            "flex min-h-[120px] w-full bg-background border border-border px-4 py-3 text-sm text-cream placeholder:text-muted-foreground focus:outline-none focus:border-amber/50 focus:ring-1 focus:ring-amber/50 disabled:cursor-not-allowed disabled:opacity-50 transition-colors font-mono resize-none",
            errors.message && "border-red-500 focus:border-red-500"
          )}
          disabled={disabled}
          placeholder="We're looking to automate..."
        />
        {errors.message && <p className="text-xs text-red-400 font-mono">{errors.message}</p>}
      </div>

      {status === "error" && serverError && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 text-sm text-red-400 font-mono">
          {serverError}
        </div>
      )}

      {status === "success" && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-sm text-emerald-400 font-mono flex items-center gap-2">
          <Check className="h-4 w-4" />
          Request sent! We'll get back to you shortly.
        </div>
      )}

      <Button
        type="submit"
        className="w-full h-12 bg-amber text-background hover:bg-cream font-mono text-xs uppercase tracking-wider rounded-none border-0 transition-colors"
        disabled={disabled || status === "sending"}
      >
        {status === "sending" ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Request
            <ArrowRight className="ml-2 h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
}
