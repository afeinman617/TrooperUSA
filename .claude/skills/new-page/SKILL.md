---
name: new-page
description: Scaffold a new page / route in the project's framework conventions. Use when the user says "add an about page", "new route for pricing", "create a contact page".
---

# /new-page

## Steps

1. Detect the framework and routing style from the file tree — Next.js app router (`app/<route>/page.tsx`), Next pages router (`pages/<route>.tsx`), Vite + React Router, plain multi-page HTML, etc.
2. Create the page file in the right location, mirroring an existing page in the project: same layout wrapper, same imports, same styling approach (CSS modules / Tailwind / plain CSS).
3. If routes or nav are declared centrally (a router config, a nav component), add the new page there.
4. Keep the content a minimal real stub — heading + a line of placeholder copy — not lorem-ipsum walls.
5. Report the file created and the URL it serves at.
