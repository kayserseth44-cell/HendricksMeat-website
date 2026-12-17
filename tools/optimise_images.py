"""Make web-ready photos for the HendricksMeat site.

Put original photos in  tools/originals/  named after the slot they fill, e.g.
    tools/originals/hero-braai.jpg
then run:   python tools/optimise_images.py
It writes images/photos/<name>-800.jpg/.webp and <name>-1600.jpg/.webp
(cropped to 4:3, compressed for fast mobile loading). Needs: pip install pillow
"""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "tools" / "originals", ROOT / "images" / "photos"
OUT.mkdir(parents=True, exist_ok=True)
RATIO = 4 / 3

for f in sorted(SRC.glob("*")):
    if f.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"}:
        continue
    im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
    w, h = im.size
    if w / h > RATIO:
        nw = int(h * RATIO); im = im.crop(((w - nw) // 2, 0, (w + nw) // 2, h))
    else:
        nh = int(w / RATIO); im = im.crop((0, (h - nh) // 2, w, (h + nh) // 2))
    for size in (800, 1600):
        r = im.resize((size, int(size / RATIO)), Image.LANCZOS) if im.width > size else im
        r.save(OUT / f"{f.stem}-{size}.jpg", quality=80, optimize=True, progressive=True)
        r.save(OUT / f"{f.stem}-{size}.webp", quality=78, method=6)
    print("done:", f.stem)
