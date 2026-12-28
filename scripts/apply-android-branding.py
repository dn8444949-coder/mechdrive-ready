from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
RES = ROOT / "android" / "app" / "src" / "main" / "res"
SRC_ICON = ROOT / "icon-512.png"
if not SRC_ICON.exists():
    SRC_ICON = ROOT / "logo-mdr.jpg"

img = Image.open(SRC_ICON).convert("RGBA")

MIPMAP_SIZES = {
    "mipmap-mdpi": (48, 108),
    "mipmap-hdpi": (72, 162),
    "mipmap-xhdpi": (96, 216),
    "mipmap-xxhdpi": (144, 324),
    "mipmap-xxxhdpi": (192, 432),
}

for folder, (icon_px, fg_px) in MIPMAP_SIZES.items():
    out_dir = RES / folder
    if not out_dir.exists():
        continue
    resized = img.resize((icon_px, icon_px), Image.Resampling.LANCZOS)
    resized.save(out_dir / "ic_launcher.png", "PNG")
    resized.save(out_dir / "ic_launcher_round.png", "PNG")

    fg_canvas = Image.new("RGBA", (fg_px, fg_px), (255, 255, 255, 255))
    inner = int(fg_px * 0.64)
    fg_logo = img.resize((inner, inner), Image.Resampling.LANCZOS)
    offset = ((fg_px - inner) // 2, (fg_px - inner) // 2)
    fg_canvas.paste(fg_logo, offset, fg_logo)
    fg_canvas.save(out_dir / "ic_launcher_foreground.png", "PNG")

for splash_path in RES.glob("drawable*/splash.png"):
    with Image.open(splash_path) as existing:
        w, h = existing.size
    canvas = Image.new("RGBA", (w, h), (20, 27, 36, 255))
    logo_size = max(72, min(w, h) // 3)
    splash_logo = img.resize((logo_size, logo_size), Image.Resampling.LANCZOS)
    canvas.paste(splash_logo, ((w - logo_size) // 2, (h - logo_size) // 2), splash_logo)
    canvas.save(splash_path, "PNG")

strings_xml = RES / "values" / "strings.xml"
if strings_xml.exists():
    text = strings_xml.read_text(encoding="utf-8")
    import re
    text = re.sub(r'(<string name="app_name">)[^<]*(</string>)', r'\1MechDrive Ready\2', text)
    text = re.sub(r'(<string name="title_activity_main">)[^<]*(</string>)', r'\1MechDrive Ready\2', text)
    strings_xml.write_text(text, encoding="utf-8")

print("APPLIED_ANDROID_BRANDING_OK")
