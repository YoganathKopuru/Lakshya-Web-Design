# Knowledge-transfer guide

For the person handing over and the person taking over. Allow about two hours
for the walkthrough and a half day for the exercises.

## Before the session (receiver)

- [ ] Clone the repository; install Node 24.22.1 and pnpm 11.25.0.
- [ ] Run both servers ([01](01-two-servers.md)); open both side by side.
- [ ] Skim [02](02-site-walkthrough.md) and the "Differences" table.
- [ ] Run `pnpm build && pnpm test:e2e` once to prove the machine works.

## Session agenda (about 2 hours)

| Time      | Topic                                      | Show                                                                        | Read       |
| --------- | ------------------------------------------ | --------------------------------------------------------------------------- | ---------- |
| 0:00–0:15 | The two versions and why there are two     | Both servers; the differences table                                         | README, 02 |
| 0:15–0:35 | Page tour and the demo script              | Home, a service page, Work, Contact, theme switch, phone width              | 02         |
| 0:35–0:55 | Design and the motion system               | The film aperture; lite mode (throttle a tab); reduced motion               | 03         |
| 0:55–1:15 | Code tour: data, components, scroll wiring | `content.ts`, `hero-film.tsx`, `start-scroll-motion.ts`, `enquiry-form.tsx` | 04         |
| 1:15–1:35 | The film pipeline                          | Change one shot's exposure and re-render its stills                         | 05         |
| 1:35–1:50 | Content, claims and sign-offs              | The Work story's labels; the owners list                                    | 06         |
| 1:50–2:00 | Tests, deploy and rollback                 | A green CI run; the Vercel steps; where tags are                            | 07         |

## Exercises (receiver does these)

1. **Copy:** change one service page's first question in `src/data/content.ts`;
   see it update; update nothing else; run the tests (one will name the old text
   if it was asserted).
2. **Theme:** switch to Clean on every page; spot one place where Clean and
   Midnight differ and find the CSS that does it.
3. **Motion:** turn on reduced motion in the browser; list what changes.
4. **Film:** run `node checks/contrast.cjs` on a frames folder; lower one shot's
   exposure; re-render that shot; re-run the check.
5. **Release:** build, make the Vercel release folder, and (with owner approval)
   deploy a preview; verify signed out.
6. **Rollback:** create a worktree from `rollback/pre-signature-motion-2026-11-25`
   and compare it with the current site.

## Decisions log (what was decided and why)

| Decision                                                     | Reason                                                                                            |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| Static export, no server                                     | Nothing to run or secure; the enquiry form only builds an e-mail draft until a provider is chosen |
| Midnight default, Clean kept                                 | A more cinematic default, with the earlier design preserved as a choice                           |
| Film hides between the words and plays both ways             | The page should read the same arriving from above or below                                        |
| Film starts when the frame opens; restarts when fully hidden | The narrow opening shows a still; the story is seen from its first frame                          |
| Lite mode                                                    | Slow machines and background panes must stay responsive                                           |
| Instruments film replaces a rendered CGI film                | The CGI looked artificial; real archival images read as human                                     |
| Public domain / CC0 only, from named libraries               | Safe to use and to credit                                                                         |
| Match every cut on a circle; circles 80% in the 9:16 cut     | The shape carries the eye through a fast edit; phones crop width                                  |
| Cuts 0.4–0.6 s, flash and contrast checks on every frame     | Fast but safe (WCAG 2.3.1) and the headline stays readable                                        |
| Work story marked illustrative, no figures                   | Only the ERP delivery is published fact                                                           |
| A unique first question and next step per service page       | A buyer scanning links can predict where each leads                                               |
| Form helper text linked as the field's description           | Screen-reader users hear the guidance with the field                                              |
| Two worktrees for two versions                               | Compare before and after without switching branches                                               |

## FAQ

**Which server is the "real" one?** Neither is production. `main` is production.
3014 is the latest candidate; 3012 is the earlier version kept for comparison.

**Why is the film 14.5 seconds and not a normal video length?** It is a loop
behind a headline; length is set by the edit (see `sources.json`).

**Can I add a video to the film?** Yes, as a new kind of shot (see "Ideas not
done" in [05](05-instruments-film.md)). It needs public-domain footage and a
change to the renderer.

**A test fails on Firefox/WebKit only.** Re-run that spec alone with
`--workers=1`. If it passes, it was load; if not, it is real.

**The page looks static or less animated.** Lite mode may be on (the browser pane
is throttled or slow), or reduced motion is on. Check `<html data-lite>`.

**Where do I change the credit line on the film?** `src/components/hero-film.tsx`
and the assertion in `tests/signature.spec.ts`.

**Can the contact form send mail?** Not yet; it builds a draft. A real endpoint
needs a provider, secrets, retention rules and a runtime ([06](06-content-and-claims.md)).

## Known issues and open items

- The Work manufacturing story needs the project team's approval ([06](06-content-and-claims.md)).
- Headline figures, client logos, other stock videos and the new copy need owner
  confirmation before public launch ([06](06-content-and-claims.md)).
- The film uses stills only; two source images (petri dish, Cajal's neuron) are
  small and slightly soft.
- Why Lakshya's older converging hero lines still pass behind part of its text.
- Not yet verified: Safari on a physical device, assistive technology, a full
  contrast audit of the whole site, live performance, a production security
  review.
- Vercel is not Git-connected; two-factor authentication is not enabled on the
  Vercel account.
- Firefox/WebKit/mobile tests can flake under heavy local load.
- Rendering the film on an integrated GPU needs one renderer at a time.

## Backlog (suggested order)

1. Get the project team's approval for the Work story; replace the illustration
   with an approved redrawn workflow; publish a figure only if substantiated.
2. Confirm or remove the headline figures; confirm client logo permissions.
3. Replace remaining stock videos or confirm their licences.
4. Marketing approval of the new copy.
5. Connect the Vercel project to GitHub (preview per pull request), enable 2FA.
6. Choose the public domain; set `SITE_URL` / `SITE_INDEXABLE`; launch checklist
   in [07](07-testing-release-rollback.md).
7. Enquiry delivery endpoint (provider, secrets, retention).
8. Accessibility audit with a screen reader and a physical-device pass.
9. Optional: public-domain video in the film; more libraries (Europeana,
   Internet Archive, Rijksmuseum, NYPL, National Gallery of Art).

## Who to ask

Record the owners here when they are assigned: Marketing ______, HR ______,
Operations ______, Privacy/legal ______, Domain and hosting ______, Project
team for the manufacturing story ______.
