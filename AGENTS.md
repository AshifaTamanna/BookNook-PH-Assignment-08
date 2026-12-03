# booknook

Single-package Next.js 16.5 App Router app (React 19.3, TypeScript strict, Tailwind CSS 4, shadcn/ui). Use **npm** (`package-lock.json`); the yarn/pnpm/bun options in the README are boilerplate.

## Verify changes (in this order)

1. `npx next typegen` — only on a fresh clone or after deleting `.next/`. `.next/` and `next-env.d.ts` are gitignored, so the generated route types (notably the global `LayoutProps<"/">` used in `app/layout.tsx`) don't exist yet and `tsc` fails without them. `npm run dev` generates them too.
2. `npx tsc --noEmit` — there is no `typecheck` script.
3. `npm run lint` — runs `eslint` with the flat config in `eslint.config.mjs`. It currently exits 1 on pre-existing `react-hooks/set-state-in-effect` errors in shadcn-generated files (`components/ui/carousel.tsx`, `hooks/use-mobile.ts`); check whether a failure is in a file you touched before treating it as your regression.
4. `npm run build` — full check (the build runs its own TypeScript pass). Known pre-existing warning: `Failed to find font override values for font Google Sans`, caused by `Google_Sans` in `app/layout.tsx`.

There is no test runner, no test files, and no CI config in this repo — the steps above are the entire verification story. Dev server: `npm run dev` (Turbopack).

## Non-obvious stack facts

- **shadcn/ui here uses style `base-nova`, built on Base UI (`@base-ui/react`) — not Radix.** Don't import `@radix-ui/*`. Registry components live in `components/ui/`; add more with `npx shadcn add <name>` (aliases are in `components.json`: `@/components`, `@/lib`, `@/hooks`, utils `@/lib/utils`).
- `cn` is the standalone `cn` npm package, re-exported by `lib/utils.ts` — not `clsx` + `tailwind-merge`.
- **Tailwind 4 is CSS-first: there is no `tailwind.config.*`.** Theme tokens (`@theme inline`) and shadcn CSS variables live in `app/globals.css`; styling compiles through the `@tailwindcss/turbopack` loader rule in `next.config.ts`. Don't add PostCSS/Tailwind config files.
- `next.config.ts` sets `cacheComponents` and `partialPrefetching` (caching/fetch behavior differs from older Next — consult `node_modules/next/dist/docs/`, see the block below) plus `experimental.agentFeedback` (which powers the feedback block below).
- `@/*` maps to the repo root. Entrypoints: `app/layout.tsx` (root layout) and `app/page.tsx` (the only route, `/`). Non-UI helpers live in `lib/` and `hooks/`.
- Pages/layouts take route props via the generated global `LayoutProps<"/">` from `.next/types/routes.d.ts`; don't hand-write those prop types.

## Machine-managed blocks

The three `<!-- BEGIN:nextjs-agent-* -->` blocks below are written and restored by `next dev` (source: `node_modules/next/dist/server/lib/generate-agent-files.js`). Edit only content outside the markers — deleting a block just gets it re-created — and commit `AGENTS.md` along with your work.

---

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
