# Content and claims

The site is shown to prospective customers, so every statement needs a source.
This page lists what is verified, what is illustrative, and what still needs a
named owner's approval. The rule from `CONTRIBUTING.md` stands: **do not add
client names, testimonials, ratings, metrics or office details without a
verifiable source.**

## Verified or sourced

| Content                                  | Source                                                                                                   |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Office name, address, map, coordinates   | `src/data/content.ts` (confirmed with the company)                                                       |
| Service names, areas and structure       | The original Lakshya site, carried over                                                                  |
| Contact e-mail addresses                 | Business and HR addresses supplied by the company                                                        |
| The ERP delivery for cable manufacturing | Published on the original site (the only fact in the Work manufacturing story)                           |
| Review excerpts and rating (Careers)     | A dated manual snapshot with links; see `design/glassdoor-source-notes.md`. Refresh before public launch |
| Fonts                                    | Self-hosted; licences in `public/fonts/`                                                                 |
| The Instruments film images              | Public domain or CC0, each with a recorded source and licence (see [05](05-instruments-film.md))         |

## Illustrative (labelled as such on the page)

- **Work: the manufacturing handoff.** The redrawn flow (a run finishes → one
  production entry → stock and planning follow) and "what the operator can do"
  are _illustrative_ and marked with an "Illustrative" chip; the diagram says it
  is not a client screen and holds no client data; the page says no performance
  figures are published.
  **Action for the project team:** confirm or correct the real handoff, the
  systems involved, what Lakshya built, and what the operator can now do. Only
  then remove the labels and replace the diagram with an approved redrawn
  workflow or an anonymized interface detail. Publish a performance figure only
  if the team can substantiate it.
- **Service diagrams and the AI example** are explanatory concepts, labelled
  "concept", not live system data or performance claims.
- The film is labelled with its public-domain sources; it does not depict a
  Lakshya project.

## Needs confirmation before public launch

| Item                                                                                        | Why                                                                                                                                                |
| ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Headline figures** (350+ projects, 99% client satisfaction, 10+ years, since 2015)        | Flagged in `design/architecture-review-2026-11-23.md`: shown without a published source. Verify or remove.                                         |
| **Client logos**                                                                            | Shown under "organizations featured on the original Lakshya client showcase". Confirm permission, and the Synopsys logo approval is still pending. |
| **Case studies** (workflow automation, healthcare monitoring)                               | Marked "case study forthcoming". Replace only with approved stories.                                                                               |
| **New copy** (homepage, service and industry descriptions, page introductions, form labels) | Supplied during a design review; marketing should approve before launch.                                                                           |
| **Open vacancies and applications**                                                         | Careers lists none; HR owns openings and any ATS integration.                                                                                      |
| **Other stock footage**                                                                     | Industry cards, Company, Why Lakshya and Careers use stock videos labelled "Stock footage". Replace or confirm licences.                           |
| **Privacy policy copy**                                                                     | Needs legal approval based on what is actually collected (currently nothing is stored server-side).                                                |

## Owners to assign (from `design/release-readiness.md`)

- **Marketing:** approved service capabilities and publishable case studies;
  review freshness.
- **HR:** vacancies, ATS contract.
- **Operations:** contact details, review refreshes, and (if a server enquiry
  endpoint is wanted) the mail provider, secrets, retention and hosting runtime.
- **Privacy/legal:** policy copy.
- **Domain/SEO:** the approved HTTPS domain and the decision to allow indexing
  (`SITE_URL`, `SITE_INDEXABLE=true`).

## Writing rules for new copy

- Say what the thing does for a person who runs a plant, a ward, a payroll or a
  release. Prefer a concrete question to a slogan.
- No invented numbers, names, logos, quotes or screens. If a visual is a
  picture of an idea, label it ("concept", "illustrative").
- Every page has one clear next step, and link text names where it leads.
