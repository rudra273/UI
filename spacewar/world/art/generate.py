"""Rebuild the original orbital textures with Python 3 and Pillow."""
import math
import random
from pathlib import Path

from PIL import Image, ImageDraw

DEST = Path(__file__).resolve().parent
W, H = 1024, 512


def noise(rng, cells):
    """Interpolated periodic noise. Repeating the border avoids longitude seams."""
    grid = Image.new("L", (2 * cells + 2, cells + 2))
    row = [[rng.randrange(256) for _ in range(cells * 2)] for _ in range(cells)]
    grid.putdata([row[(y - 1) % cells][(x - 1) % (2 * cells)]
                  for y in range(cells + 2) for x in range(2 * cells + 2)])
    return grid.resize((W, H), Image.Resampling.BICUBIC,
                       box=(1, 1, cells * 2 + 1, cells + 1)).tobytes()


def mix(a, b, t):
    t = max(0.0, min(1.0, t))
    return tuple(int(x + (y - x) * t) for x, y in zip(a, b))


def textures():
    rng = random.Random(84281)
    a, b, c, d = (noise(rng, s) for s in (5, 13, 36, 96))
    sky, ocean, gas, ice = (bytearray() for _ in range(4))
    for y in range(H):
        lat = (y / H - 0.5) * math.pi
        for x in range(W):
            i = y * W + x
            u = x / W * math.tau
            v = y / H
            f = (a[i] * 0.49 + b[i] * 0.29 + c[i] * 0.15 + d[i] * 0.07) / 255
            band = math.exp(-((lat - 0.24 * math.sin(u + 0.9)) / 0.24) ** 2)
            filament = max(0, f - 0.33) * band
            glow = (0.35 + 0.65 * (1 + math.cos(u * 2 + 0.5)) / 2) * filament
            sky.extend((int(4 + 72 * glow), int(7 + 61 * filament), int(17 + 108 * filament)))
            climate = f + 0.045 * math.cos(lat * 3)
            land = mix((42, 104, 96), (148, 164, 125), (climate - 0.53) * 5.5)
            water = mix((8, 40, 76), (31, 111, 157), (climate - 0.25) * 3.3)
            base = mix(water, land, (climate - 0.53) * 90)
            cap = max(0, abs(lat) - 1.20 + (f - 0.5) * 0.6)
            base = mix(base, (168, 208, 218), cap * 4)
            clouds = max(0, math.sin(lat * 19 + 5 * math.cos(u + lat * 2) + b[i] / 86)
                         * 0.22 + f - 0.53)
            ocean.extend(mix(base, (213, 229, 231), clouds * 2.5))
            amp = math.sin(v * 62 + math.sin(u * 2 + lat) * 0.6 + a[i] / 94)
            fine = math.sin(v * 270 + b[i] / 63 + 0.9 * math.cos(u * 3))
            gas.extend(mix((146, 74, 48), (243, 212, 161),
                           0.49 + amp * 0.28 + fine * 0.12 + (f - 0.5) * 0.8))
            seams = max(0, 1 - abs(f - 0.48) * 85)
            base = mix((95, 86, 148), (195, 211, 229), (f - 0.25) * 2.2)
            ice.extend(mix(base, (92, 103, 152), seams * 0.58))
    panorama = Image.frombytes("RGB", (W, H), bytes(sky))
    draw = ImageDraw.Draw(panorama)
    for _ in range(3700):
        x = rng.randrange(W)
        y = int(math.acos(rng.uniform(-1, 1)) * H / math.pi) % H
        brightness = int(42 + rng.random() ** 3 * 201)
        tint = rng.choice(((0.87, 0.92, 1), (1, 0.88, 0.76), (0.76, 0.9, 1)))
        color = tuple(int(brightness * v) for v in tint)
        if brightness > 224:
            draw.line((x - 1, y, x + 1, y), fill=tuple(v // 3 for v in color))
            draw.line((x, y - 1, x, y + 1), fill=tuple(v // 3 for v in color))
        draw.point((x, y), fill=color)
    panorama.save(DEST / "stars.png")
    for name, data in zip(("pelagic", "amber", "glacial"), (ocean, gas, ice)):
        Image.frombytes("RGB", (W, H), bytes(data)).save(DEST / (name + ".png"))


if __name__ == "__main__":
    textures()
