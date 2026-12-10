"""Discover N4 lesson pages and build a static GitHub Pages artifact (stdlib only)."""

import argparse
from html import escape
from html.parser import HTMLParser
from pathlib import Path
import shutil
import unicodedata
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]
LESSONS = ROOT / "N4" / "learningHTML"


class TitleParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_title = False
        self.parts = []

    def handle_starttag(self, tag, attrs):
        if tag == "title":
            self.in_title = True

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.parts.append(data)


def visible_file(path):
    parts = path.relative_to(LESSONS).parts
    return not any(part.startswith(".") for part in parts) and not any(
        LESSONS.joinpath(*parts[:i]).is_symlink() for i in range(len(parts) + 1)
    )


def render_index():
    cards = []
    pages = sorted(
        (p for p in LESSONS.rglob("*")
         if p.is_file() and p.suffix.lower() in {".html", ".htm"} and visible_file(p)),
        key=lambda p: unicodedata.normalize("NFC", p.as_posix()).casefold(),
    )
    for page in pages:
        parser = TitleParser()
        parser.feed(page.read_text(encoding="utf-8-sig"))
        title = " ".join("".join(parser.parts).split()) or page.stem
        href = quote(page.relative_to(ROOT).as_posix(), safe="/")
        filename = page.relative_to(LESSONS).as_posix()
        cards.append(
            f'        <li class="lesson"><a href="{href}">'
            f'<h2>{escape(title)}</h2><p>{escape(filename)}</p>'
            '<span>Mở bài học</span></a></li>'
        )
    template = (ROOT / "index.html").read_text(encoding="utf-8")
    before, rest = template.split("<!-- LESSONS:START -->", 1)
    _, after = rest.split("<!-- LESSONS:END -->", 1)
    return (before + "<!-- LESSONS:START -->\n" + "\n".join(cards)
            + "\n        <!-- LESSONS:END -->" + after), len(pages)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--refresh-index", action="store_true",
                        help="Also refresh the root index for local viewing")
    args = parser.parse_args()
    index, count = render_index()
    output = ROOT / "_site"
    if output.exists():
        shutil.rmtree(output)
    target = output / LESSONS.relative_to(ROOT)
    target.mkdir(parents=True)
    for source in LESSONS.rglob("*"):
        if source.is_file() and visible_file(source):
            destination = target / source.relative_to(LESSONS)
            destination.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(source, destination)
    (output / "index.html").write_text(index, encoding="utf-8")
    (output / ".nojekyll").touch()
    if args.refresh_index:
        (ROOT / "index.html").write_text(index, encoding="utf-8")
    print(f"Built {count} lesson links in {output}")


if __name__ == "__main__":
    main()
