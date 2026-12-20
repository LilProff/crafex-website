"""Prepare a photo for the Gallery page.

Usage (from the project folder; needs Python with Pillow):
    python -I scripts/make-photo.py "<the picture>" <album-folder> <short-name>

Example:
    python -I scripts/make-photo.py "IMG_6760.JPEG" camp camp-02

It writes two files into public/gallery/<album-folder>/:
    <short-name>.jpg         the large picture, opened when a visitor clicks a photo
    <short-name>-thumb.jpg   the small picture shown in the grid
and prints the picture's width and height, which go into src/content/gallery.js.
Phone photos that were taken sideways are turned the right way up first.
"""
import os
import sys

from PIL import Image, ImageOps

LARGE = 1800  # longest side, in pixels
SMALL = 900


def save(image, path, longest, quality):
    copy = image.copy()
    copy.thumbnail((longest, longest), Image.LANCZOS)
    copy.save(path, quality=quality, optimize=True, progressive=True)
    return copy.size


def main():
    if len(sys.argv) != 4:
        print(__doc__)
        sys.exit(1)
    source, album, name = sys.argv[1:]
    folder = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public', 'gallery', album)
    os.makedirs(folder, exist_ok=True)
    image = ImageOps.exif_transpose(Image.open(source)).convert('RGB')
    width, height = save(image, os.path.join(folder, f'{name}.jpg'), LARGE, 82)
    save(image, os.path.join(folder, f'{name}-thumb.jpg'), SMALL, 78)
    print(f'{name} {width} {height}')


main()
