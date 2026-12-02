"""Build a pale line-art 'city' background matching public/landing/backgrounds/village-lineart.jpg.

Stickers from docs/design/assets/city are turned into line-art: white background removed by flood fill,
dark outlines kept as thin warm-brown lines, the body filled with a pale blush tint.
"""
import random
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageChops

SRC = sys.argv[1]   # docs/design/assets/city
OUT = sys.argv[2]   # output path without extension

W, H = 2048, 1143
BG = (253, 252, 247)
FILL = (250, 237, 228)
FILL_BACK = (251, 242, 235)
LINE = (214, 190, 174)
LINE_BACK = (230, 211, 198)

random.seed(7)


def lineart(path, height, fill=FILL, line=LINE):
    im = Image.open(path).convert("RGB")
    # remove the white background (and the white sticker rim) by flood fill from the corners
    work = im.copy()
    marker = (255, 0, 255)
    for xy in [(0, 0), (im.width - 1, 0), (0, im.height - 1), (im.width - 1, im.height - 1)]:
        ImageDraw.floodfill(work, xy, marker, thresh=40)
    r, g, b = work.split()
    is_bg = ImageChops.darker(ImageChops.darker(
        r.point(lambda v: 255 if v == 255 else 0), g.point(lambda v: 255 if v == 0 else 0)),
        b.point(lambda v: 255 if v == 255 else 0))
    sil = ImageChops.invert(is_bg).filter(ImageFilter.MinFilter(31))  # eat the white sticker rim
    bbox = sil.getbbox()
    im, sil = im.crop(bbox), sil.crop(bbox)
    gray = im.convert("L")
    lines = Image.eval(gray, lambda v: 255 if v < 105 else 0)
    lines = ImageChops.multiply(lines, sil).filter(ImageFilter.MaxFilter(3))
    edge = sil.filter(ImageFilter.FIND_EDGES).filter(ImageFilter.MaxFilter(5))
    lines = ImageChops.lighter(lines, edge)
    scale = height / im.height
    size = (max(1, int(im.width * scale)), int(height))
    sil = sil.resize(size, Image.LANCZOS)
    lines = lines.resize(size, Image.LANCZOS)
    out = Image.new("RGBA", size, fill + (0,))
    out.paste(Image.new("RGBA", size, fill + (255,)), (0, 0), sil)
    out.paste(Image.new("RGBA", size, line + (255,)), (0, 0), lines)
    return out


canvas = Image.new("RGB", (W, H), BG)
draw = ImageDraw.Draw(canvas)
ground = H - 40

# far skyline: simple blocks, pale, outlined like the village hills
x = -20
while x < W:
    w = random.randint(70, 150)
    h = random.randint(140, 330)
    top = ground - h
    draw.rectangle([x, top, x + w, H], fill=FILL_BACK, outline=LINE_BACK, width=3)
    for wy in range(top + 22, ground - 20, 34):
        for wx in range(x + 14, x + w - 14, 26):
            draw.rectangle([wx, wy, wx + 10, wy + 14], outline=LINE_BACK, width=2)
    x += w + random.randint(-12, 18)

# soft rolling ground line, like the village base
for i in range(0, W + 120, 120):
    draw.ellipse([i - 90, ground - 30, i + 90, ground + 60], fill=FILL, outline=LINE, width=3)
draw.rectangle([0, ground + 15, W, H], fill=FILL)

towers = [
    ("city-shanghai-tower.png", 820, 430),
    ("city-oriental-pearl-tower.png", 760, 900),
    ("city-citic-tower.png", 660, 1360),
]
for name, h, cx in towers:
    sprite = lineart(f"{SRC}/{name}", h)
    canvas.paste(sprite, (cx, ground + 120 - sprite.height), sprite)

# front hedge of round bushes hides the tower bases (same scalloped shapes as the village line-art)
band_top = ground - 70
x = -40
while x < W + 80:
    r = random.randint(55, 85)
    draw.ellipse([x - r, band_top - r // 2, x + r, band_top + r * 2], fill=FILL, outline=LINE, width=3)
    x += int(r * 1.3)
draw.rectangle([0, band_top + 40, W, H], fill=FILL)

for name, h, cx in [("city-hang-cay.png", 360, 30), ("city-hang-cay.png", 330, 1690)]:
    sprite = lineart(f"{SRC}/{name}", h)
    canvas.paste(sprite, (cx, H - sprite.height + 10), sprite)

canvas.save(OUT + ".jpg", quality=86, optimize=True)
canvas.save(OUT + ".webp", quality=80)
print("ok", canvas.size)
