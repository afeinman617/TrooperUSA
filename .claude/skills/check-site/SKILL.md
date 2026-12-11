---
name: check-site
description: Quality pass on a website project — lint, typecheck, broken internal links, basic responsive / viewport checks. Read-only report. Use when the user says "check the site", "any errors?", "is it responsive?".
---

# /check-site

Run what applies and report findings by category, worst first. **No fixes unless asked.**

1. **Lint / typecheck** — run the project's `lint` and `typecheck`/`tsc` scripts if present.
2. **Broken references** — scan source (and the build output if present) for internal links and asset paths (`href`, `src`, `import`) that don't resolve on disk.
3. **Responsive basics** — check every page has a `<meta name="viewport">`; flag fixed pixel widths on top-level containers, horizontal-overflow smells, images without `max-width`.
4. **Live check** — in ONE pass, not a per-page loop:
   - Start a static server once (`npx serve <site-dir> -l 5173`, background) or the project's dev server. Wait for it to report ready.
   - Screenshot with a direct Playwright script — **not** `agent-browser` (unreliable here). One-time: `npx playwright install chromium`. Script loops every page × {390, 1280} px → PNGs in `temp/`, then exits. Point it at `http://localhost:5173/...`, never `file://`.
   - Read the PNGs at both widths; note layout breakage.
   - Stop the server. If Playwright won't install, fall back to opening the URL in a real browser rather than fighting the tooling.

Report: category → issues with `file:line`. End with the count by severity.
