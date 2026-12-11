# Trooper USA — Website Design System & Color Palette

_User-supplied spec, 2026-10-20. The site follows this; deliberate deviations are listed in `PROJECT.md` → Design Direction._

## 1. Overall Design Direction

Create a modern, premium, enterprise-level website inspired by the professionalism and structure of ABM Industries.

Trooper USA is a veteran-owned company specializing in:
- Commercial janitorial and facility cleaning
- Pressure washing
- Managed staffing and workforce solutions

The website should communicate professionalism, operational excellence, reliability, discipline, and innovation.

**Design style:** Modern Industrial Authority

The site should feel like a national facilities-management organization rather than a small residential cleaning business.

Avoid overly patriotic designs, excessive red-white-blue combinations, generic cleaning-company templates, heavy gradients, and unnecessary decorative elements.

## 2. Primary Color Palette

| Color | HEX | Purpose |
|---|---|---|
| Midnight | `#111827` | Header, footer, hero overlays, dark sections |
| Charcoal | `#252B35` | Secondary backgrounds, cards, navigation |
| Trooper Red | `#C41230` | Primary buttons, accents, icons, active states |
| Off White | `#F3F5F7` | Main page backgrounds and section backgrounds |
| Pure White | `#FFFFFF` | Content cards, typography on dark backgrounds |

```css
:root {
  --color-primary: #111827;
  --color-secondary: #252B35;
  --color-accent: #C41230;
  --color-background: #F3F5F7;
  --color-white: #FFFFFF;
  --color-text: #111827;
  --color-text-muted: #6B7280;
  --color-border: #E5E7EB;
  --color-accent-hover: #A30F28;
}
```

## 3. Color Distribution

- 50% off-white backgrounds
- 25% midnight/dark sections
- 15% pure white content areas and cards
- 7% Trooper Red accents
- 3% charcoal supporting elements

Red should be used strategically rather than as a dominant background color.

## 4. Navigation

**Services | Industries | Innovation | About | Get a Quote**. The logo links to the homepage (no separate Home item).

- **Services:** Commercial Cleaning, Pressure Washing, Managed Staffing
- **Industries:** industries Trooper USA actually serves
- **Innovation:** Technology, Operational Systems, Service Quality
- **About:** Our Story, Veteran-Owned Values, Staff Training, Careers (if applicable)

Get a Quote button visually distinct (Trooper Red or white, depending on header background). Clean, responsive, appropriate spacing, subtle hover effects.

## 5. Header Design

- Background: Midnight `#111827`, or transparent over the homepage hero video
- Navigation text: White
- Hover state: Trooper Red
- Active navigation: Subtle red underline
- Sticky navigation on scroll
- Smooth transition from transparent to solid dark background
- Professional dropdown menus
- Fully responsive mobile navigation

Use the existing Trooper USA logo; prepare a white-and-red version for dark backgrounds if necessary, preserving the original branding.

## 6. Hero Section

The homepage cinematic video stays the focal point.

- Full-width video background
- Subtle dark overlay for readability
- Large, bold white headline
- Short supporting description
- Red primary CTA button
- Optional secondary outline button

Headline: **Excellence in Every Operation.**
Supporting text: Professional facility services and managed staffing built on reliability, discipline, and results.
Primary CTA: Explore Our Services · Secondary CTA: Request a Quote

Avoid excessive text or elements that compete with the video.

## 7. Typography

- Headings: Manrope or Inter, bold
- Body: Inter
- Navigation: Inter, medium weight

Large impactful hero headings, clear section headings, comfortable paragraph spacing, strong hierarchy, minimal all-caps, consistent sizes.

## 8. Buttons and Interactive Elements

Primary: background `#C41230`, white text, hover `#A30F28`, radius 6px, subtle transitions.
Secondary: transparent background; white border on dark sections, midnight border on light sections.
Subtle hover effects, small directional arrows, restrained animation. No glow, bounce or flashy effects.

## 9. Cards and Content Sections

Clean enterprise layouts. Cards: white or charcoal backgrounds depending on section, consistent padding, subtle borders, minimal shadows, slightly rounded corners, simple professional icons, clear headings. Alternate light and dark sections.

Service cards feature: 1. Commercial Cleaning, 2. Pressure Washing, 3. Managed Staffing. Authentic, professional imagery wherever possible.

## 10. Veteran-Owned Identity

Communicate through messaging and branding, not patriotic graphics. Emphasize discipline, accountability, reliability, mission-focused execution, veteran leadership. No flags, camouflage or military imagery all over the site.

## 11. Responsive Design

Desktop, laptop, tablet, mobile. Strong spacing, readable type, responsive cards, accessible navigation, compact easy mobile menu.

## 12. Implementation Requirements

1. Inspect the existing project structure and styling.
2. Reuse the current framework and components.
3. Centralize the design tokens for easy future adjustments.
4. Apply the new palette consistently.
5. Update the header and navigation.
6. Preserve existing functionality, video assets, and content.
7. Ensure appropriate contrast and accessibility.
8. Avoid unnecessary dependencies.
9. Do not redesign the company's logo.
10. Keep the overall appearance cohesive and professional.

**Final goal:** a polished, modern, enterprise-level commercial services website with the visual credibility of a national facilities-management company, keeping Trooper USA's unique brand identity.
