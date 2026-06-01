# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Inferex Labs marketing site, a single-page Next.js application for a local-business automation service in Branson, Missouri. Repositioned June 1, 2026 away from the prior mid-market enterprise "AI implementation" framing.

**Business Context:** Inferex Labs sells simple automation systems to Branson businesses (lodging and property managers, attractions, rentals and tours, restaurants and events, and local service businesses). The pitch is concrete local outcomes: capture missed inquiries, follow up faster, fewer missed bookings, less repetitive admin. Packages: Missed Inquiry Recovery ($750 setup + $199/mo), Workflow Fix ($1,500 setup + $350/mo), Ops System ($3,500 setup + $750/mo), plus a founding-client offer ($500 setup + $199/mo for the first 3 local installs). Do not reintroduce enterprise positioning, B2B SaaS/healthcare/finance targeting, "$5k/$8k/$15k" pricing, unsupported metrics ("$100k/year", "10x", "80%"), or testimonials that are not real and permissioned.

## Commands

```bash
npm run dev      # Dev server. Runs `next dev --webpack` (NOT Turbopack — see Traps below)
npm run build    # Production build
npm run lint     # BROKEN: Next 16 removed `next lint` and there is no eslint config. Do not rely on it.
npm run format   # Prettier formatting. Scope it to changed files; `prettier --write .` reformats unrelated files.
```

## Architecture

### Page Structure

The site is a single-page app (`app/page.tsx`) composed of sequential marketing sections. Each section is a standalone component in `components/`:

```
Hero → Workflows (Services/Problem) → Sprint (Process) → LocalProof → Security → Pricing → FAQ → Contact → Footer
```

The Testimonials section was removed from the homepage (June 2026). `components/testimonials.tsx` is left in the tree but is not imported; do not re-add it until there are real, permissioned Branson client testimonials. `components/local-proof.tsx` (the "Founding Branson Clients" section) replaced it.

Section IDs are defined in `lib/sections.ts` and control both navigation highlighting and anchor links.

### Configuration

`lib/config.ts` is the single source of truth for all brand metadata (company name, URLs, contact info, tagline). Update this file when changing any brand-related copy.

### Design System

- **Theme:** Warm light local-business aesthetic. Cream background (`--background: 42 38% 96%`), dark navy ink text (`--foreground: 222 35% 13%`), teal accent (`--ring`/`--amber: 190 76% 32%`).
- **Token naming gotcha:** The Tailwind tokens are still named `amber` and `cream` for class compatibility, but their values were repointed (`amber` → teal, `cream` → dark ink). This was deliberate: a codebase-wide rename to `brand` would have touched 250+ class usages across many files (including out-of-scope landing pages) for zero functional gain. So `bg-amber` renders teal and `text-cream` renders dark ink. Do not assume the names describe the colors.
- **Typography:** Three font stacks via CSS variables: `--font-serif` (Instrument Serif), `--font-mono` (JetBrains Mono, used sparingly for small labels), `--font-sans` (DM Sans, body/forms).
- **Colors:** HSL CSS variables in `app/globals.css`, extended in `tailwind.config.ts`.
- **Custom utilities:** Grid patterns (`.bg-grid`, `.bg-dots`), glow (`.glow-amber`, now teal), panel borders (`.border-terminal`), status indicators (`.status-live`).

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

## Traps (do not relitigate)

### 1. Do not use the Turbopack dev compiler on Next 16

This repo is on Next 16.1.1, where Turbopack is the default `next dev` compiler. On this project's module graph, Turbopack dev pegs a core at ~80%+ and never serves the page (it reports "Ready" then spins, looping the Browserslist warning). `npm run dev` is therefore pinned to `next dev --webpack`, which serves in ~2s and idles at 0% CPU. This is the same trap documented in `/Users/mason/kimba-fitness/CLAUDE.md` (trap #1), where the resolution was to stay on Next 15.5 + webpack. Do not remove the `--webpack` flag, and re-verify CPU before any `next` major bump. Production (`next build` + `next start`) does not use the dev compiler and is unaffected.

### 2. Workspace root is pinned in `next.config.mjs`

Stray lockfiles under `~/` (e.g. `~/package-lock.json`) make Next infer the wrong workspace root, inflating output-file tracing and the dev file watcher. `outputFileTracingRoot` is pinned to the project dir via `fileURLToPath(import.meta.url)`. Do not remove it. (Mirrors kimba trap #3.)

### 3. `lucide-react` barrel

`lucide-react` is a large icon barrel; importing named icons can pull the whole tree into the dev watcher. `experimental.optimizePackageImports: ['lucide-react']` in `next.config.mjs` rewrites those to per-icon deep imports. Keep it. (Mirrors kimba trap #5; kimba went further and inlined SVGs.)

### 4. Email injection hardening

`app/api/contact/route.ts` escapes every user value with `escapeHtml` (from `lib/utils.ts`) before HTML interpolation and runs the subject through `sanitizeHeader`. Plain-text body uses raw values (safe). Do not interpolate raw form values into the HTML or the subject.
