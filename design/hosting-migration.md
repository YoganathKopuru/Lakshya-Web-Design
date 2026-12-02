# Hosting migration: ChatGPT Sites → Vercel

Status: the repository is ready. Deployments so far have been manual uploads
rather than builds from GitHub:

- **23 Nov 2026:** commit `ea5e690` was deployed to production as
  <https://lakshya-web-design.vercel.app> by uploading the static `out/` export
  through the Vercel REST API (with `trailingSlash` and the repository's
  headers), the same way earlier deploys were made from the Vercel CLI. That
  project had Vercel Authentication on for all deployments, production
  included, so visitors needed a login on the Vercel team.
- **2 Dec 2026:** that address returns `DEPLOYMENT_NOT_FOUND`, so the
  deployment or project has since been removed or moved in Vercel.

Before the next deploy, decide where the project lives, then:

- **Connect it to GitHub** (_Settings → Git_, steps 1–3 below), so merges to
  `main` deploy and pull requests get previews without manual uploads.
- **Set Deployment Protection deliberately** (_Settings → Deployment
  Protection_): keep Vercel Authentication on previews, and turn it off for
  production once the site should be public.

## Why Vercel

- Deploys every push: `main` goes to production, every pull request gets its
  own preview URL with a comment on the PR. Today a push to GitHub does not
  update the ChatGPT Sites publication at all.
- `vercel.json` already holds the security headers (CSP, HSTS, frame and
  referrer policy) and immutable caching for fonts and build assets, and Vercel
  applies them. `public/_headers` mirrors them for Cloudflare Pages or Netlify,
  and `pnpm check:headers` (run in CI) fails if the two drift apart.
- Preview deployments are sent with `X-Robots-Tag: noindex` by Vercel, on top of
  the site's own noindex metadata and `Disallow: /` robots file.
- A later enquiry endpoint can be a Vercel Function in the same project (see
  `architecture-review-2026-11-23.md`, recommendation 3).

Cloudflare Pages is a good alternative if the domain's DNS already lives at
Cloudflare: build command `pnpm build`, output directory `out`, and
`public/_headers` is applied as is. Set `SITE_URL` explicitly there, since the
automatic URL detection below is Vercel-specific.

## What changed in the repository

| File                        | Change                                                                                |
| --------------------------- | ------------------------------------------------------------------------------------- |
| `vercel.json`               | Declares the Next.js framework, `pnpm install --frozen-lockfile` and `pnpm build`     |
| `src/lib/site-metadata.ts`  | Uses `SITE_URL` if set, else Vercel's production domain or the preview's own URL      |
| `scripts/check-headers.mjs` | New; compares `vercel.json` with `public/_headers`; run in CI as `pnpm check:headers` |
| `.openai/hosting.json`      | Unchanged, so the current Sites preview keeps working until cutover                   |

Verified by simulating each build environment:

| Build                                           | Canonical URL                    | Robots               |
| ----------------------------------------------- | -------------------------------- | -------------------- |
| Vercel preview                                  | the preview's `*.vercel.app` URL | noindex, `Disallow`  |
| Vercel production, no approved domain yet       | the project's `*.vercel.app` URL | noindex, `Disallow`  |
| `SITE_INDEXABLE=true` with a `*.vercel.app` URL | build fails on purpose           | —                    |
| Approved domain and `SITE_INDEXABLE=true`       | the approved domain              | index, sitemap of 16 |

## Steps for the account owner

1. **Create the project.** Sign in at vercel.com with GitHub, choose _Add New →
   Project_ and import `YoganathKopuru/Lakshya-Web-Design`. Vercel reads the
   framework and commands from `vercel.json`; leave the root directory as is.
2. **Project settings → General → Node.js Version:** choose 24.x (matches
   `.nvmrc`).
3. **Project settings → Environment Variables:**
   - `ENABLE_EXPERIMENTAL_COREPACK` = `1` (all environments), so Vercel uses the
     pnpm version pinned in `package.json` (11.25.0).
   - Leave `SITE_URL` and `SITE_INDEXABLE` unset for now.
4. **Deploy.** The first production deploy is on `<project>.vercel.app`, not
   indexed. Check it: every page loads, the intro and industry films play in
   Safari, the contact map shows, and the response headers include the CSP
   (`curl -sI https://<project>.vercel.app/`).
5. **Domain (when approved).** _Settings → Domains_, add the domain and set the
   DNS records Vercel shows. Then, for the **Production** environment only, set
   `SITE_URL=https://<approved domain>` and `SITE_INDEXABLE=true`, and redeploy.
6. **Retire ChatGPT Sites.** Once the domain serves from Vercel, unpublish the
   Sites project, delete `.openai/hosting.json`, and update the rollback notes in
   `CONTRIBUTING.md` (rollback becomes _Instant Rollback_ in Vercel's
   Deployments list, or `git revert` and push).

## Known notes

- The CSP blocks Vercel's preview feedback toolbar (`vercel.live`), so preview
  deployments log a CSP error for it. Pages are unaffected. Turn the toolbar off
  under _Settings → General → Vercel Toolbar_, or leave it.
- `engines.node` is `>=24.22.1`; Vercel warns that ranges can move to a newer
  major. Pinning the version in project settings (step 2) avoids surprises.
