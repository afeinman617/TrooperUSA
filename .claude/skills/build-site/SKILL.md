---
name: build-site
description: Run the production build and report where the output is and how big. Use when the user says "build the site", "make a production build".
---

# /build-site

## Steps

1. Detect the package manager (lockfile) and the `build` script in `package.json`.
2. Run it. Install dependencies first if `node_modules/` is missing.
3. On success: report the output directory (`dist/`, `build/`, `.next/`, `out/`), its total size, and the largest few assets.
4. On failure: surface the actual error, don't just say "build failed".

Suggest `/check-site` first if it hasn't been run this session.
