"use client";

import { config } from "@/lib/config";
import { sections } from "@/lib/sections";
import { ArrowUpRight } from "lucide-react";
import { CalButton } from "@/components/ui/cal-button";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface-elevated">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main footer content */}
        <div className="py-16 grid gap-12 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-4">
            <a href="#top" className="flex items-center gap-3 mb-6 group">
              <div className="h-10 w-10 bg-amber rounded-md flex items-center justify-center">
                <span className="font-mono text-amber-foreground text-xs font-bold">IX</span>
              </div>
              <span className="font-mono text-sm uppercase tracking-widest text-cream group-hover:text-amber transition-colors">
                {config.brandName}
              </span>
            </a>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              {config.valueProp}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 md:col-start-7">
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
              Navigation
            </h4>
            <ul className="space-y-3">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-sm text-cream/70 hover:text-amber transition-colors"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-2">
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
              Connect
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${config.contactEmail}`}
                  className="text-sm text-cream/70 hover:text-amber transition-colors"
                >
                  Email
                </a>
              </li>
              <li>
                <CalButton className="text-sm text-cream/70 hover:text-amber transition-colors inline-flex items-center gap-1">
                  Book a Teardown
                  <ArrowUpRight className="h-3 w-3" />
                </CalButton>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-2">
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="/privacy"
                  className="text-sm text-cream/70 hover:text-amber transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-6">
            <span className="font-mono text-xs text-muted-foreground">
              &copy; {currentYear} {config.legalName}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="font-mono text-xs text-muted-foreground">Branson, Missouri</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
