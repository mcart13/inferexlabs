# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Inferex Labs marketing site — a single-page Next.js application for an AI Implementation Services agency targeting mid-market B2B SaaS, Healthcare, and Finance companies.

**Business Context:** Inferex Labs offers AI-powered process automation, custom AI solution development, and advanced AI tool integration. Pricing tiers are AI Pilot ($5,000 fixed), Core Retainer ($8,000/mo), and Growth Retainer ($15,000/mo). The target buyer is CTO/CIO at companies with $10M-$200M revenue.

## Commands

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run lint     # ESLint check
npm run format   # Prettier formatting
```

## Architecture

### Page Structure

The site is a single-page app (`app/page.tsx`) composed of sequential marketing sections. Each section is a standalone component in `components/`:

```
Hero → Workflows (Solutions) → Sprint (Process) → Security → Pricing → FAQ → Contact → Footer
```

Section IDs are defined in `lib/sections.ts` and control both navigation highlighting and anchor links.

### Configuration

`lib/config.ts` is the single source of truth for all brand metadata (company name, URLs, contact info, tagline). Update this file when changing any brand-related copy.

### Design System

- **Theme:** Dark editorial/brutalist aesthetic with deep black (`--background: 0 0% 2%`), cream text, and electric amber accent (`--amber: 45 100% 50%`)
- **Typography:** Three font stacks defined via CSS variables: `--font-serif` (Instrument Serif), `--font-mono` (JetBrains Mono), `--font-sans` (DM Sans)
- **Colors:** HSL CSS variables in `app/globals.css`, extended in `tailwind.config.ts`
- **Custom utilities:** Grid patterns (`.bg-grid`, `.bg-dots`), glow effects (`.glow-amber`), terminal borders (`.border-terminal`), status indicators (`.status-live`)

### Animation System

Components use Framer Motion with a consistent pattern:

- `useInView` hook triggers entrance animations when sections scroll into viewport
- Staggered delays via `transition={{ delay: 0.1 + index * 0.1 }}`
- Custom animated icons in `components/ui/animated-icons.tsx` expose `startAnimation()`/`stopAnimation()` via `useImperativeHandle`

### Contact Form

- API route: `app/api/contact/route.ts`
- Requires env vars: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `SITE_URL`
- Form auto-disables in production if env vars are missing

## Key Files

| File                               | Purpose                                     |
| ---------------------------------- | ------------------------------------------- |
| `lib/config.ts`                    | Brand name, URLs, tagline, contact email    |
| `lib/sections.ts`                  | Section IDs and navigation labels           |
| `app/globals.css`                  | CSS variables, custom utilities, theme      |
| `tailwind.config.ts`               | Color palette, typography scale, animations |
| `components/ui/animated-icons.tsx` | Framer Motion animated icon library         |

## Documentation Lookup

Use Context7 MCP tools for up-to-date library documentation during implementation:

1. **Resolve library ID first**: `mcp__plugin_context7_context7__resolve-library-id` - converts package names to Context7 IDs
2. **Query docs**: `mcp__plugin_context7_context7__query-docs` - retrieves current documentation and code examples

**When to use:**

- Implementing features with unfamiliar libraries
- Checking current API patterns (your training data may be outdated)
- Verifying correct usage of Next.js, Framer Motion, Tailwind, or any dependency

**Limit:** Max 3 calls per question - use the best result if you can't find what you need.
