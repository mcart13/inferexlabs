"use client";

import { useState, useEffect } from "react";
import { config } from "@/lib/config";
import { sections } from "@/lib/sections";
import { cn } from "@/lib/utils";
import { useActiveSection } from "@/components/use-active-section";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CalButton } from "@/components/ui/cal-button";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          scrolled ? "bg-background/90 backdrop-blur-md border-b border-border" : ""
        )}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a href="#top" className="flex items-center gap-3 group">
              <div className="h-8 w-8 bg-amber rounded-md flex items-center justify-center">
                <span className="font-mono text-amber-foreground text-xs font-bold">IX</span>
              </div>
              <span className="font-mono text-sm uppercase tracking-widest text-cream hidden sm:block group-hover:text-amber transition-colors">
                {config.brandName}
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden items-center gap-1 lg:flex">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={cn(
                    "relative px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors",
                    activeId === section.id
                      ? "text-amber"
                      : "text-muted-foreground hover:text-cream"
                  )}
                >
                  {activeId === section.id && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-4 right-4 h-px bg-amber"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  {section.label}
                </a>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-4">
              {/* Desktop CTA */}
              <CalButton className="hidden lg:flex items-center gap-2 bg-amber text-amber-foreground px-5 py-2.5 rounded-md font-mono text-xs uppercase tracking-wider hover:bg-amber-muted transition-colors group">
                Book Teardown
                <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </CalButton>

              {/* Mobile Toggle */}
              <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                className="lg:hidden p-2 text-cream hover:text-amber transition-colors"
                aria-expanded={open}
                aria-label="Toggle menu"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
              onClick={() => setOpen(false)}
            />

            {/* Menu */}
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm bg-surface border-l border-border lg:hidden"
            >
              <div className="flex flex-col h-full">
                {/* Mobile header */}
                <div className="flex items-center justify-between p-6 border-b border-border">
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Navigation
                  </span>
                  <button
                    onClick={() => setOpen(false)}
                    className="p-2 text-muted-foreground hover:text-cream transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Mobile links */}
                <div className="flex-1 overflow-auto p-6">
                  <div className="space-y-1">
                    {sections.map((section, i) => (
                      <motion.a
                        key={section.id}
                        href={`#${section.id}`}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className={cn(
                          "flex items-center justify-between py-4 border-b border-border font-mono text-sm uppercase tracking-wider transition-colors",
                          activeId === section.id
                            ? "text-amber border-amber/30"
                            : "text-cream hover:text-amber"
                        )}
                        onClick={() => setOpen(false)}
                      >
                        <span>{section.label}</span>
                        <span className="text-muted-foreground text-xs">0{i + 1}</span>
                      </motion.a>
                    ))}
                  </div>
                </div>

                {/* Mobile CTA */}
                <div className="p-6 border-t border-border">
                  <CalButton
                    className="flex items-center justify-center gap-2 w-full bg-amber text-amber-foreground py-4 rounded-md font-mono text-sm uppercase tracking-wider hover:bg-amber-muted transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    Book Teardown
                    <ArrowUpRight className="h-4 w-4" />
                  </CalButton>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
