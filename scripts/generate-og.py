#!/usr/bin/env python3
"""Generate original OG and apple-touch PNG assets without external image downloads."""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"

FONT_CANDIDATES = [
    "/System/Library/Fonts/Supplemental/Georgia.ttf",
    "/Library/Fonts/Georgia.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf",
]


def load_font(size: int) -> ImageFont.ImageFont:
    for path in FONT_CANDIDATES:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def generate_og() -> None:
    width, height = 1200, 630
    base = Image.new("RGBA", (width, height), (246, 240, 231, 255))
    draw = ImageDraw.Draw(base)

    for y in range(height):
        t = y / height
        color = (
            int(246 - t * 14),
            int(240 - t * 18),
            int(231 - t * 22),
            255,
        )
        draw.line([(0, y), (width, y)], fill=color)

    glow = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(glow)
    for i in range(30, 0, -1):
        alpha = int(12 * (i / 30))
        gdraw.ellipse(
            [760 - i * 6, 40 - i * 4, 1080 + i * 6, 300 + i * 4],
            fill=(217, 190, 138, alpha),
        )
    img = Image.alpha_composite(base, glow)
    draw = ImageDraw.Draw(img)

    draw.ellipse([940, 120, 1010, 220], fill=(24, 54, 47, 48))
    draw.ellipse([1000, 180, 1060, 260], fill=(180, 137, 67, 200))
    draw.ellipse([920, 210, 980, 290], fill=(200, 118, 85, 180))
    draw.ellipse([880, 90, 1120, 330], outline=(24, 54, 47, 90), width=2)

    font_lg = load_font(84)
    font_md = load_font(28)

    draw.text((96, 128), "25 · 07 · 2026", fill=(180, 137, 67, 255), font=font_md)
    draw.text((96, 190), "Essentials para", fill=(24, 54, 47, 255), font=font_lg)
    draw.text((96, 285), "el gran día", fill=(24, 54, 47, 255), font=font_lg)
    draw.text((96, 420), "Dolo & Radha · Valencia", fill=(73, 99, 92, 255), font=font_md)
    draw.rectangle([96, 500, 276, 502], fill=(180, 137, 67, 255))

    out = PUBLIC / "og-image.png"
    img.convert("RGB").save(out, "PNG", optimize=True)
    print(f"Wrote {out}")


def generate_apple_touch() -> None:
    size = 180
    icon = Image.new("RGB", (size, size), "#18362F")
    draw = ImageDraw.Draw(icon)
    draw.ellipse([28, 28, 152, 152], outline="#D9BE8A", width=3)
    font = load_font(36)
    draw.text((90, 90), "D&R", fill="#F6F0E7", font=font, anchor="mm")
    out = PUBLIC / "apple-touch-icon.png"
    icon.save(out, "PNG", optimize=True)
    print(f"Wrote {out}")


if __name__ == "__main__":
    PUBLIC.mkdir(parents=True, exist_ok=True)
    generate_og()
    generate_apple_touch()
