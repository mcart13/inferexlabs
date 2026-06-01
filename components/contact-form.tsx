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
  businessType: string;
  currentTools: string;
  leadSources: string;
  message: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  businessType: "",
  currentTools: "",
  leadSources: "",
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
    if (!form.company.trim()) next.company = "Business name is required";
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
    "flex h-12 w-full bg-input border border-border rounded-md px-4 py-3 text-sm text-cream placeholder:text-muted-foreground focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber disabled:cursor-not-allowed disabled:opacity-50 transition-colors";

  const labelClasses = "text-xs font-medium uppercase tracking-wider text-muted-foreground";

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {disabled && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-md text-sm text-red-600">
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
          {errors.name && <p className="text-xs text-red-600">{errors.name}</p>}
        </div>

        <div className="space-y-2">
          <label className={labelClasses}>Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => onChange("email", e.target.value)}
            className={cn(inputClasses, errors.email && "border-red-500 focus:border-red-500")}
            disabled={disabled}
            placeholder="jane@business.com"
          />
          {errors.email && <p className="text-xs text-red-600">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label className={labelClasses}>Business Name</label>
          <input
            type="text"
            value={form.company}
            onChange={(e) => onChange("company", e.target.value)}
            className={cn(inputClasses, errors.company && "border-red-500 focus:border-red-500")}
            disabled={disabled}
            placeholder="Branson Cabin Co."
          />
          {errors.company && <p className="text-xs text-red-600">{errors.company}</p>}
        </div>

        <div className="space-y-2">
          <label className={labelClasses}>Business Type</label>
          <input
            type="text"
            value={form.businessType}
            onChange={(e) => onChange("businessType", e.target.value)}
            className={inputClasses}
            disabled={disabled}
            placeholder="Cabins, attraction, restaurant, rental, service business..."
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label className={labelClasses}>Current Tools</label>
          <input
            type="text"
            value={form.currentTools}
            onChange={(e) => onChange("currentTools", e.target.value)}
            className={inputClasses}
            disabled={disabled}
            placeholder="Google Sheets, Gmail, Facebook, Square, FareHarbor, OwnerRez, etc."
          />
        </div>

        <div className="space-y-2">
          <label className={labelClasses}>Lead Sources</label>
          <input
            type="text"
            value={form.leadSources}
            onChange={(e) => onChange("leadSources", e.target.value)}
            className={inputClasses}
            disabled={disabled}
            placeholder="Calls, website forms, Facebook, email, texts..."
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className={labelClasses}>How can we help?</label>
        <textarea
          value={form.message}
          onChange={(e) => onChange("message", e.target.value)}
          className={cn(
            "flex min-h-[120px] w-full bg-input border border-border rounded-md px-4 py-3 text-sm text-cream placeholder:text-muted-foreground focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber disabled:cursor-not-allowed disabled:opacity-50 transition-colors resize-none",
            errors.message && "border-red-500 focus:border-red-500"
          )}
          disabled={disabled}
          placeholder="What gets missed, repeated, or manually followed up?"
        />
        {errors.message && <p className="text-xs text-red-600">{errors.message}</p>}
      </div>

      {status === "error" && serverError && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-md text-sm text-red-600">
          {serverError}
        </div>
      )}

      {status === "success" && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-md text-sm text-emerald-700 flex items-center gap-2">
          <Check className="h-4 w-4" />
          Request sent! I&apos;ll get back to you shortly.
        </div>
      )}

      <Button
        type="submit"
        className="w-full h-12 bg-amber text-amber-foreground hover:bg-amber-muted text-sm rounded-md border-0 transition-colors"
        disabled={disabled || status === "sending"}
      >
        {status === "sending" ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Request Teardown
            <ArrowRight className="ml-2 h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
}
