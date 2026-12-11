# trooper-usa-v3

Third from-scratch design of the TrooperUSA pitch site, built piece by piece.

## Technology

Plain static HTML/CSS/JS (no build step).

## Setup

None. Node.js only for the local server.

## Develop locally

```
npx serve site -l 5532
```

Then open http://localhost:5532/

## Build

No build step; `site/` is served as-is.

## Environment notes

Configuration goes in `.env` (never committed). This file lists only variable names, never values.
