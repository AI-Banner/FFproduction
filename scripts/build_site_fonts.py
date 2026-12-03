"""Rebuild the licensed site font after changing Korean copy (requires fontTools).

Run: python scripts/build_site_fonts.py
Original fonts: Pretendard v1.3.9, SIL OFL 1.1. Original outlines are preserved;
subset fonts use a different internal family name to respect the reserved name.
"""
from io import BytesIO
from pathlib import Path
from urllib.request import urlopen
import html
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
SOURCE = "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/packages/pretendard/dist/web/static/woff/"

def main():
    files = [ROOT / "index.html", ROOT / "portfolio.html", ROOT / "assets/portfolio/portfolio-links.json"]
    files.extend((ROOT / "scripts").glob("*.js"))
    text = html.unescape("".join(p.read_text(encoding="utf-8") for p in files))
    text += "".join(chr(i) for i in range(32, 127))
    for weight, name in [(400, "Regular"), (500, "Medium"), (600, "SemiBold"), (700, "Bold"), (800, "ExtraBold"), (900, "Black")]:
        with urlopen(SOURCE + "Pretendard-" + name + ".woff", timeout=30) as response:
            font = TTFont(BytesIO(response.read()))
        options = subset.Options()
        options.name_IDs = ["*"]
        options.name_legacy = True
        options.name_languages = ["*"]
        worker = subset.Subsetter(options=options)
        worker.populate(text=text)
        worker.subset(font)
        for record in font["name"].names:
            replacement = {1: "FF Site Sans", 2: str(weight), 4: f"FF Site Sans {weight}", 6: f"FFSiteSans-{weight}", 16: "FF Site Sans", 17: str(weight)}.get(record.nameID)
            if replacement:
                record.string = replacement.encode(record.getEncoding())
        font.flavor = "woff"
        font.save(ROOT / "assets" / f"pretendard-site-{weight}.woff")
    print("Updated six site font subsets; keep assets/Pretendard-LICENSE.txt.")

if __name__ == "__main__":
    main()
