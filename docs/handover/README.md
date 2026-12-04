# Handover: Lakshya website

Everything a colleague needs to run, understand, change, test and ship this
project. Read the files in order; each one stands alone if you only need one
topic.

| #   | File                                                             | Read it to…                                                         |
| --- | ---------------------------------------------------------------- | ------------------------------------------------------------------- |
| 1   | [01-two-servers.md](01-two-servers.md)                           | Run both versions side by side (ports 3012 and 3014)                |
| 2   | [02-site-walkthrough.md](02-site-walkthrough.md)                 | Tour every page, and the differences between the two versions       |
| 3   | [03-design-and-motion.md](03-design-and-motion.md)               | Understand the look, themes, tokens and the motion system           |
| 4   | [04-architecture.md](04-architecture.md)                         | Find your way around the code, data, build and headers              |
| 5   | [05-instruments-film.md](05-instruments-film.md)                 | Rebuild or change the homepage match-cut film                       |
| 6   | [06-content-and-claims.md](06-content-and-claims.md)             | Know what is verified, what is illustrative and what needs sign-off |
| 7   | [07-testing-release-rollback.md](07-testing-release-rollback.md) | Test, deploy to Vercel, and roll back                               |
| 8   | [08-kt-guide.md](08-kt-guide.md)                                 | Run the knowledge-transfer session; FAQ, decisions, backlog         |

## The project in one paragraph

A static company website for Lakshya Software Technologies (Hyderabad):
Next.js 15 (App Router, static export), React 19, TypeScript, GSAP and Lenis for
motion. It has two colour themes (Midnight by default, Clean), a scroll-driven
hero film, eight data-driven service pages, a Work page with a manufacturing
story, industries, company, careers and a contact form that prepares an email
draft (nothing is sent to a server).

## The two versions

| Server          | Port | Branch                    | Commit           | What it is                                                                                      |
| --------------- | ---- | ------------------------- | ---------------- | ----------------------------------------------------------------------------------------------- |
| signature-dev   | 3012 | `design/signature-motion` | `12a536b`        | The earlier design review version: stock-footage hero film, original copy.                      |
| instruments-dev | 3014 | `design/instruments-film` | `ce3e026` + docs | The latest: the "Instruments" match-cut film, new copy, service paths, Work story, form labels. |

`main` is **production**. Neither branch is merged into it. Do not merge
without the project owner's approval (see
[07](07-testing-release-rollback.md)).

A temporary public preview of the latest version is at
https://lakshya-signature-preview.vercel.app (deployed by hand from the
instruments build; it can be deleted at any time).

## Five-minute start

```sh
git clone https://github.com/YoganathKopuru/Lakshya-Web-Design.git
cd Lakshya-Web-Design
git checkout design/instruments-film
pnpm install --frozen-lockfile
pnpm dev --port 3014
```

Needs Node.js 24.22.1 (`.nvmrc`) and pnpm 11.25.0. For the second server and
the full details, see [01-two-servers.md](01-two-servers.md).

## Other documents already in the repo

`README.md`, `CONTRIBUTING.md`, and the dated design notes in `design/`
(`signature-motion.md` is the most important: it records every round of design
work, with what changed and why).
