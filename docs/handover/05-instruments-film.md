# The Instruments film

The homepage film behind "Technology, with purpose." A 14.5 s, silent, looping,
**22-shot match-cut film** built only from public-domain or CC0 images. This
page is the working guide; the cut list and the full source table (every image,
link and licence) are in
[`design/match-cut-film/README.md`](../../design/match-cut-film/README.md) and
`sources.json`.

## What it is

Every shot is matched on **one circle at the centre of the frame**. At each cut
the outgoing and incoming circles have the same size and place, so the shape
carries through while the subject changes: an astrolabe (1462) → flywheel →
lighthouse lens → 1942 engine mechanic → lunar rover wheel → Van de Graaff
spark → reactor in Cherenkov light → bubble-chamber tracks → quantum computer →
silicon disc → petri dish → DNA → neuron → Lover's Eye locket → mandala → crowd
→ mine → Sun → Moon → black hole → Earth → Hyderabad inside its ring road →
back to the astrolabe. Cuts run every 0.4–0.6 s in the middle; the opening, the
engine reveal, the black hole, the Earth and Hyderabad are held longer.

Why this approach: an earlier film rendered from code looked computer-generated.
Real archival photographs, cut fast, read as human. (The style follows
Anthropic's "Keep thinking" films: real photographs of people and the things
they made, edited fast, no CGI.)

## The rules

- **Public domain or CC0 only**, from the allowed libraries: Wikimedia Commons,
  Europeana, Internet Archive, Library of Congress, Smithsonian Open Access,
  Rijksmuseum, The Met, NYPL, NASA Image Library, National Gallery of Art.
  (Currently used: The Met, Smithsonian, Library of Congress via Wikimedia
  Commons, NASA, Wikimedia Commons.)
- Nothing generated, traced or invented. Every image has a recorded source link
  and licence in `sources.json`.
- Leave out anything credited to a partner or contractor (ESA, ISRO, university
  labs, JPL) or where the licence is unclear.
- The film is labelled on the page with a short credit line; keep it truthful
  when shots change.
- Text over the film must pass contrast on **every frame**, and the film must
  not flash (see Checks).

## Files

```text
design/match-cut-film/
  sources.json   The edit decision list: shots, order, frames, radius, ease,
                 spin, mask, exposure, source, circle and credit
  prep.mjs       Fetches each original, verifies size, prepares a working copy
  render.cjs     Draws every frame in headless Chromium; encodes with ffmpeg
  film.js        The WebGL2 renderer and the grade
  README.md      Cut list, sources and licences, build notes
  tools/         circle.mjs (fit the circle), edges.mjs, commons/met/nasa.mjs
                 (search libraries), originals.mjs, pick.mjs, sheet.sh
  checks/        scan.cjs, flash.cjs, contrast.cjs
public/instruments.mp4 / .webp           1920x1080 film and poster
public/instruments-portrait.mp4 / .webp  1080x1920 phone film and poster
```

## Rebuild it from scratch

