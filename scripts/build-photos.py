#!/usr/bin/env python3
"""Generate responsive WebP files for the published field photographs.

Usage: python3 scripts/build-photos.py "<folder with original photographs>"

Originals are only read, never modified or copied into the repository (the
repository is public and the folder also holds unpublished images). Output
goes to public/images/field/<id>-<width>.webp. EXIF metadata is dropped
(it can carry GPS position and device identifiers). Only photographs listed
in PUBLISHED are processed; add an entry here after the owner confirms an
image, then mirror it in data/photos.js.
"""
import os
import sys
from PIL import Image, ImageOps

# id -> (original filename, widths to generate). Widths never exceed the original.
PUBLISHED = {
    "river-bamboo-works": ("IMG_20240725_114742.jpg", [640, 1262]),
    "building-scaffold": ("IMG_20220324_131637.jpg", [640, 1262]),
    "ioe-conference": ("IMG_20231201_122653.jpg", [480, 708]),
    "waste-site": ("IMG_20231220_073029.jpg", [278]),
}

def main(src_dir):
    out_dir = os.path.join(os.path.dirname(__file__), "..", "public", "images", "field")
    os.makedirs(out_dir, exist_ok=True)
    for pid, (name, widths) in PUBLISHED.items():
        with Image.open(os.path.join(src_dir, name)) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            for w in widths:
                h = round(im.height * w / im.width)
                im.resize((w, h), Image.LANCZOS).save(
                    os.path.join(out_dir, f"{pid}-{w}.webp"), "WEBP", quality=72, method=6
                )
                print(f"{pid}-{w}.webp {w}x{h}")

if __name__ == "__main__":
    main(sys.argv[1])
