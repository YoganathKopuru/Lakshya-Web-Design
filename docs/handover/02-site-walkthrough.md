# Site walkthrough

A page-by-page tour of the **latest version** (`design/instruments-film`, port
3014), then the differences from the earlier version (port 3012). Page order
follows the navigation. Headings quoted here are the real ones in the build.

Site map: Home · Expertise (8 service pages) · Work · Industries · Company ·
Why Lakshya · Careers · Contact. The header also holds the **theme switcher**
(Midnight / Clean) and a "Let's talk" button.

## Home (`/`)

1. **Hero.** "Software, AI & engineering." A living aurora, a pulsing halftone
   screen and silk threads. Badge with the live Hyderabad time. Two actions:
   _Discuss your project_ (Contact) and _Explore our work_ (Work). Below, the
   **delivery console** tilts flat as you scroll to it (three practice tabs
   change which stage of the seven-stage journey is highlighted).
2. **Film.** "Technology, with purpose." Scrolling parts the words around a
   capsule of film; it opens into a near-full frame, holds with its caption
   ("People have always built instruments to understand their world. We still
   do."), then closes back into the line. It plays in both scroll directions.
   The film is **Instruments** (see [05](05-instruments-film.md)). The small
   credit names its public-domain sources.
3. **Manifesto.** "We bring software, AI and engineering together…" lights up
   word by word; a three-arc dial closes into a ring. Facts: established 2015,
   8 practices, Hyderabad.
4. **Expertise.** "Start with the part that needs attention." Eight cards, one
   per service, each linking to its page; hovering opens a small concept
   scene.
5. **Connections.** "Connections that move ideas forward." A logo band, with a
   line saying the logos are organizations featured on the original Lakshya
   client showcase (see [06](06-content-and-claims.md)).
6. **AI.** "Where could AI help your team today?" Three stage cards (Retrieve,
   Extract, Review) walking one example support request.
7. **Field notes.** "Where engineering meets daily work." Three cards to the
   delivery areas on Work, over a magnet-lines field that follows the pointer.
8. **Approach.** "How a project takes shape." Seven expandable stages
   (Understand → Support), then a "bigger picture" metrics panel.
9. **Careers invitation.** "What do you like solving?"
10. **Closing contact** (on every page). "Where is work getting stuck?" with
    the enquiry route and e-mail.
11. **Footer** with back-to-top, address and links.

## Expertise (`/services/`) and the eight service pages

The index lists the eight cards. Each service page (`/services/<slug>/`) has:

- a hero with a small animated diagram for that service,
- **"The first question"**: a question unique to that service (for example, for
  Embedded Systems & IoT: "Where does the device lose contact with the
  application?"; for Cloud & DevOps: "Which step makes a release risky today?"),
  with the service's detail and four areas,
- **"Where to go next"**: one lead destination that names where it leads, plus
  two related services,
- the closing contact section.

Slugs: `ai-data`, `software-engineering`, `enterprise-platforms`,
`cloud-devops`, `semiconductor-vlsi`, `embedded-iot`,
`quality-managed-services` (adds a quality-standards section),
`talent-solutions`. Their text, questions and links all live in
`src/data/content.ts`.

## Work (`/work/`)

- Hero: "Real challenges. Purposeful technology." with line art of tangled
  lines resolving into clean paths.
- **Manufacturing story** (first): "Connecting the manufacturing floor to the
  business." An interactive redrawn handoff (a run finishes on the line → it is
  recorded once → stock and planning follow) with three steps you can click, and
  four facts. **Only "an ERP implementation for cable manufacturing operations"
  is a published fact.** The handoff and what an operator can do are labelled
  _Illustrative_, the diagram says it is not a client screen, and there are no
  performance figures. It needs the project team's approval before it is
  presented as a real client story ([06](06-content-and-claims.md)).
- Two more delivery areas (workflow automation, healthcare monitoring), each
  marked as a project area with a case study forthcoming.
- "More delivery areas" note and a contact link.

## Industries (`/industries/`)

Hero line art of an industrial skyline, then four cards with looping video:
Manufacturing, Healthcare, Public sector, Enterprise & business services. Each
card links to the service page it names (for example "Explore enterprise
platforms").

## Company, Why Lakshya, Careers

- **Company** (`/company/`): "Human ingenuity. Technical possibility." Values
  (Understand first, Build together, Keep evolving) and a people story.
- **Why Lakshya** (`/why-lakshya/`): "Different starting points. Shared
  possibility." Four routes (clients, students, experienced professionals,
  partners) and a people story.
- **Careers** (`/careers/`): "Bring your curiosity. Build what's next." Openings
  are not listed; applicants are sent to HR by e-mail. Three-step hiring path,
  employee-voices excerpts (a dated snapshot of public reviews, with sources).

## Contact (`/contact/`)

"Good things start with a conversation." Business and careers contacts, the
**enquiry form** ("Start your enquiry."), and a map of the Madhapur office.
The form has five fields, each with a label and a helper line; the button is
**Preview my enquiry**. It builds an e-mail draft the visitor reviews and opens
in their mail app, or copies. **Nothing is sent to a server.**

## Things that run on every page

Curtain-up headlines, two-way scroll reveals, the custom cursor (a dot and a
ring; touch and reduced-motion keep the system cursor), the back-to-top button,
and the theme switcher. See [03](03-design-and-motion.md).

## Differences between the two versions

| Area                      | signature-dev (3012, `12a536b`)                           | instruments-dev (3014)                                                                  |
| ------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Home film                 | Stock-footage montage, "Stock footage" credit             | "Instruments", a 14.5 s match-cut film of public-domain images, with a source credit    |
| Film caption              | "Built around people. Powered by technology."             | "People have always built instruments to understand their world. We still do."          |
| Hero actions              | Discuss your project · Explore expertise                  | Discuss your project · Explore our work                                                 |
| Homepage copy             | Original                                                  | New copy for hero, expertise, AI, field notes, approach, careers and closing sections   |
| Service pages             | Same closing heading on all eight; three shared links     | A unique first question, a named next destination and two related services on each page |
| Service descriptions      | Original                                                  | New card descriptions for all eight services and the four industries                    |
| Industries and Work links | "Explore relevant services" / "Explore related expertise" | Name the page they open ("Explore enterprise platforms")                                |
| Work page                 | Three rows with a "forthcoming" tag                       | Manufacturing story with the redrawn handoff, illustrative labels and no figures        |
| Enquiry form              | "Your name", "Prepare enquiry"                            | Labelled fields with helper text, "Preview my enquiry", "Review your email draft"       |
| Page introductions        | Original                                                  | New introductions for Work, Company, Why Lakshya, Careers, Contact                      |
| Automated tests           | 112 pass, 4 skipped                                       | 132 pass, 4 skipped                                                                     |

## A ten-minute demo script

1. Open the home page; let the hero settle, scroll to the console (it tilts flat).
2. Scroll into the film: the capsule, the opening, the caption, then back up.
3. Open **Expertise → Embedded Systems & IoT**; read the first question and the
   "next" link; follow it.
4. Open **Work**; click through the three steps of the handoff; point out the
   _Illustrative_ labels.
5. Switch the theme to **Clean** and back (the colours wash in as a circle).
6. Open **Contact**; fill the form with test data and press _Preview my
   enquiry_. No real message is sent.
7. Resize to a phone width: the film switches to its 9:16 cut and the header
   becomes a menu.
