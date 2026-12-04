# Design and motion

The look and the motion system, with the reasons for the main decisions. The
detailed, dated notes for every round are in
[`design/signature-motion.md`](../../design/signature-motion.md); older rounds
are in the other files in `design/`.

## Direction in one line

A calm, cinematic site that feels crafted rather than assembled: a deep night
page lit by the logo's indigo-to-teal spectrum, headlines that rise word by
word, and a few interactions that each say something about the company.
Nothing is decorative without a reason, and everything respects reduced
motion.

## Themes

Two themes, set on `<html data-theme>` and remembered in `localStorage`
(`lakshya-theme`). An inline script in the document head applies the stored
choice before first paint, so there is no flash.

| Theme        | Default | Character                                                             | Tokens live in                   |
| ------------ | ------- | --------------------------------------------------------------------- | -------------------------------- |
| **Midnight** | Yes     | Night `#05060f`, surfaces `#0b0e20` / `#10142c`, indigo-to-teal light | `src/app/theme-midnight.css`     |
| **Clean**    | No      | Light paper `#f6f8fc`, navy accents; the earlier "Kelder" layout      | `:root` in `src/app/globals.css` |

Midnight tokens: `--ink #eef1ff` (17.9:1 on night), `--muted #9aa3c6` (8.1:1),
`--teal #46d3b3` (10.8:1), `--blue #6f8cff`, `--mint #c9efdb`, `--line`
(white at 9%). Clean tokens: `--ink #0b1233`, `--teal #0a776a`, `--muted
#5f6886`, `--line #e2e6f0`. WCAG AA needs 4.5:1 for small text.

Rules: Midnight overrides are all scoped to `:root[data-theme='midnight']` so
Clean renders exactly as it always did; component-specific overrides sit at the
end of each CSS module under a "Midnight theme" comment. To add a theme: add it
to `src/lib/theme.ts`, add a token block, and test both existing themes.

## Type, logo and assets

- **Manrope** (display) and **DM Sans** (body), self-hosted as WOFF2 in
  `public/fonts/` with their licences. System fonts are the fallback.
- **Logo:** `public/logo.png` (Midnight header) and `public/logo-reverse.png`
  (Clean header). Supplied artwork, **left untouched**; CSS shows exactly one.
- Client logos in `public/images/clients/` (white variants in `white/`).

## Motion system

Built on GSAP 3.15 (ScrollTrigger, SplitText) and Lenis (smooth scroll).

| Piece                  | Where                                                             | Notes                                                                                                                                                    |
| ---------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Curtain-up headlines   | `curtain.tsx`; `start-scroll-motion.ts`                           | Words rise from behind masks on a spring (about 3.8% overshoot, 55 ms apart). Page headings are split on the server, section headings as they scroll in. |
| Two-way scroll reveals | `start-scroll-motion.ts`                                          | Content rises in reading down, drops in scrolling up, resets off-screen so it replays.                                                                   |
| Hero aurora            | `aurora-shader.tsx` (WebGL)                                       | Half resolution, 30 fps cap, only while visible; still sky for slow GPUs; keeps clear of small text in Clean.                                            |
| Halftone, silk threads | `halftone-field.tsx`, `silk-lines.tsx`                            | Hero depth; drifts with the pointer.                                                                                                                     |
| Delivery console       | `delivery-console.tsx`                                            | Tilts flat on scroll (`start-scroll-motion.ts`).                                                                                                         |
| Film aperture          | `hero-film.tsx`, `hero-film.module.css`, `start-scroll-motion.ts` | See below.                                                                                                                                               |
| Manifesto dial         | `signature-dial.tsx`, `manifesto.tsx`                             | Desktop only.                                                                                                                                            |
| Magnet lines           | `magnet-field.tsx`                                                | Field notes section; draws only while something moves.                                                                                                   |
| Custom cursor          | `cursor-signal.tsx`                                               | Dot + spring ring; labelled "Explore" / "View" over cards; off on touch and reduced motion.                                                              |
| Back to top            | `back-to-top.tsx`, `lib/scroll-to-top.ts`                         | Long eased glide; focus moves to the logo.                                                                                                               |
| Hero and card art      | `hero-art.tsx`, `hero-aurora.tsx`, `signature.css`                | Line art per page (waves, converge, route, resolve, skyline, threads).                                                                                   |
| Work handoff           | `project-handoff.tsx`                                             | Three stations; click steps; plays once while visible; whole route lit with reduced motion.                                                              |
| Lite mode              | `motion-governor.tsx`                                             | See below.                                                                                                                                               |

### The film aperture (why it works this way)

`<section data-film>` is 300vh tall with a sticky stage. Two CSS values, set
from scroll position, drive everything: `--reveal` (0→1, the words part and a
capsule opens) and `--grow` (0→1, the capsule opens to a near-full frame and
the words rejoin). The scene is **symmetric**: closed at both ends of the
runway, open in the middle, so scrolling either way shows the line first and
the film opens out of it. The video plays only while some of it shows
(`data-showing`), starts its story once the frame widens (`data-opening`), and
restarts from its first shot after it has been fully hidden. Tall screens (aspect
ratio ≤ 1) get the 9:16 file. Reduced motion shows the open frame with the
poster.

### Lite mode

About a second after load, `motion-governor.tsx` measures real frame rate for
1.5 s; below about 20 fps it sets `<html data-lite>`. Decorative paint then
settles (dot ripple, aurora, threads, header blur, "live" ping) while scroll
motion, the cursor and every interaction stay. This protects slow machines and
small or background browser panes (which throttle to 1–3 fps and would
otherwise trip it).

## Accessibility decisions

- Everything decorative is `aria-hidden`; content and tab order are unchanged.
- Keyboard: skip link, visible focus, the expertise menu restores focus on
  Escape, nothing holding focus is hidden by a reveal.
- Reduced motion: still film frame, no scroll stage, no cursor, shown handoff.
- Forms: each field has a real `<label>`; the helper text is linked as the
  field's accessible description, with any error appended.
- Text over the film is checked against every frame ([05](05-instruments-film.md)).
- Not yet done: a full assistive-technology audit and physical-device testing
  ([08](08-kt-guide.md)).

## Where the design record lives

| File                                                 | Covers                                                             |
| ---------------------------------------------------- | ------------------------------------------------------------------ |
| `design/signature-motion.md`                         | Themes, curtain, hero, film, Clean parity, rounds 1–5 (read first) |
| `design/match-cut-film/README.md`                    | The Instruments film: cut list, sources, build steps               |
| `design/kelder-clean.md`                             | The Clean layout                                                   |
| `design/brand-immersive.md`, `premium-experience.md` | Earlier visual and motion layers                                   |
| `design/architecture-review-2026-11-23.md`           | Takeover review and recommendations                                |
| `design/motion-verification.md`                      | How motion is verified frame by frame                              |
| `design/release-readiness.md`                        | What is done and what still needs owner input                      |
| `design/hosting-migration.md`                        | Moving from ChatGPT Sites to Vercel                                |
| `design/glassdoor-source-notes.md`                   | Provenance of the review excerpts                                  |
