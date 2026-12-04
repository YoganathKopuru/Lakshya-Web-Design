# Testing, release and rollback

## Branches

| Branch                    | Purpose                                                    | State                                  |
| ------------------------- | ---------------------------------------------------------- | -------------------------------------- |
| `main`                    | Production. **Do not merge without the owner's approval.** | Not touched by this work               |
| `design/signature-motion` | Earlier design-review version (port 3012)                  | Pushed; head `12a536b`                 |
| `design/instruments-film` | Latest version (port 3014)                                 | Pushed; head carries the handover docs |
| `design/kelder-clean`     | The light layout, equal to `main` at the time              | Reference                              |

Rollback tags (each marks the commit before a round of work):
`rollback/pre-signature-motion-2026-11-25` (= `630f1a0`, the start of the
signature work), `rollback/pre-kelder-clean-2026-11-24`,
`rollback/pre-brand-immersive-2026-11-20`, and older ones; list them with
`git tag -l "rollback/*"`.

## Checks before every push

```sh
pnpm format:check     # (use: pnpm exec prettier --check --end-of-line auto … on Windows)
pnpm typecheck
pnpm build            # writes the static site to out/
pnpm check:links      # internal links and anchors in out/
pnpm check:headers    # vercel.json and public/_headers agree
pnpm test:e2e         # Playwright, all browsers; needs the build first
git status --short
```

CI (`.github/workflows/quality.yml`) runs the same steps on every push and pull
request. Install the browsers once with
`pnpm exec playwright install chromium firefox webkit`.

## The tests

34 tests × 4 browser profiles = 136 runs; the latest run on the instruments
branch: **132 passed, 4 skipped**. Specs in `tests/`:

| Spec                                  | Covers                                                                                                                                                                                |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `signature.spec.ts`                   | Themes, back to top, curtain headlines, magnet lines, dial, cursor, the film (hidden at both ends, opens in the middle, source by screen shape, reduced-motion still), inner-hero art |
| `buyer-paths.spec.ts`                 | Each service page's own question and destination; industry link names; the Work story's illustrative labels and the handoff steps                                                     |
| `enquiry-navigation.spec.ts`          | Form labels and helpers, validation, draft, menu focus, map                                                                                                                           |
| `homepage-motion.spec.ts`             | Hero actions, console tabs and tilt, expertise routes, AI placards                                                                                                                    |
| `scroll-motion.spec.ts`               | Hero zoom, reveals, metric count-up                                                                                                                                                   |
| `pointer-and-industry-motion.spec.ts` | Cursor, industry videos                                                                                                                                                               |
| `usability.spec.ts`                   | Journey stages, logo band, audience routes                                                                                                                                            |

Notes: no test sends a real enquiry. Firefox, WebKit and mobile can flake under
parallel load on a slow machine (the metrics count-up on mobile especially):
re-run a spec alone before blaming a change, and run with `--workers=2`. Tests
read `/instruments.mp4`; if you rename film files, update the tests.

## Deploying (Vercel)

Today deploys are **manual static uploads**, not Git-connected: pushing to
GitHub updates nothing on Vercel. The project's own `vercel.json` also supports
Git-connected builds if the project owner wants them (see
`design/hosting-migration.md`).

The temporary public preview is the Vercel project `lakshya-signature-preview`
(https://lakshya-signature-preview.vercel.app), currently serving the
instruments build. To redeploy it you need access to the Vercel account that
owns it and the Vercel CLI:

1. `pnpm build`.
2. Make a **fresh** folder outside the repository; copy the contents of `out/`
   into it; add a `vercel.json` containing only the `headers` array from the
   repo's `vercel.json`.
3. In that folder run `vercel link` and pick `lakshya-signature-preview`.
   **Delete the `.env.local` file this creates** before uploading (it holds a
   token and must never be served or committed).
4. `vercel deploy --prod --yes`.
5. Verify signed out (a private window or `curl`): the pages and
   `/instruments.mp4` return 200, an unknown path returns 404, the security
   headers are present, and `/.env.local` and `/.vercel/project.json` return 404.

Rules:

- **Do not** deploy to `lakshya-web-design` (the earlier live address; it has
  Vercel Authentication on) without the owner's approval.
- A free (Hobby) Vercel account allows **one shareable link at a time**;
  creating one revokes the existing one. Another project's share link is in
  use: do not touch it.
- Enable two-factor authentication on the Vercel account (the CLI warns about
  it; the owner must do it in a browser).
- Never put tokens, `.env*` files or account details in the repository.

## Going public (when approved)

Set `SITE_URL` to the approved HTTPS domain and `SITE_INDEXABLE=true`, rebuild
and deploy; connect the domain; confirm the content items in
[06](06-content-and-claims.md); confirm headers and the link and a11y checks.
Until then every build is noindex and `robots.txt` disallows crawling.

## Rolling back

- **A bad Vercel deployment:** promote a previous deployment from the project's
  Deployments list (or redeploy an earlier build).
- **A bad change on a branch:** create a new branch from the current one and
  `git revert` the commits in reverse order; build, test, push. Avoid resetting
  or force-pushing a shared branch.
- **Compare with an earlier design:** check out a tag in a separate worktree,
  for example `git worktree add ../old rollback/pre-signature-motion-2026-11-25`.
- **Keep the motion but drop Midnight as the default:** set `defaultTheme` to
  `'clean'` in `src/lib/theme.ts`.
