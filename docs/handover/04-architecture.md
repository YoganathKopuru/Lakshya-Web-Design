# Architecture

## Stack

| Layer     | Choice                                                                                  |
| --------- | --------------------------------------------------------------------------------------- |
| Framework | Next.js 15.5, App Router, **static export** (`output: 'export'`, `trailingSlash: true`) |
| UI        | React 19, TypeScript, CSS Modules plus global CSS                                       |
| Motion    | GSAP 3.15 (ScrollTrigger, SplitText), Lenis 1.3.11, WebGL (aurora)                      |
| Icons     | lucide-react                                                                            |
| Tests     | Playwright (Chromium, Firefox, WebKit, mobile Safari profile)                           |
| Quality   | Prettier, `tsc`, link checker, header checker                                           |
| Hosting   | Vercel (static); `vercel.json` carries the security headers                             |
| Package   | pnpm 11.25.0, Node 24.22.1                                                              |

There is **no server code and no database**. The contact form builds a `mailto:`
draft in the browser.

## Folder map

```text
src/app/                 Routes (layout.tsx, page.tsx, per-route folders), global CSS
  services/[slug]/       The eight service pages, from data
  globals.css            Base styles, Clean tokens, legacy classes
  theme-midnight.css     Midnight tokens and overrides
  signature.css          Signature layer: hero art, aurora, cards, themes parity
src/components/          Sections, interactive visuals, motion (one file per idea)
src/data/                Content as data: content.ts, journey.ts, employee-voices.ts,
                         service-experiences.ts
src/lib/                 theme.ts, site-metadata.ts, scroll-to-top.ts
public/                  Images, logo, fonts, videos, the Instruments film
scripts/                 check-links.mjs, check-headers.mjs, preview.mjs
tests/                   Playwright specs (7 files, 34 tests)
design/                  Design notes; design/match-cut-film = the film's build kit
docs/handover/           This handover
.github/workflows/       quality.yml (CI)
vercel.json              Build settings and security headers
```

## Content lives in data

`src/data/content.ts` is the most important file for editors:

- `office`: name, building, address, map link, coordinates (used by Contact and
  the footer).
- `services[]`: for each of the eight: `slug`, `name`, `short`, `icon`, `intro`
  (page headline), `description` (card text), `tags`, `areas`, `detail`, and
  the buyer-path fields `question` (the first question), `next`
  (`heading`, `label`, `href`), `related` (two slugs) and `explore` (the link
  label used by Industries and Work).
- `projectAreas[]`: the three delivery areas (title, category, text, type,
  linked service).

Other data: `journey.ts` (the seven stages and headline figures),
`employee-voices.ts` (dated review excerpts), `service-experiences.ts` (the small
animated diagrams for each service). Adding a service means adding an entry
here and a diagram entry; `generateStaticParams` builds its page.

## Key components

| Component                                        | Job                                                    |
| ------------------------------------------------ | ------------------------------------------------------ |
| `home-hero.tsx`, `delivery-console.tsx`          | Hero, console                                          |
| `hero-film.tsx` (+ `.module.css`)                | The film aperture                                      |
| `start-scroll-motion.ts`, `scroll-motion.tsx`    | One place that wires every scroll scene and reveal     |
| `motion-governor.tsx`                            | Lite mode                                              |
| `service-placards.tsx`, `service-grid.tsx`       | Expertise cards (home / index)                         |
| `service-experience.tsx` (+ diagrams)            | Per-service hero diagram                               |
| `project-handoff.tsx`                            | Work handoff                                           |
| `enquiry-form.tsx`                               | Contact form with `Field` helper, validation and draft |
| `hero-art.tsx`, `hero-aurora.tsx`                | Inner-page hero line art and sky                       |
| `header.tsx`, `chrome.tsx`, `theme-switcher.tsx` | Navigation, footer, theme                              |
| `closing-contact.tsx`                            | Closing section used by every page                     |

## Build, export and metadata

`pnpm build` writes the static site to `out/`. In dev the build directory is
`.next-dev`. Metadata (`src/lib/site-metadata.ts`) uses the deployment's own URL
by default, emits **noindex/nofollow**, disallows crawling in `robots.txt` and
leaves the sitemap empty. Going public requires setting `SITE_URL` (the approved
HTTPS domain) and `SITE_INDEXABLE=true` at build time, then rebuilding. Never put
credentials in this configuration.

## Security headers

`vercel.json` sets a strict Content-Security-Policy (same-origin scripts, styles,
media, images, fonts; frames only for Google Maps), HSTS, `X-Frame-Options:
DENY`, `X-Content-Type-Options`, a referrer policy and long caching for fonts
and build assets. `public/_headers` mirrors them for Cloudflare Pages or
Netlify, and `pnpm check:headers` fails if the two drift apart. New media must
be same-origin; a new third-party script or frame needs a deliberate CSP change.

## CI

`.github/workflows/quality.yml` runs on every push and pull request:
install → `format:check` → `build` → `typecheck` → `check:links` →
`check:headers` → Playwright on all browsers → upload traces on failure.

## Conventions

- Keep shared or data-driven copy in `src/data/`; reuse components.
- Keep interactions keyboard accessible and respect `prefers-reduced-motion`.
- Global class names collide easily (for example `.hero-art` in `globals.css`):
  search the globals before naming a new class, or use a CSS Module.
- Do not add client names, ratings, metrics or office details without a
  verifiable source ([06](06-content-and-claims.md)).
- Never commit `.env*`, credentials, `out/`, `.next*`, `node_modules`, or
  `next-env.d.ts` churn.
