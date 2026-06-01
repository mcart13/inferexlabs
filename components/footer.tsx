"use client";

import { config } from "@/lib/config";
import { ArrowUpRight } from "lucide-react";
import { CalButton } from "@/components/ui/cal-button";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main footer content */}
        <div className="py-16 grid gap-12 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-4">
            <a href="#top" className="flex items-center gap-3 mb-6 group">
              <div className="h-10 w-10 bg-amber flex items-center justify-center">
                <span className="font-mono text-background text-xs font-bold">IX</span>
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
              {["Solutions", "Process", "Results", "Security", "Pricing", "FAQ", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-sm text-cream/70 hover:text-amber transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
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
                  Book a Call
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
                <a href="#" className="text-sm text-cream/70 hover:text-amber transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-cream/70 hover:text-amber transition-colors">
                  Terms of Service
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
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-xs text-muted-foreground">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
