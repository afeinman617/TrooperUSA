# TROOPER USA — CLAUDE CODE IMPLEMENTATION PACKAGE

## Purpose
Integrate the supplied approved animated logo into the existing Trooper USA website, without redesigning the logo or changing unrelated site components. Inspect the existing project and framework before editing.

## Supplied assets
- `01_Animated_Logo/approved_logo_animation.gif`: approved visual reference with solid white bottom tagline. GIF cannot respond to hover on its own.
- `01_Animated_Logo/static_logo_white_red.png`: original white-and-red static logo.
- `01_Animated_Logo/hover_behavior_reference.html`: earlier hover/replay interaction prototype. Its visual content predates the tagline correction; DO NOT use its visual styling as the final approved design.

## Final visual requirements
1. Transparent logo background, suitable for the website's dark charcoal (#111827) header/hero.
2. Human silhouette, mop, and TROOPER letters are solid white when idle.
3. USA letters remain solid red at all times.
4. Bottom tagline, `A commercial janitorial company`, remains solid white at all times, including during animation. No flag overlay on tagline.
5. During animation only, an American flag with a blue canton and white stars and red-and-white stripes appears and gently waves *inside* the human silhouette and TROOPER letters. Preserve logo silhouette and letter shapes. No flag outside these masks.
6. Use the supplied approved GIF as the visual reference for the exact look.

## Interaction and timing
- On initial page load, play the patriotic wave ONCE, total duration about 7.2 seconds.
- After it finishes, return to the normal white-and-red static logo.
- Every new mouse hover or keyboard focus on the logo should replay the same sequence once, then return to idle. Do not repeatedly restart while the pointer remains stationary.
- Clicking the logo navigates home as before.
- On touch devices, initial load animation works, but do not require hover.
- Honor `prefers-reduced-motion: reduce`: show static logo only.

## Technical instructions
- Prefer implementing a reusable, performant SVG mask + CSS/JS animation component, rather than an endlessly looping GIF. Match the approved GIF, not the outdated prototype visuals.
- Use the actual logo shapes/masks, not replacement text or generic silhouette drawings. If extracting exact shapes from raster assets isn't robust, keep a raster-mask approach with the existing artwork.
- Do not animate or recolor the tagline or USA.
- Make animation responsive, avoid layout shifts, and clean up timers/listeners.
- Ensure accessible home link labeling, keyboard focus, and sensible image alternative text.
- Preserve the existing navigation, layout, typography, and homepage video.
- If exact animation implementation cannot be completed from the supplied source artwork, clearly report the limitation and request an original vector/SVG asset rather than substituting an inaccurate logo.

## Acceptance checklist
- Logo visible on dark background.
- Tagline white at beginning, throughout wave, and after wave.
- USA always red.
- Stars and stripes appear only inside figure + TROOPER.
- Plays once on load, stops after ~7.2s, returns to white.
- Replays on each fresh hover or keyboard focus.
- Reduced motion shows static logo.
- Mobile and desktop tested.

## Integration process
1. Inspect the website codebase and identify logo/header/hero components.
2. Show which files will change.
3. Implement the component and asset placement using existing framework conventions.
4. Test and report any remaining limitations.
