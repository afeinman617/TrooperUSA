"""Rebuild the hero video from the original with smooth transitions + a seamless loop.

Source: Trooper_Hero_Final.mp4 (1280x720, 24 fps, 14.04 s; footage to ~8.1 s, then fade to a logo card).
  1. Footage only: 0 - 8.1 s (stop before the fade to black).
  2. Crossfade over the hard cut at 2.85 s (lobby push-in -> macro shirt logo), 0.5 s.
  3. Seamless loop: crossfade the end (walking shot) back into the start (lobby), 0.8 s,
     and start the file just after that, so playing it on `loop` never shows a seam.
  4. OPTIONAL close-up shading (--closeup-shade): while the big white "TROOPER USA" shirt
     lettering sits behind the hero headline (output ~1.4-3.2 s), fade in an extra dark wash
     on the left side. Currently OFF: the same wash is applied to the whole video in CSS
     (.hero-scrim in site/css/site.css), so baking it in would darken that stretch twice.

Usage:  python scripts/build-hero-video.py site/assets/videos/hero-trooper.mp4 [--closeup-shade]
Needs:  pip install --user imageio-ffmpeg pillow
"""
import os, subprocess, sys, tempfile
import imageio_ffmpeg
from PIL import Image

FF = imageio_ffmpeg.get_ffmpeg_exe()
SRC = r"C:\Users\afein\Downloads\Trooper_Hero_Final.mp4"
OUT = sys.argv[1]
SHADE = "--closeup-shade" in sys.argv[2:]

END = 8.1        # last full-brightness footage
CUT = 2.85       # hard cut
XCUT = 0.5       # crossfade over the cut
LOOP = 0.8       # end -> start crossfade

# Close-up shading, in OUTPUT seconds (measured from contact sheets of the step 1-3 result).
SHADE_IN, SHADE_IN_D = 1.25, 0.35    # fade in 1.25 -> 1.60
SHADE_OUT, SHADE_OUT_D = 2.75, 0.45  # fade out 2.75 -> 3.20
SHADE_MAX = 0.70                     # extra black at the far left edge
SHADE_HOLD = 0.46                    # full strength across the left 46% ...
SHADE_ZERO = 0.86                    # ... easing to nothing by 86% of the width

v_len = END - XCUT                      # length after the cut crossfade
loop_off = (v_len - LOOP) - LOOP        # offset of the loop crossfade in the [LOOP, v_len] piece
out_len = v_len - LOOP


def make_shade(path, w=1280, h=720):
    """Black, left-heavy alpha gradient (smoothstep falloff) used as the close-up wash."""
    img = Image.new("RGBA", (w, h))
    row = []
    for x in range(w):
        u = x / (w - 1)
        if u <= SHADE_HOLD:
            a = 1.0
        elif u >= SHADE_ZERO:
            a = 0.0
        else:
            k = (u - SHADE_HOLD) / (SHADE_ZERO - SHADE_HOLD)
            a = 1 - k * k * (3 - 2 * k)
        row.append((0, 0, 0, round(255 * SHADE_MAX * a)))
    img.putdata(row * h)
    img.save(path)


with tempfile.TemporaryDirectory() as tmp:
    shade = os.path.join(tmp, "shade.png")
    make_shade(shade)
    fc = (
        f"[0:v]trim=0:{CUT},setpts=PTS-STARTPTS,fps=24[a];"
        f"[0:v]trim={CUT}:{END},setpts=PTS-STARTPTS,fps=24[b];"
        f"[a][b]xfade=transition=fade:duration={XCUT}:offset={CUT - XCUT},format=yuv420p,split[v1][v2];"
        f"[v1]trim={LOOP}:{v_len},setpts=PTS-STARTPTS,fps=24[body];"
        f"[v2]trim=0:{LOOP},setpts=PTS-STARTPTS,fps=24[head];"
        f"[body][head]xfade=transition=fade:duration={LOOP}:offset={loop_off}[looped];"
    )
    if SHADE:
        fc += (
            f"[1:v]format=rgba,trim=0:{out_len},"
            f"fade=t=in:st={SHADE_IN}:d={SHADE_IN_D}:alpha=1,"
            f"fade=t=out:st={SHADE_OUT}:d={SHADE_OUT_D}:alpha=1[shade];"
            f"[looped][shade]overlay=shortest=1:format=auto,format=yuv420p[out]"
        )
    else:
        fc += "[looped]format=yuv420p[out]"
    cmd = [FF, "-y", "-hide_banner", "-loglevel", "error",
           "-i", SRC, *(["-loop", "1", "-framerate", "24", "-i", shade] if SHADE else []),
           "-filter_complex", fc,
           "-map", "[out]", "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "21",
           "-pix_fmt", "yuv420p", "-r", "24", "-movflags", "+faststart", OUT]
    subprocess.run(cmd, check=True)
print("wrote", OUT, "expected length", round(out_len, 2), "s")
