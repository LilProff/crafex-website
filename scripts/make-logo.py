"""Turn a client's logo picture into a one-colour logo for the site.

Usage:  python -I scripts/make-logo.py <picture> public/logos/<name>.png

Works on logos sent as photos or screenshots on a plain background (white, grey or black).
Everything that differs from the background becomes site ink (#1B1022) on a see-through
background, cropped tight. It prints "<name> <width/height>"; copy that number into the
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


def make(src, out, span=SPAN):
    img = Image.open(src).convert('RGB')
    bg = background(img)
    alpha = Image.new('L', img.size)
    a = alpha.load()
    px = img.load()
    for y in range(img.height):
        for x in range(img.width):
            r, g, b = px[x, y]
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
    if len(sys.argv) not in (3, 4):
        raise SystemExit(__doc__)
    make(sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) == 4 else SPAN)
