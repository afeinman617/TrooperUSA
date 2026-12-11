# CLAUDE.md — trooper-usa-v3

Project-specific instructions for this website project. Global rules live in Claude HOME's `CLAUDE.md`; do not duplicate them here.

## Type

Website / web application.

## Layout

Starts minimal on purpose. Add framework structure only after a framework is chosen, then follow that framework's conventions.

| Path | Contents |
|------|----------|
| `reference/` | Logos, screenshots, inspiration, design references, supplied assets, mockups — all project-specific. |
| `site/` | The website (`index.html`, `css/`, `js/`). |
| `scripts/` | `build-site.mjs` + `site-pages.mjs` (page generator: layout + content) and asset build scripts (`build-hero-video.py`: rebuilds the hero video from the original; needs `imageio-ffmpeg`). |
| `temp/` | Scratch and experiments. |

## Rules

- **Piece by piece:** build only the piece the user asks for. Do not add sections, pages or content ahead of the request.
- Site lives in `site/` (static HTML/CSS/JS). Run with `npx serve site -l 5532`.
- **All `site/*.html` are generated**: edit `scripts/build-site.mjs` (layout, nav, footer) or `scripts/site-pages.mjs` (page content), then run `node scripts/build-site.mjs`. Never hand-edit the generated HTML.
- Page content must come from PROJECT.md "Confirmed Information" (reworded). No invented stats, clients, testimonials or claims.

- Do not install a framework or packages until one is selected. Then use that framework's standard tooling; don't add packages that aren't needed.
- Keep project-specific assets (logos, customer files, mockups) inside this project — not in Claude HOME or `Shared/`.
- Never store passwords, API keys, or credentials in `README.md` or `PROJECT.md`. Use `.env` files (git-ignored) and document only variable names.

## PROJECT.md should track

purpose, audience, design direction, pages, framework, dependencies, architecture decisions, external services, current status, current problems, next tasks.

## README.md should track

setup instructions, dev command, build command, important environment notes.
