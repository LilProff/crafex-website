"""Turn a client's logo picture into a one-colour logo for the site.

Usage:  python -I scripts/make-logo.py <picture> public/logos/<name>.png [fade] [--knockout]

Works on logos sent as photos or screenshots on a plain background (white, grey or black).
Everything that differs from the background becomes site ink (#1B1022) on a see-through
background, cropped tight. If faint parts of a logo disappear, give a smaller fade than the
usual 0.30 (for example 0.2). For a badge logo (light lettering on a dark circle or square),
add --knockout: the dark shape becomes ink and the lettering is cut out of it. It prints "<name> <width/height>"; copy that number into the
brand's `ratio` in src/content/work.js. Needs Python 3 with Pillow (pip install pillow).
"""

import sys
from pathlib import Path

from PIL import Image

INK = (0x1B, 0x10, 0x22)
MAX_W, MAX_H = 440, 140  # twice the largest size the site shows, for sharp phone screens
FLOOR, SPAN = 0.06, 0.30  # colour difference ignored as noise, and the range that fades in


def background(img):
    w, h = img.size
    px = img.load()
    frame = [px[x, y] for x in range(w) for y in (0, 1, 2, h - 3, h - 2, h - 1)]
    frame += [px[x, y] for y in range(h) for x in (0, 1, 2, w - 3, w - 2, w - 1)]
    return tuple(sorted(c[i] for c in frame)[len(frame) // 2] for i in range(3))


def flatten(src):
    """Open a picture; anything see-through is put on white first."""
    img = Image.open(src)
    if img.mode in ('RGBA', 'LA', 'P'):
        img = img.convert('RGBA')
        white = Image.new('RGBA', img.size, (255, 255, 255, 255))
        img = Image.alpha_composite(white, img)
    return img.convert('RGB')


def make(src, out, span=SPAN, knockout=False):
    img = flatten(src)
    bg = background(img)
    alpha = Image.new('L', img.size)
    a = alpha.load()
    px = img.load()
    for y in range(img.height):
        for x in range(img.width):
            r, g, b = px[x, y]
            if knockout:
                # Badge logos (light lettering on a dark shape): the dark shape becomes ink and
                # everything light, lettering included, is cut out of it.
                light = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
                a[x, y] = round(255 * min(1.0, max(0.0, (0.55 - light) / 0.2)))
                continue
            dist = ((r - bg[0]) ** 2 + (g - bg[1]) ** 2 + (b - bg[2]) ** 2) ** 0.5 / 441.7
            a[x, y] = round(255 * min(1.0, max(0.0, (dist - FLOOR) / span)))

    box = alpha.point(lambda v: 255 if v > 10 else 0).getbbox()
    if box is None:
        raise SystemExit(f'{src}: nothing found that differs from the background')
    pad = round(0.02 * max(box[2] - box[0], box[3] - box[1]))
    box = (max(0, box[0] - pad), max(0, box[1] - pad),
           min(img.width, box[2] + pad), min(img.height, box[3] + pad))
    alpha = alpha.crop(box)

    scale = min(1.0, MAX_W / alpha.width, MAX_H / alpha.height)
    if scale < 1.0:
        alpha = alpha.resize((round(alpha.width * scale), round(alpha.height * scale)), Image.LANCZOS)

    # One colour at 256 strengths: a small palette file that is still exact.
    logo = Image.frombytes('P', alpha.size, alpha.tobytes())  # strength n -> palette entry n
    logo.putpalette(list(INK) * 256)
    logo.save(out, optimize=True, transparency=bytes(range(256)))
    print(f'{Path(out).stem} {logo.width / logo.height:.2f}')


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if a != '--knockout']
    if len(args) not in (2, 3):
        raise SystemExit(__doc__)
    make(args[0], args[1], float(args[2]) if len(args) == 3 else SPAN, '--knockout' in sys.argv)
