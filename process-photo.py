#!/usr/bin/env python3
"""
Drop your solo photo into this project folder as: src/assets/photo-raw.jpg
Then run: python3 process-photo.py
"""
import sys
from pathlib import Path

src = Path(__file__).parent / "src/assets/photo-raw.jpg"
out = Path(__file__).parent / "src/assets/profile.png"

if not src.exists():
    print(f"❌  File not found: {src}")
    print("     Save your photo as:  src/assets/photo-raw.jpg  then re-run.")
    sys.exit(1)

print("📷  Processing photo...")
from PIL import Image
from rembg import remove

img = Image.open(src)
w, h = img.size

# Crop to upper body (top 75% of height)
upper = img.crop((0, 0, w, int(h * 0.75)))
result = remove(upper)
result.save(out)
print(f"✅  Saved → {out}  ({result.size[0]}×{result.size[1]}px)")
print("     Refresh the browser to see your photo in the hero section.")
