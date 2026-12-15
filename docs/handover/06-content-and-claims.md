# Content and claims

The site is shown to prospective customers, so every statement needs a source.
This page lists what is verified, what is illustrative, and what still needs a
named owner's approval. The rule from `CONTRIBUTING.md` stands: **do not add
client names, testimonials, ratings, metrics or office details without a
verifiable source.**

## Verified or sourced

| Content                                                      | Source                                                                                                   |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| Office addresses, figures, clients, partners, certifications | `src/data/company.ts`, from the company profile deck (see below)                                         |
| Service names, areas and structure                           | The original Lakshya site, carried over                                                                  |
| Contact e-mail addresses                                     | Business and HR addresses supplied by the company                                                        |
| The ERP delivery for cable manufacturing                     | Published on the original site (the only fact in the Work manufacturing story)                           |
| Review excerpts and rating (Careers)                         | A dated manual snapshot with links; see `design/glassdoor-source-notes.md`. Refresh before public launch |
| Fonts                                                        | Self-hosted; licences in `public/fonts/`                                                                 |
| The Instruments film images                                  | Public domain or CC0, each with a recorded source and licence (see [05](05-instruments-film.md))         |

## Company profile deck (signature branch)

Management asked for the site to carry the company profile deck ("Lakshya
Software Technologies", 16 pages, September 2026). The deck wins where the
earlier site disagreed. `tests/company-profile.spec.ts` checks the facts page by
page.

| Deck page                 | On the site                                                       |
| ------------------------- | ----------------------------------------------------------------- |
| 1 Cover                   | Home hero (Corporate, the default theme), Industries > Healthcare |
| 2 Company overview        | Home > Company profile, Company                                   |
| 3 Why Lakshya             | Why Lakshya > Technology and talent                               |
| 4 Capability portfolio    | Expertise                                                         |
| 5 Healthcare alignment    | Industries > Healthcare technology                                |
| 6 Engineering talent      | Expertise > AI & Data Engineering                                 |
| 7 Focus sectors           | Industries                                                        |
| 8 Workforce highlights    | Why Lakshya                                                       |
| 9 USP                     | Why Lakshya > What sets Lakshya apart                             |
| 10-13 Use cases 1-4       | Work > Case studies, linked from Home                             |
| 14 Clients & testimonials | Home > Top clients, Work > Clients & testimonials                 |
| 15 Partners, memberships  | Company > Partners, memberships & certifications                  |
| 16 Global offices         | Contact, footer (headquarters and countries)                      |

Replaced on 2026-12-15 because the deck says otherwise: "350+ projects" (now 350+
professionals), "99% client satisfaction" and "10+ years" (not in the deck), the
Serenity Square address (now Rohini Layout Road), and the earlier client strip
(Metso, Allstate, PayPal, Qualcomm, Broadcom, Deloitte, Synopsys).

Raise with management: ISO/TC 260 is the ISO committee for human resource
management, not a certifiable standard, so "4 ISO certifications" can be
challenged. The deck is the healthcare edition of the profile, so its cover line
("for Next-Generation Healthcare") speaks to one sector.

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

| Item                                                                                        | Why                                                                                                                      |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| **Figures with no source in the deck** ("Established 2015", "8 connected practices")        | 2015 comes from the earlier lakshya-soft.com site; 8 is the number of service pages. Confirm or remove.                  |
| **Client, partner and membership logos; named testimonials**                                | Taken from the deck. Confirm each organization and person agreed to appear on a public website.                          |
| **Case studies** (workflow automation, healthcare monitoring)                               | Marked "case study forthcoming". Replace only with approved stories.                                                     |
| **New copy** (homepage, service and industry descriptions, page introductions, form labels) | Supplied during a design review; marketing should approve before launch.                                                 |
| **Open vacancies and applications**                                                         | Careers lists none; HR owns openings and any ATS integration.                                                            |
| **Other stock footage**                                                                     | Industry cards, Company, Why Lakshya and Careers use stock videos labelled "Stock footage". Replace or confirm licences. |
| **Privacy policy copy**                                                                     | Needs legal approval based on what is actually collected (currently nothing is stored server-side).                      |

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
