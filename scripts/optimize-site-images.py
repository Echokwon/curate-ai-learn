"""Create web-sized copies; originals are deliberately retained.

Run with Python + Pillow. The website has no runtime image-processing dependency.
"""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
IMAGES = [
    ("src/assets/kaec-logo.png", "src/assets/optimized/kaec-logo.webp", (160, 160), 94),
    ("src/assets/b2b-hero.png", "src/assets/optimized/b2b-hero.webp", (960, 960), 88),
    ("src/assets/ceo-photo.jpg", "src/assets/optimized/ceo-photo.webp", (640, 960), 88),
    ("src/assets/instructor-kwon-jaejin.jpg", "src/assets/optimized/instructor-kwon-jaejin.webp", (640, 960), 88),
    ("src/assets/instructor-mingu.png", "src/assets/optimized/instructor-mingu.webp", (640, 1024), 88),
    ("src/assets/kaec-mission-vision-new.png", "src/assets/optimized/kaec-mission-vision.webp", (1920, 1080), 94),
    ("src/assets/organization-chart.png", "src/assets/optimized/organization-chart.webp", (1920, 1080), 94),
    ("public/content-assets/record-images/education/1768905607926-9lqckq.jpg", "src/assets/optimized/education-ai-basics.webp", (1280, 960), 88),
    ("public/content-assets/record-images/education/1768961129887-vu4amo.jpg", "src/assets/optimized/education-ai-career.webp", (1280, 960), 88),
]

if __name__ == "__main__":
    before = after = 0
    for source_name, target_name, bounds, quality in IMAGES:
        source, target = ROOT / source_name, ROOT / target_name
        target.parent.mkdir(parents=True, exist_ok=True)
        with Image.open(source) as original:
            image = ImageOps.exif_transpose(original)
            image.thumbnail(bounds, Image.Resampling.LANCZOS)
            image.save(target, "WEBP", quality=quality, method=6)
        before += source.stat().st_size
        after += target.stat().st_size
        print(f"{source.name}: {source.stat().st_size:,} -> {target.stat().st_size:,} bytes")
    print(f"Total: {before:,} -> {after:,} bytes ({100 * (1 - after / before):.1f}% smaller)")
