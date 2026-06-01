"use client";

import Link from "next/link";
import { config } from "@/lib/config";

export function MinimalHeader() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center justify-center h-16">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="h-8 w-8 bg-amber flex items-center justify-center">
              <span className="font-mono text-background text-xs font-bold">IX</span>
            </div>
            <span className="font-mono text-sm uppercase tracking-widest text-cream hidden sm:block group-hover:text-amber transition-colors">
              {config.brandName}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