Needs: Node, the project's Playwright Chromium (`pnpm exec playwright install
chromium`), a GPU (WebGL2), and an ffmpeg build with libx264 and libwebp. Put
the downloaded originals in a cache folder **outside the repository**.

```sh
cd design/match-cut-film
node prep.mjs   --cache <cache> --ffmpeg <ffmpeg>
node render.cjs frames --framing wide --cache <cache> --out <frames> --ffmpeg <ffmpeg>
node render.cjs frames --framing tall --cache <cache> --out <frames> --ffmpeg <ffmpeg>
node checks/scan.cjs     <ffmpeg> <frames> wide      # and: tall
node checks/flash.cjs    <ffmpeg> <frames> wide      # and: tall
node checks/contrast.cjs <ffmpeg> <frames>
node render.cjs encode --framing wide --out <frames> --ffmpeg <ffmpeg> --crf 24
node render.cjs encode --framing tall --out <frames> --ffmpeg <ffmpeg> --crf 24
```

`prep.mjs` downloads from each library and refuses a Met object not marked
public domain and a Commons file whose licence is not public domain or CC0. It
then checks each image's size against `sources.json` (the circle is in that
image's pixels). A full render takes a few minutes. `render.cjs frames` skips
frames already on disk, so an interrupted run carries on.

## Change a shot (the common job)

1. Choose an image. Search with `tools/commons.mjs`, `met.mjs`, `nasa.mjs`;
   look at the results with `tools/sheet.sh`; confirm the licence and credit.
2. Download the original; fit the circle with
   `tools/circle.mjs <ffmpeg> <image> <cx> <cy> <r> <slack> <overlay.png>` (the
   hint is a fraction of the image; it writes an overlay so you can check the
   fit by eye). For objects without a circle, use a circular **iris** mask.
3. Add or edit the shot in `sources.json` (size, circle, credit, radius, ease,
   mask) and rerun `prep.mjs`.
4. Render stills first: `node render.cjs stills --framing wide --frames 36,94
--cache <cache> --out <dir> --samples 4`.
5. Render, run the checks, encode, copy the files to `public/`, run the tests.

Shot fields: `frames` (length), `radius` `[first, last]` as a fraction of the
frame's shorter side (the first radius of a shot must equal the previous shot's
last, which is what makes the match), `ease` (`linear`, `out`, `inOut`), `spin`
(degrees), `mask` (`iris` with `edge`, `feather`, `fade`; either `edge` or
`feather` may be `[first, last]` to open or close the iris), `exposure` (a trim).

## Checks (all must pass before you ship a new cut)

| Check          | Script                | Rule                                                                  |
| -------------- | --------------------- | --------------------------------------------------------------------- |
| Corrupt frames | `checks/scan.cjs`     | No black, white or jumping frames (a failing GPU can hand these back) |
| Flashing       | `checks/flash.cjs`    | At most 3 general flashes in any second (WCAG 2.3.1)                  |
| Text contrast  | `checks/contrast.cjs` | Headline ≥ 3:1, caption ≥ 4.5:1 on every second frame, both cuts      |

If contrast fails on a shot, lower that shot's `exposure` in `sources.json` and
re-render only its frames. The text rectangles in `contrast.cjs` come from the
live layout; update them if you change the layout or the shade.

## Gotchas

- **One renderer at a time.** Two renderers sharing the GPU make the driver
  reset it (WebGL "context lost"), and a failing GPU can hand back black or
  white frames without an error. Always pass `--ffmpeg` to `frames` so each
  saved frame is checked; stop any stray renderer (check running Node and
  `chrome-headless-shell` processes) before restarting.
- Keep the in-app browser pane off animated pages while rendering on an
  integrated GPU.
- Wikimedia rate-limits downloads (HTTP 429) after a burst; wait a few minutes
  and fetch the remaining files slowly.
- `loc.gov` sits behind a bot challenge; use the Library of Congress items
  mirrored on Wikimedia Commons, or Smithsonian/NASA, instead.
- The Smithsonian image service needs no key; its search API does.
- The tall cut's circles are drawn at 80% of the wide cut's size so they sit
  inside a phone's width.

## How the page uses it

`src/components/hero-film.tsx` picks `/instruments.mp4` or
`/instruments-portrait.mp4` (aspect ratio ≤ 1), shows the matching `.webp`
poster, holds on the first shot while the capsule is narrow, starts when the
frame widens, and resets when fully hidden. Update the credit line in that file
and the matching test in `tests/signature.spec.ts` whenever the sources change.

## Ideas not done

- Public-domain **video** (for example NASA footage) between stills.
- Larger originals for the two softest shots (the petri dish and Cajal's neuron).
- Candidates from Europeana, the Internet Archive, Rijksmuseum, NYPL and the
  National Gallery of Art (not yet used).
