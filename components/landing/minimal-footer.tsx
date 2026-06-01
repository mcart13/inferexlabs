"use client";

import Link from "next/link";
import { config } from "@/lib/config";

export function MinimalFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/50 bg-background py-8">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-muted-foreground">
              &copy; {currentYear} {config.legalName}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="/#privacy"
              className="font-mono text-xs text-muted-foreground hover:text-cream transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/#terms"
              className="font-mono text-xs text-muted-foreground hover:text-cream transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
