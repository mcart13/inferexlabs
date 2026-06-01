"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loader2, ArrowRight } from "lucide-react";

interface LeadCaptureFormProps {
  asset: string;
  redirectTo: string;
  buttonText?: string;
  className?: string;
}

export function LeadCaptureForm({
  asset,
  redirectTo,
  buttonText = "Get the Blueprint",
  className
}: LeadCaptureFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState(""); // Bot trap - should stay empty
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setStatus("sending");

    // Collect UTM parameters
    const utmParams = {
      utmSource: searchParams.get("utm_source") || undefined,
      utmMedium: searchParams.get("utm_medium") || undefined,
      utmCampaign: searchParams.get("utm_campaign") || undefined,
      utmContent: searchParams.get("utm_content") || undefined,
      utmTerm: searchParams.get("utm_term") || undefined
    };

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          asset,
          website: honeypot, // Honeypot field - bots fill this, humans don't
          ...utmParams
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      // Fire GTM conversion event
      if (typeof window !== "undefined" && (window as any).dataLayer) {
        (window as any).dataLayer.push({
          event: "lead_magnet_submit",
          asset: asset
        });
      }

      setStatus("success");

      // Build redirect URL with UTM params preserved
      const redirectUrl = new URL(redirectTo, window.location.origin);
      searchParams.forEach((value, key) => {
        if (key.startsWith("utm_")) {
          redirectUrl.searchParams.set(key, value);
        }
      });

      router.push(redirectUrl.pathname + redirectUrl.search);
    } catch (err) {
      setError("Network error. Please try again.");
      setStatus("error");
    }
  };

  const inputClasses =
    "flex h-14 w-full bg-surface border border-border px-5 py-4 text-base text-cream placeholder:text-muted-foreground focus:outline-none focus:border-amber/50 focus:ring-1 focus:ring-amber/50 disabled:cursor-not-allowed disabled:opacity-50 transition-colors font-mono";

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-4", className)}>
      {/* Honeypot field - hidden from humans, bots will fill it */}
      <div className="absolute -left-[9999px] opacity-0 h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <label htmlFor="email-input" className="sr-only">
            Work email address
          </label>
          <input
            id="email-input"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError(null);
            }}
            className={cn(inputClasses, error && "border-red-500/50 focus:border-red-500")}
            placeholder="you@company.com"
            disabled={status === "sending"}
            required
            aria-describedby={error ? "email-error" : undefined}
          />
        </div>
        <Button
          type="submit"
          className="h-14 px-8 bg-amber text-background hover:bg-cream font-mono text-sm uppercase tracking-wider rounded-none border-0 transition-colors whitespace-nowrap"
          disabled={status === "sending"}
        >
          {status === "sending" ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              {buttonText}
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
      {error && (
        <p id="email-error" className="text-sm text-red-400 font-mono" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
