# Repository Guidelines

## Project Structure & Module Organization
- `app/`: Next.js App Router entrypoints (`app/layout.tsx`, `app/page.tsx`) and API routes (`app/api/contact/route.ts`).
- `components/`: Reusable UI and section components (marketing sections, navigation, form, buttons).
- `lib/`: Config and shared utilities (`lib/config.ts`, `lib/sections.ts`, `lib/utils.ts`).
- `public/`: Static assets (currently unused; `offer.pdf` is referenced by the UI).
- Root configs: `tailwind.config.ts`, `postcss.config.mjs`, `tsconfig.json`, `.eslintrc.json`, `.prettierrc.json`.

## Build, Test, and Development Commands
- `npm install`: Install dependencies.
- `npm run dev`: Run the Next.js dev server.
- `npm run build`: Create a production build.
- `npm run start`: Start the production server.
- `npm run lint`: Run Next.js ESLint checks.
- `npm run format`: Run Prettier across the repo.

## Coding Style & Naming Conventions
- TypeScript with strict mode (`tsconfig.json`).
- Tailwind CSS for styling; keep styles in-class rather than inline styles where possible.
- Two-space indentation and Prettier formatting (100 char print width).
- Component files are `kebab-case.tsx` in `components/`.
- Use `lib/config.ts` as the single source of truth for brand and contact metadata.

## Testing Guidelines
- No automated tests are configured yet.
- If tests are added, place them near the module under test or in a `__tests__/` folder and document the command in `package.json`.

## Commit & Pull Request Guidelines
- Git history only contains the initial commit, so no commit message convention is established.
- Suggested practice: concise, imperative subject lines (e.g., “Add pricing highlight card”).
- For PRs: include a clear description, screenshots for UI changes, and note any env var changes.

## Security & Configuration Tips
- Contact form requires `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `SITE_URL`.
- In production, the UI disables the form if these are missing; in development the API returns a helpful JSON error.
- Avoid adding credentials to source control. Use local env files or deployment secrets.

@CLAUDE.md