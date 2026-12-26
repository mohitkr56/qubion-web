#!/usr/bin/env python3
"""
Makes all website logo files from public/qubion.jpg.

Run from the project folder:
    python3 make_logos.py

Creates (inside public/):
    favicon.ico, favicon-16.png, favicon-32.png, apple-touch-icon.png,
    icon-192.png, icon-512.png
    brand/logo-mark-256.png, brand/logo-mark-512.png   (emblem only)
    brand/logo-badge-512.png, brand/logo-badge-512.webp (full round badge)
Also copies the original to design/qubion-original.jpg.
"""
import os
import shutil
import sys

try:
    from PIL import Image, ImageDraw
except ImportError:
    sys.exit("Pillow is missing. Install it with:  sudo apt install python3-pil")

SRC = os.path.join("public", "qubion.jpg")
if not os.path.exists(SRC):
    sys.exit("Cannot find public/qubion.jpg. Run this script from the qubion-web folder.")

src = Image.open(SRC).convert("RGB")
W, H = src.size
print("Logo size:", W, "x", H)

os.makedirs("public/brand", exist_ok=True)
os.makedirs("design", exist_ok=True)
shutil.copy2(SRC, os.path.join("design", "qubion-original.jpg"))

# ---- 1. Full round badge: square centre crop with a transparent circular mask
side = min(W, H)
left, top = (W - side) // 2, (H - side) // 2
badge = src.crop((left, top, left + side, top + side)).convert("RGBA")
mask = Image.new("L", (side * 4, side * 4), 0)
ImageDraw.Draw(mask).ellipse((0, 0, side * 4 - 1, side * 4 - 1), fill=255)
badge.putalpha(mask.resize((side, side), Image.LANCZOS))
badge512 = badge.resize((512, 512), Image.LANCZOS)
badge512.save("public/brand/logo-badge-512.png", optimize=True)
badge512.save("public/brand/logo-badge-512.webp", quality=88)

# ---- 2. Emblem only (cubes, arrow, chip). Coordinates are for an 802x817 logo
#         and are scaled if your file has a different size.
sx, sy = W / 802.0, H / 817.0
box = (int(190 * sx), int(105 * sy), int(610 * sx), int(482 * sy))
emblem = src.crop(box)
sq = max(emblem.size)
canvas = Image.new("RGB", (sq, sq), (255, 255, 255))
canvas.paste(emblem, ((sq - emblem.width) // 2, (sq - emblem.height) // 2))
mark512 = canvas.resize((512, 512), Image.LANCZOS)
mark512.save("public/brand/logo-mark-512.png", optimize=True)
mark512.resize((256, 256), Image.LANCZOS).save("public/brand/logo-mark-256.png", optimize=True)


# ---- 3. Favicons and app icons from the emblem (readable at small sizes)
def icon(size, pad=0.06):
    c = Image.new("RGB", (size, size), (255, 255, 255))
    inner = int(size * (1 - 2 * pad))
    c.paste(mark512.resize((inner, inner), Image.LANCZOS), ((size - inner) // 2, (size - inner) // 2))
    return c


icon(180).save("public/apple-touch-icon.png", optimize=True)
icon(192).save("public/icon-192.png", optimize=True)
icon(512).save("public/icon-512.png", optimize=True)
icon(32, 0.02).save("public/favicon-32.png", optimize=True)
icon(16, 0.0).save("public/favicon-16.png", optimize=True)
icon(48, 0.02).save("public/favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])

print("Done. Files written to public/ and public/brand/")
print("Original copied to design/qubion-original.jpg")
print("You can now delete public/qubion.jpg (it is large and not needed on the website).")
