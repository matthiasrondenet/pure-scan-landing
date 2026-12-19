"""Regenerates the images, the QR code and the fonts of the landing page.

Needs: pip install pillow numpy segno fonttools brotli
Run from the repo root, with the pure-scan repo checked out next to it:
    python scripts/make_assets.py
The fonts step only runs while the source TTF files are present in src/fonts.
"""

from pathlib import Path

import numpy as np
import segno
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PLAY_STORE = ROOT.parent / 'pure-scan' / 'docs' / 'play-store'
SHOTS = PLAY_STORE / 'screenshots'
OUT = ROOT / 'public' / 'assets'
PLAY_URL = 'https://play.google.com/store/apps/details?id=io.yasd.purescan'

# Corners of the receipt in 02-scan-fr.png, just inside the detection frame.
QUAD = [(207, 323), (916, 338), (936, 1366), (162, 1357)]
FLAT = (660, 933)
# Size of the hero stage and of the flattened page inside it, in CSS pixels (see index.css).
PAGE = (283, 400)
PAGE_AT = (38.5, 20)
SCALE, SHIFT = 0.36, (-17.6, -84)


def homography(src, dst):
    rows, values = [], []
    for (x, y), (u, v) in zip(src, dst):
        rows.append([x, y, 1, 0, 0, 0, -u * x, -u * y])
        rows.append([0, 0, 0, x, y, 1, -v * x, -v * y])
        values += [u, v]
    return np.linalg.solve(np.array(rows, float), np.array(values, float))


def corners(width, height):
    return [(0, 0), (width, 0), (width, height), (0, height)]


def save(image, name, width):
    height = round(image.height * width / image.width)
    image.convert('RGB').resize((width, height), Image.LANCZOS).save(OUT / name, quality=82)


def images():
    scan = Image.open(SHOTS / '02-scan-fr.png').convert('RGB')

    # Flattened receipt, and a strip of bare table below it for the background.
    coefficients = homography(corners(*FLAT), QUAD)
    flat = scan.transform(FLAT, Image.PERSPECTIVE, coefficients, Image.BICUBIC)
    save(flat, 'receipt.webp', FLAT[0])

    strip = scan.crop((0, 1385, 1080, 1590))
    table = Image.new('RGB', (1080, 1320))
    for index in range(1320 // 205 + 1):
        table.paste(strip if index % 2 == 0 else strip.transpose(Image.FLIP_TOP_BOTTOM), (0, index * 205))
    save(table, 'table.webp', 720)

    save(scan.crop((0, 314, 1080, 1754)), 'step-scan.webp', 540)
    for lang, documents, detail in (
        ('fr', '01-documents-fr.png', '03-detail-fr.png'),
        ('en', '01-documents-en.png', '02-detail-en.png'),
    ):
        save(Image.open(SHOTS / documents).crop((0, 0, 1080, 1440)), f'step-find-{lang}.webp', 540)
        # The document at the top, the Export PDF bar at the bottom: skip the empty middle.
        screen = Image.open(SHOTS / detail).convert('RGB')
        export = screen.crop((0, 0, 1080, 1440))
        export.paste(screen.crop((0, 1943, 1080, 2113)), (0, 1270))
        save(export, f'step-export-{lang}.webp', 540)

    Image.open(PLAY_STORE / 'feature-graphic.png').convert('RGB').save(OUT / 'og.png')

    segno.make(PLAY_URL, error='m').save(OUT / 'qr-play.svg', scale=4, border=3, dark='#14171a', light='#fff')

    # Values to copy into index.css if the corners ever change.
    quad = [(x * SCALE + SHIFT[0], y * SCALE + SHIFT[1]) for x, y in QUAD]
    local = [(x - PAGE_AT[0], y - PAGE_AT[1]) for x, y in quad]
    a, b, c, d, e, f, g, h = homography(corners(*PAGE), local)
    matrix = [a, d, 0, g, b, e, 0, h, 0, 0, 1, 0, c, f, 0, 1]
    print('matrix3d(' + ', '.join(f'{value:.7g}' for value in matrix) + ')')
    print('polygon points:', ' '.join(f'{x:.1f},{y:.1f}' for x, y in quad))


def fonts():
    from fontTools import subset

    latin = 'U+0000-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212'
    for weight in ('400', '600'):
        source = ROOT / 'src' / 'fonts' / f'Inter-{weight}.ttf'
        if source.exists():
            subset.main([
                str(source),
                f'--unicodes={latin}',
                '--layout-features=*',
                '--flavor=woff2',
                f'--output-file={source.with_suffix(".woff2")}',
            ])


if __name__ == '__main__':
    images()
    fonts()
