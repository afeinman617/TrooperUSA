# Project

TrooperUSA v3 (pitch/demo site)

# Goal

Third from-scratch design of the TrooperUSA pitch site: a redesigned website for the real janitorial-staffing business TrooperUSA, built to win the owner as a client. **Built piece by piece with the user**: only build the piece the user asks for, nothing ahead of it. v1 (`../trooper-usa`) and v2 (`../trooper-usa-v2`) stay separate, independent designs.

# Type

Website.

# Current Status

**Full site built (2026-10-22): 13 pages**, generated from one layout by `scripts/build-site.mjs` (content in `scripts/site-pages.mjs`). Home (hero video, mission, services cards, CTA) + Services: commercial-cleaning, pressure-washing, managed-staffing · industries (one page, a section per industry, nav links to #anchors) · Innovation: technology, operational-systems, service-quality · About: our-story, veteran-owned-values, staff-training, careers · get-a-quote (form + contact). Shared footer + CTA band on every page. QA: 552 internal links/anchors/assets resolve, no failed requests, no horizontal scroll at 390/1440, quote form validation works. Old-site → new mapping follows the plan in the 2026-10-21 conversation (22 old pages → 12).

Built so far: **the top header only**, restyled 2026-10-20 to the user's design system (`reference/design-system.md`). Since 2026-10-21 it is a **solid, full-width Midnight bar** (sticky) with the hero video starting directly **below** it. Tried and dropped the same day at the user's request: a rounded floating bar, and a translucent bar with the video running underneath. white-and-red logo, nav SERVICES ▾ · INDUSTRIES ▾ · INNOVATION ▾ · ABOUT ▾ centred on the page between the logo (left) and phone + Get a Quote (right), in Barlow Semi Condensed 16px/600/uppercase/0.06em, Charcoal dropdown panels, phone, red "Get a Quote" button, mobile menu. **Animated logo** (2026-10-21) from the user's Claude package: a flag waves inside the figure + TROOPER once on load and on each new hover/focus. **Hero video** (2026-10-21): background video directly below the nav bar, full 16:9 frame (uncropped), with the design-system §6 hero text: red-line eyebrow "Veteran-Owned · Facility Services & Managed Staffing", headline "Excellence in Every Operation.", supporting line, red "Explore Our Services →" + outline "Request a Quote" (links are placeholders `#`). **Mission section** (2026-10-21) directly below the hero on Off White: red-line "OUR MISSION" eyebrow, the company's mission statement in **exact wording** as a large Manrope quote, and three white pillar cards drawn from it (Dependable Service / Skilled, Retained Teams / Respect & Dignity). About → "Our Story" links to `#mission` until an About page exists. Shared `.eyebrow` style now in `site.css`. Nothing below the hero yet.

# Requirements

- **Public at https://fnmnventures.com** (user decision 2026-12-11: root of fnmnventures.com, fully public/indexed, after being told the site carries Trooper USA's real name, phone and address). Hosting: Netlify from this project's own Git repo (`https://github.com/afeinman617/TrooperUSA.git`, branch `main`; the folder is git-ignored by the Claude HOME repo) (`netlify.toml` publishes `site/`); DNS at Porkbun. Quote form = Netlify Forms (form name `quote`, honeypot `bot-field`); submissions land in the Netlify dashboard. Canonical/OG/sitemap URLs come from `SITE_URL` in `scripts/build-site.mjs`: change it there if the domain changes.
- Build only what the user asks for, one piece at a time.
- Content mirrors the real site's concepts, reworded (not verbatim).

# Audience

The owner of the real TrooperUSA business (the pitch target).

# Design Direction

**Follow `reference/design-system.md`** (user-supplied, 2026-10-20): "Modern Industrial Authority", ABM-style enterprise look, not patriotic. Palette and type are centralised as CSS variables at the top of `site/css/site.css` (Midnight #111827, Charcoal #252B35, Trooper Red #C41230, Off White #F3F5F7, white; Manrope headings, Inter body).

Deviations from the spec (deliberate):
- **Nav type + layout** (user requests 2026-10-21): items set in Barlow Semi Condensed (`--font-nav`) 16px, 600, uppercase, 0.06em tracking (dropdown items: same font, 500, normal case). Categories stay the spec's Services / Industries / Innovation / About (a HOME/SERVICES/ABOUT US/CAREERS/CONTACT set was tried and reverted the same day). Desktop (≥1024px) header is a 3-column grid `1fr auto 1fr` with the nav in a subgrid, so the menu sits at the true page centre whatever the logo/actions widths.
- **Nav hover/open text stays white**, not Trooper Red: red on Midnight is ~2.9:1 contrast, below the 4.5:1 needed for nav-size text. Red shows as the underline + chevron instead.
- **Phone number kept** in the header (not in the spec's nav list). Hidden below 1180px wide; shown in the mobile menu.
- **Header is sticky and solid**, so it takes its own space and nothing slides under it. (Lesson from the translucent version: a `backdrop-filter` on the header traps the fixed mobile menu inside the 72px bar. Put any future blur on a pseudo-element.)

# Pages

Built 2026-10-22 (see Current Status). Earlier note, kept for history: Nav mirrors the real site: Home, About Us, Industries, Our Services, Staff Training, Technology, Contact. No pages built yet; nav links are placeholders (`#`).

# Framework

Plain static HTML/CSS/JS, no build step. Run: `npx serve site -l 5532` from the project root.

# Dependencies

None. Google Fonts (Inter, Manrope, Barlow Semi Condensed) loaded from fonts.googleapis.com. `imageio-ffmpeg` (user Python) for `scripts/build-hero-video.py`.

# Architecture Decisions

- **Home "What We Do" section + cards** (2026-10-22, matched to the user's mockup image; replaced an earlier glow-card design with a rotating rim light). Each card: photo top (`.svc-card__media`, 210px, fading into the dark navy #0E1726 body), red circular icon badge overlapping the faded edge beside the title + description, divider, red check-circle list, solid red 6px-radius button with arrow. Cards run wider than the text column (`.svc-grid` = min(1380px, 100vw - 48px), centred); headline set on one line at up to 56px; faint mirrored greyscale building backdrop on the right (`.svc-section::before`). Photos: lobby (Commercial Cleaning), golden-hour entrance (Pressure Washing), uniform close-up (Managed Staffing; the mockup shows a group of workers, and no such photo exists yet). Dividers/buttons align across cards; stacks to one column under 900px. Compacted the same day (user: header + cards on one screen): photo strip 150px, 24px titles, 54px badges, 50px buttons, section padding 56/64, so eyebrow-to-card-bottom fits a 1366x768 laptop below the nav.
- **Page generator** (2026-10-22): every `site/*.html` (including `index.html`) is GENERATED. Edit the layout/nav/footer in `scripts/build-site.mjs` and page content in `scripts/site-pages.mjs`, then run `node scripts/build-site.mjs`. Never hand-edit the .html files (changes are overwritten). Output is plain static HTML, so the site still runs with no build step. Shared component CSS (page-hero, sections, cards, checklist, steps, stats, split, industries, leader, offices, certs, roles, CTA band, quote form, footer) lives in `site/css/site.css`.
- **Page header photos** are set inline on `.page-hero-photo` (an image path inside a CSS custom property resolves against `css/`, which 404'd; found + fixed 2026-10-22). Stills: `photo-lobby.jpg`, `photo-uniform.jpg`, `photo-pressure-walk.jpg` (extracted from the original hero video) + `photo-golden-entrance.jpg` (the user-supplied golden-hour photo, from v2). The shirt close-up (`photo-uniform.jpg`) is used only as an in-section image: as a header its lettering fights the title.
- **Hero video** (rebuilt 2026-10-21 to remove hard cuts): `site/assets/videos/hero-trooper.mp4` is built by `scripts/build-hero-video.py` from the **original** `Downloads/Trooper_Hero_Final.mp4` (1280x720, 24 fps, all 196 footage frames unique; v2's re-centred copy is no longer used: its time-varying crop added a sideways slide mid push-in and cost resolution). Recipe: footage only (0-8.1 s, before the fade to the logo card) → 0.5 s crossfade over the one hard cut at 2.85 s (lobby push-in → macro shirt logo; the logos line up, so it reads as one move) → end crossfades 0.8 s back into the start so the file **loops seamlessly** (last→first frame difference 1.8 vs ~12 for normal consecutive frames). Optional step 4 (`--closeup-shade`) bakes that wash into the close-up only; it is OFF because the CSS already applies it everywhere. Result 6.8 s, ~3 MB, H.264 CRF 21, faststart. The page uses the native `loop` attribute; `js/hero.js` only pauses it for reduced motion. Poster = the new first frame. Needs ffmpeg: `pip install --user imageio-ffmpeg` (installed 2026-10-21; the Playwright-bundled ffmpeg cannot decode MP4).
  `.hero` uses `aspect-ratio: 16/9` (the video's own shape, user request 2026-10-21) so the frame fills the hero directly below the nav. **Shifted right** (`--hero-shift: 18%`, user request 2026-10-21) so the worker sits clear of the headline: the right 18% of the frame slides out of view and the video's left edge is feathered (`mask-image`) into a black gap that sits under the dark tint; no shift under 820px (text stacks below there, full frame shown). Reduced motion: the video stays visible but paused (no CSS poster any more); its height follows the screen width (810px at 1440 wide, 220px on a 390px phone), so it may run past or stop short of the first screen. Layers (2026-10-21, user asked for a more cohesive hero): video (`filter: saturate(.82) contrast(1.05)`) → **brand grade** (`.hero-grade`, #1C3166 soft-light at 55%, pulls the sunset toward navy) → **black left-to-right fade**, two layers (2026-10-21: soft 85%→5% fade + a deep 70% wash holding across the left 46% and easing out by 86%, added so the headline stays readable over the white shirt-lettering close-up; the user liked how far it reached and asked for it throughout the whole video, so it lives in CSS rather than baked into the file) → **bottom blend** (`.hero-blend`, bottom 14% melts into `--hero-blend-to` = Off White, matching the mission section below; `.mission` overlaps the hero by 2px to hide a sub-pixel hairline where the video layer rounds 1px past the fade) → text. **Under 820px wide** the 16:9 strip is too short for the text, so `.hero-content` stacks below the video on Midnight and the video blends into Midnight. Shared `.btn` / `.btn-primary` / `.btn-outline-light` button styles now live in `site.css`. Poster = frame at 0.4 s (`assets/images/hero-poster.jpg`), shown while loading, on failure, and for reduced motion (video hidden + paused).
- **Animated logo** (2026-10-21), spec `reference/claude-package/CLAUDE_IMPLEMENTATION_PROMPT.md`. The approved GIF has a solid Midnight background (not transparent), so it is a visual reference only. Implementation: the static white-and-red logo `<img>` with a `<canvas>` laid exactly over it (no layout shift). `js/logo-flag.js` draws a waving flag (canton over the figure, 13 stripes) column by column with a sine offset + fold shading, then keeps it only inside `trooper-logo-flag-mask.png` (alpha = figure, mop, TROOPER; USA and tagline excluded, so they can never change). Canvas opacity is capped at 75% (`MAX_OPACITY`, user request 2026-10-21; was 50%) and follows the GIF's measured 7.2 s envelope (fade in ~1 s, hold to ~4.6 s, fade out, smaller swell at ~6.4 s, back to white). Plays on load and on each mouse `pointerenter` or keyboard `focus`; ignored while already playing; touch taps just navigate; stops cleanly if the tab is hidden; `prefers-reduced-motion` = static only. Verified: timing, mask, reduced motion, focus replay, mobile.
- Mask + static logo are built from the package's `static_logo_white_red.png`, cropped to (35,28)-(2003,716) of the 2039x771 original and resized to 687x240.

# External Services

Hosting, CMS, analytics, forms, APIs. Never record secrets here — variable names only.

# Confirmed Information

Carried over from v1/v2's research (trooperusa.com, analyzed 2026-10-01 via WebFetch + screenshots — see `reference/`) since this is real business content, not implementation:

**What the business is**: TrooperUSA is a commercial janitorial *staffing* company (not just a cleaning crew) - they recruit, background-check, train, uniform, and manage custodial staff on a client's behalf so the client avoids the cost/risk of hiring and managing that labor directly. Also staffs the rental car industry (shuttling, valet, greeters, detailers, gate attendants). Minority- and Disabled-Veteran-owned; "We hire Vets" is a core brand pillar.

**Services**: Complete Floor Care (daily service, route cleaning, scrub & recoat, strip & wax, carpet extraction, concrete polishing/grinding/sealing, porter services), Department Deep Cleaning, Equipment Maintenance, Light Bulb Replacement, Parking Lot Sweeping, Pressure Washing, Restroom Sanitation, Window Cleaning, Clean Room Service, Light Maintenance.

**Industries served**: Government Facilities, High Tech/Office Environments, Manufacturing, Construction, Restaurants, Retail & Commercial, Schools & Universities, Medical & Dental Offices, plus Rental Car Industry (staffing-specific).

**Mission statement** (real wording, for reference/tone only - don't reuse verbatim): "To provide high-quality, dependable janitorial services to our customers while maintaining a work environment that attracts and retains the most skilled employees while ensuring that all associates are treated with respect and dignity."

**CEO**: Jesse Villarreal. 24+ years managing custodial/floor-care/cleanroom/staffing operations; past clients include Phoenix Sky Harbor Airport, Freescale, Sumco USA, Hewlett-Packard, ConocoPhillips, Exxon, Phoenix Convention Center, Lockheed Martin, APS Nuclear Power Plant. US Army veteran (1966-1968). MBA (Our Lady of the Lake, 2003), two BBAs and an AA (University of Houston-Downtown / San Jacinto Junior College).

**Staffing model / quality-control claims**: all employees pass E-Verify + criminal + driving + drug screening, minimum age 20, professional uniforms required, direct W-2 employees (not 1099/subcontracted), I-9 compliant. Claims **71% employee turnover vs. a 300% national industry average**. Bi-weekly pay, direct deposit or paycard. Org structure: Regional Manager -> Account Manager -> Supervisor -> Leads -> front-line staff. Recruiters work year-round.

**Staff training**: 5-phase program - Phase 1 Basics, Phase II On-the-Job, Phase III Customer-Specific, Phase IV/V Project Work. Also separate tracks for Management, Project Staff, and Safety.

**Technology for the Future**: smartphone-based automated timekeeping/location verification with no-show/late/early-leave alerts, online performance reporting (exportable to Excel/PDF), photo-documented janitorial inspections reviewable online in real time, automated job/work-order scheduling, automated mileage tracking.

**Certifications/credentials**: Veteran Certification, Houston Minority Supplier Development Council, Southwest Minority Supplier Development Council, Pacific Southwest Minority Supplier Development Council, Associated Minority Contractors of America, Arizona Chamber of Commerce, SBE Notification, DBE Certificate, National Veteran Business Development Council.

**Equipment partner criteria** (no specific brand names given on the real site): innovative products with cost/productivity gains, multi-tasking/easy-maintenance equipment, chemical-free/eco-friendly cleaning tech, low-emission/low-noise equipment, reliable product availability.

**Office locations**: HQ Phoenix, AZ. Branch/regional presence in Houston, Dallas, Austin, San Antonio (TX), Albuquerque (NM), Phoenix, Tucson (AZ), Las Vegas (NV), plus Utah, Colorado, and Oklahoma (no specific cities given for the last three).

**Real contact info** (CEO/Owner Jesse Villarreal - confirm with user before using externally, since this is a pitch, not yet a client relationship):
- Address: 3707 East Southern Avenue, Suite 2003, Mesa, AZ 85206
- Cell: (713) 384-4589 · Office: (480) 246-8016 · Fax: (480) 807-4447
- Email: jvillarreal@trooperusa.com (Mountain Time)
- No social media links found anywhere on the real site.

**Footer** (real site): "Copyright (c) 2026 TrooperUSA.com, All Rights Reserved. Site Created & Managed by SonFisher Web Studios, Phoenix, Arizona."

# Important Decisions

- **Mission statement quoted verbatim** (user-approved 2026-10-21). The earlier "reword, don't reuse the real site's copy" rule applies to general site copy; the mission is the company's own official statement, so it is quoted exactly. It replaces a separate Mission page.
- **Flag in the logo animation is user-approved** (Claude package, 2026-10-21), even though `design-system.md` §10 says avoid flags. It is confined to the logo's brief load/hover animation; the rest of the site follows the no-patriotic-graphics rule.

# References

- `reference/original-homepage-top.png`, `reference/original-homepage-content.png`: screenshots of the real trooperusa.com (copied from v2).
- `reference/trooper-logo-original.png`: the real logo, as supplied by the user (2039x771). Web copy: `site/assets/images/trooper-logo.png`, cropped (reflection under the figure removed) and resized to 687x240 (3x display height).
- `reference/claude-package/`: the user's "Trooper USA Claude Package" (installed 2026-10-21 from Downloads). `01_Animated_Logo/` = approved GIF, static white-and-red logo, hover prototype (behaviour reference only). Future components arrive as further numbered folders; see its `ASSET_INDEX.md`.
- `site/assets/images/trooper-logo-white-red.png` + `trooper-logo-flag-mask.png`: header logo and flag mask, derived from the package's static logo. (`trooper-logo.png` is the black-on-white version for light backgrounds, unused for now.)
- `reference/design-system.md`: the user's design system spec (palette, nav, header, hero, type, buttons, cards).

# Completed

- Top header (2026-10-20).

# Current Issues

- **Quote form is not connected**: `js/quote.js` validates and shows a confirmation (with a visible "demo, nothing was sent" note). Wire it to a real endpoint before any public launch.
- **Aviation** is framed truthfully as the CEO's experience at Phoenix Sky Harbor (the real site does not list aviation as an industry); confirm with the client.
- Industry blurbs for Schools, Medical, Construction, Restaurants & Retail are short and general (the real site has little detail); expand with client input.
- Real contact details (office phone, Mesa address) are on the site; confirm before anything is shown outside localhost.

# Next Tasks

- Get the user's feedback on the header, then build the next piece they ask for.
