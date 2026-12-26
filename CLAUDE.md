# Decent Investing - AI Context

## 1. Project Overview

An interactive educational guide helping people build a strong financial foundation through investing. The site uses interactive calculators, visualizations, and step-by-step content to make investing concepts accessible. It deliberately avoids complex strategies in favor of actionable advice.

- **Target Audience**: General public wanting to start investing safely
- **Tone**: Approachable, accessible, non-condescending. "Decent" as in "good enough for most people."
- **Legal**: Includes prominent disclaimers — this is not professional financial advice. Recommends consulting a lawyer, accountant, or registered financial advisor for specific situations.

## 2. Content Structure

Multi-page guide with 7 chapters (`src/content/guide/*.mdx`):

0. Before You Start — mindset, prerequisites
1. Cash Cushion — emergency funds, savings tiers
2. Tackle Debt — payoff strategies, comparison calculator
3. Investment Accounts — 401k, HSA, IRA, taxable brokerage (tax efficiency order)
4. Investment Choices — index funds, target date funds, fee impact
5. Staying the Course — market psychology, drawdown history
6. Next Steps — further resources

Plus reference pages: glossary, disclaimer.

Content links to external resources (Wikipedia, Vanguard, IRS) for deeper learning.

## 3. Technical Stack

Astro (static output) with Svelte 5 islands, MDX content collections (`src/content.config.ts`), Tailwind CSS 4 via `@tailwindcss/vite` (sage/amber palette in the `@theme` block of `src/styles/global.css`), and D3 for charts. Deployed to Cloudflare as static assets (`wrangler.jsonc` -> `dist/`). Package manager: pnpm (pinned via `packageManager`).

Layout: pages in `src/pages/`, layouts in `src/layouts/`, components in `src/components/{interactive,visualizations,navigation,content,layout,ui}/`, shared logic in `src/lib/` (`constants.ts`, `calculations.ts`).

## 4. Conventions

- **Colors**: Custom `sage` palette (50–950) and `amber` accents in the `@theme` block of `src/styles/global.css`. Intentionally "approachable, not finance bro."
- **Dark mode**: Class-based (`@custom-variant dark` in `global.css`). Toggled via JS on `<html>`, persisted to `localStorage`. Init script in `<head>` prevents flash.
- **Component categories**: Interactive calculators go in `components/interactive/`, D3 charts in `components/visualizations/`, reusable content elements in `components/content/`.
- **Svelte hydration**: Use `client:load` for above-fold interactive components, `client:visible` for below-fold to reduce initial JS.
- **Content edits**: Guide chapters in `src/content/guide/*.mdx`. Frontmatter must include `title`, `description`, `order`.
- **Guide page order**: Defined in `src/lib/constants.ts` (`GUIDE_PAGES` array). Must stay in sync with MDX filenames.
- **Financial constants**: IRS contribution limits and fund examples in `src/lib/constants.ts`. Update annually.
- **Import aliases**: `@/` maps to `src/` (configured in `tsconfig.json`).

## 5. Development Commands

```bash
pnpm dev       # Astro dev server (localhost:4321)
pnpm build     # Production build -> dist/
pnpm preview   # Preview production build locally
pnpm format:check  # Prettier check (not enforced in CI)
```

There are no lint, typecheck, or test scripts. `pnpm build` is the verification step. Format with Prettier: `pnpm format` (write) or `pnpm format:check`; a hook also formats on edit. `.prettierrc` sets `astroCompressHTML: "html"` to mirror `compressHTML: true` in `astro.config.mjs`, so formatting `.astro` files never changes rendered whitespace; keep the two in sync.

## 6. Deployment

`wrangler.jsonc` points `assets.directory` to `dist/`. Wrangler is not a project dependency; deploys happen via git-connected CI or an explicit `pnpm dlx wrangler deploy` by the owner. Do not deploy from an agent session.

## Linear

Linear project: **decentinvesting** (team: Joellewis)
