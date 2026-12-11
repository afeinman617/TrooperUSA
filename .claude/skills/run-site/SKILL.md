---
name: run-site
description: Start the project's dev server and hand back the local URL. Use when the user says "run the site", "start the dev server", "let me see it locally".
---

# /run-site

## Steps

1. Detect the package manager from the lockfile: `package-lock.json` → npm, `pnpm-lock.yaml` → pnpm, `yarn.lock` → yarn, `bun.lockb` → bun.
2. Read `package.json` for the dev script (`dev`, else `start`, else `serve`).
3. If there's no `node_modules/`, install first.
4. Start the dev command **in the background**. Wait for it to print a local URL.
5. Report `http://localhost:<port>` and how to stop it (which background task / Ctrl+C).

## No build tooling?

If it's a plain static site (no `package.json`), serve the folder: `npx serve` (or `python -m http.server`) and report the URL.

## Node not installed

If `node` isn't available, say so — the user needs to install it (`winget install OpenJS.NodeJS.LTS`) before any website tooling works.
