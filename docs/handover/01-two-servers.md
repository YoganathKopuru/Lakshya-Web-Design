# Running both servers

You can run the two versions side by side to compare them. They are two Git
**worktrees** of the same repository (two checkouts, one shared history), each
with its own `node_modules`, on its own port.

## Set up

```sh
# 1. Clone once and check out the latest version.
git clone https://github.com/YoganathKopuru/Lakshya-Web-Design.git
cd Lakshya-Web-Design
git checkout design/instruments-film
pnpm install --frozen-lockfile

# 2. Add the earlier version as a second worktree next to it.
git worktree add ../Lakshya-Web-Design-signature design/signature-motion
cd ../Lakshya-Web-Design-signature
pnpm install --frozen-lockfile
```

Requirements: Node.js 24.22.1 (see `.nvmrc`), pnpm 11.25.0. There are no
required environment variables or secrets.

## Start them

In two terminals:

```sh
# latest version, http://localhost:3014
cd Lakshya-Web-Design
pnpm dev --port 3014

# earlier version, http://localhost:3012
cd Lakshya-Web-Design-signature
pnpm dev --port 3012
```

`pnpm dev` runs `next dev --hostname 127.0.0.1`; the dev build goes to
`.next-dev`, so it never collides with the production build (`.next` / `out/`).

| URL                   | Shows                                        |
| --------------------- | -------------------------------------------- |
| http://localhost:3014 | Latest: Instruments film, new copy and paths |
| http://localhost:3012 | Earlier: stock-footage film, original copy   |

The first visit to each route compiles it (a few seconds); later visits are
instant.

## Claude Code / the desktop app

The original workspace used a `.claude/launch.json` (outside the repository)
that starts both servers from one folder. If you use it, this is the shape:

```json
{
  "version": "0.0.1",
  "configurations": [
    {
      "name": "signature-dev",
      "runtimeExecutable": "node",
      "runtimeArgs": [
        "frontend-signature/node_modules/next/dist/bin/next",
        "dev",
        "frontend-signature",
        "--hostname",
        "127.0.0.1",
        "--port",
        "3012"
      ],
      "port": 3012
    },
    {
      "name": "instruments-dev",
      "runtimeExecutable": "node",
      "runtimeArgs": [
        "frontend-instruments/node_modules/next/dist/bin/next",
        "dev",
        "frontend-instruments",
        "--hostname",
        "127.0.0.1",
        "--port",
        "3014"
      ],
      "port": 3014
    }
  ]
}
```

(The folder names `frontend-signature` and `frontend-instruments` are the
worktree folders on the original machine. Use your own.)

## Comparing the two

Open the same page on both and compare. The differences are listed in
[02-site-walkthrough.md](02-site-walkthrough.md#differences-between-the-two-versions).
The quickest ones to see: the film between "Technology," and "with purpose.",
the second hero button, the service pages' headings, and the Work page.

## Troubleshooting

| Symptom                                              | Cause and fix                                                                                                                         |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| A page is 404 or looks broken right after a build    | `pnpm build` and `pnpm dev` can share caches. Stop the dev server, delete `.next-dev`, start again.                                   |
| `next-env.d.ts` shows as modified in Git             | The dev server rewrites it. Run `git checkout -- next-env.d.ts` before committing; never commit that change.                          |
| "Port already in use"                                | Another server holds the port. Pick another with `--port`, or stop the other process.                                                 |
| Server crashes with module paths from another folder | A worktree was moved or deleted while its server ran. Stop it, re-run `pnpm install --frozen-lockfile`, start again.                  |
| Page is very slow in a small browser pane            | Heavy scenes throttle in background or small panes. The site then switches itself to "lite mode" (see 03). Use a real browser window. |
| Line-ending warnings on Windows                      | Working copies are CRLF (autocrlf). Run Prettier with `--end-of-line auto` locally; CI runs on Linux.                                 |

## Stopping and cleaning up

Stop each server with Ctrl+C. To remove the second worktree:
`git worktree remove ../Lakshya-Web-Design-signature` (its branch stays on
GitHub).
