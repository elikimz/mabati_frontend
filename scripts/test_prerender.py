#!/usr/bin/env python3
"""Dependency-free checks for the generated Roof Solutions static site."""
from __future__ import annotations

import json
import re
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
SITE = "https://www.rollingmills.online"
errors: list[str] = []


def check(condition: bool, message: str) -> None:
    if not condition:
        errors.append(message)


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.title = ""
        self.in_title = False
        self.h1: list[str] = []
        self.in_h1 = False
        self.main_depth = 0
        self.main_count = 0
        self.main_words: list[str] = []
        self.metas: list[dict[str, str]] = []
        self.links: list[dict[str, str]] = []
        self.images: list[dict[str, str]] = []
        self.scripts: list[tuple[dict[str, str], str]] = []
        self._script_attrs: dict[str, str] | None = None
        self._script_text = ""
        self._inside_main = False

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        a = {k: (v or "") for k, v in attrs}
        if tag == "title":
            self.in_title = True
        elif tag == "h1":
            self.in_h1 = True
            self.h1.append("")
        elif tag == "main":
            self.main_count += 1
            self.main_depth += 1
        elif tag == "meta":
            self.metas.append(a)
        elif tag == "link":
            self.links.append(a)
        elif tag == "img":
            self.images.append(a)
        elif tag == "script":
            self._script_attrs = a
            self._script_text = ""

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self.in_title = False
        elif tag == "h1":
            self.in_h1 = False
        elif tag == "main" and self.main_depth:
            self.main_depth -= 1
        elif tag == "script" and self._script_attrs is not None:
            self.scripts.append((self._script_attrs, self._script_text))
            self._script_attrs = None
            self._script_text = ""

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.title += data
        if self.in_h1 and self.h1:
            self.h1[-1] += data
        if self.main_depth:
            self.main_words.append(data)
        if self._script_attrs is not None:
            self._script_text += data


def route_for_file(page: Path) -> str:
    rel = page.relative_to(DIST).as_posix()
    if rel == "index.html":
        return "/"
    return "/" + rel[:-5]


def target_exists(path: str) -> bool:
    if not path or path == "/":
        return (DIST / "index.html").is_file()
    clean = path.split("#", 1)[0]
    if clean.endswith("/"):
        clean = clean[:-1]
    if clean in ("/sitemap.xml", "/robots.txt"):
        return (DIST / clean.lstrip("/")).is_file()
    direct = DIST / clean.lstrip("/")
    if direct.is_file():
        return True
    return (DIST / f"{clean.lstrip('/')}.html").is_file()


if not DIST.is_dir():
    print("FAIL: dist/ is missing; run pnpm run build first.", file=sys.stderr)
    raise SystemExit(1)

pages = sorted(
    p for p in DIST.rglob("*.html")
    if p.name not in {"app.html", "404.html", "googlefdd32fe5766618709.html"}
)
check(len(pages) == 27, f"Expected 27 generated public route HTML files (including thank-you), got {len(pages)}")

seen_titles: set[str] = set()
canonicals: set[str] = set()
indexable: set[str] = set()
for page in pages:
    html = page.read_text(encoding="utf-8")
    p = PageParser()
    p.feed(html)
    route = route_for_file(page)
    label = route

    check('lang="en"' in html[:500], f"{label}: HTML language is not lang=en")
    check(bool(p.title.strip()), f"{label}: missing title")
    check(len(p.title.strip()) < 60, f"{label}: title is {len(p.title.strip())} chars (must be under 60)")
    check(p.title not in seen_titles, f"{label}: duplicate title {p.title!r}")
    seen_titles.add(p.title)
    descs = [m.get("content", "") for m in p.metas if m.get("name", "").lower() == "description"]
    check(len(descs) == 1, f"{label}: expected exactly one meta description, got {len(descs)}")
    if descs:
        check(0 < len(descs[0]) < 155, f"{label}: description length {len(descs[0])}, expected 1–154")
    check(not any(m.get("name", "").lower() == "keywords" for m in p.metas), f"{label}: meta keywords remains")
    check(len(p.h1) == 1 and bool(p.h1[0].strip()), f"{label}: expected exactly one non-empty H1, got {len(p.h1)}")
    check(p.main_count == 1, f"{label}: expected exactly one main landmark, got {p.main_count}")
    check(bool(re.search(r'<meta\s+http-equiv="content-language"\s+content="en-KE"', html, re.I)), f"{label}: missing en-KE content-language")
    alternates = {(link.get("hreflang"), link.get("href")) for link in p.links if link.get("rel", "").lower() == "alternate"}
    check(("en-KE", f"{SITE}{route}") in alternates, f"{label}: missing en-KE alternate URL")
    check(("x-default", f"{SITE}{route}") in alternates, f"{label}: missing x-default alternate URL")
    canon = [link.get("href", "") for link in p.links if link.get("rel", "").lower() == "canonical"]
    check(canon == [f"{SITE}{route}"], f"{label}: canonical mismatch: {canon}")
    if canon:
        canonicals.add(canon[0])
    robots = " ".join(m.get("content", "") for m in p.metas if m.get("name", "").lower() == "robots").lower()
    if route == "/thank-you":
        check("noindex" in robots, f"{label}: thank-you page must be noindex")
    else:
        check("noindex" not in robots, f"{label}: indexable route unexpectedly noindex")
        indexable.add(f"{SITE}{route}")
    visible_main = " ".join(p.main_words)
    count = len(re.findall(r"\b[\w’'-]+\b", visible_main))
    check(count >= 100 or route == "/thank-you", f"{label}: sparse main content ({count} words)")

    jsonld = [text for attrs, text in p.scripts if attrs.get("type", "").lower() == "application/ld+json"]
    check(bool(jsonld), f"{label}: missing JSON-LD")
    for n, value in enumerate(jsonld, 1):
        try:
            json.loads(value)
        except json.JSONDecodeError as exc:
            errors.append(f"{label}: JSON-LD block {n} invalid: {exc}")

    check("data-contact=\"call\"" in html and "data-contact=\"whatsapp\"" in html, f"{label}: missing call/WhatsApp contact actions")
    check("class=\"contact-bar\"" in html, f"{label}: missing mobile contact bar")
    check('href="/privacy-policy"' in html and 'href="/terms"' in html, f"{label}: privacy/terms footer link missing")
    check('AW-XXXXXXXXXX' in html and 'PASTE_CALL_LABEL' in html and 'PASTE_WHATSAPP_LABEL' in html and 'PASTE_QUOTE_LABEL' in html, f"{label}: Ads placeholders missing")
    check('/src/main.tsx' not in html and not re.search(r'<script[^>]+type="module"', html, re.I), f"{label}: app module script remains in static route HTML")
    check(not re.search(r'images\.unsplash\.com|randomuser\.me|images\.pexels\.com', html, re.I), f"{label}: external stock placeholder photo found")
    check(not re.search(r'\b(?:USD|\$\s?\d)', visible_main), f"{label}: USD-looking price found")

    for image in p.images:
        src = image.get("src", "")
        if src.startswith("/"):
            check((DIST / src.lstrip("/")).is_file(), f"{label}: missing image asset {src}")
        check(bool(image.get("width")) and bool(image.get("height")), f"{label}: img missing intrinsic width/height")
    for attrs in p.links:
        href = attrs.get("href", "")
        parsed = urlsplit(href)
        if parsed.scheme or href.startswith("//") or not parsed.path.startswith("/"):
            continue
        if parsed.path in {"/api/"} or parsed.path.startswith("/api/"):
            continue
        check(target_exists(parsed.path), f"{label}: broken internal link {href}")

# Route index, custom 404, robots and sitemap.
check((DIST / "404.html").is_file(), "custom 404.html is missing")
if (DIST / "404.html").is_file():
    not_found = (DIST / "404.html").read_text(encoding="utf-8")
    check("Page not found" in not_found and "Return home" in not_found, "custom 404 page content is incomplete")
    check(not re.search(r'data-prerendered="true"', not_found), "test expects the custom 404 to be independently generated")
check((DIST / "googlefdd32fe5766618709.html").is_file(), "existing Google verification HTML file was not preserved")

robots_path = DIST / "robots.txt"
check(robots_path.is_file(), "robots.txt is missing")
if robots_path.is_file():
    robots = robots_path.read_text(encoding="utf-8").lower()
    for bot in ("googlebot", "googlebot-image", "adsbot-google"):
        block = re.search(rf"user-agent:\s*{re.escape(bot)}\s*\n(.*?)(?=\nuser-agent:|\Z)", robots, re.S)
        check(bool(block) and bool(re.search(r"^allow:\s*/\s*$", block.group(1), re.M)), f"robots.txt does not allow {bot}")
    check(f"sitemap: {SITE}/sitemap.xml".lower() in robots, "robots.txt sitemap URL missing or non-canonical")

sitemap_path = DIST / "sitemap.xml"
check(sitemap_path.is_file(), "sitemap.xml is missing")
if sitemap_path.is_file():
    root = ET.parse(sitemap_path).getroot()
    ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9", "im": "http://www.google.com/schemas/sitemap-image/1.1"}
    locs: set[str] = set()
    for url in root.findall("sm:url", ns):
        loc = url.findtext("sm:loc", namespaces=ns) or ""
        locs.add(loc)
        check(bool(re.fullmatch(r"\d{4}-\d{2}-\d{2}", url.findtext("sm:lastmod", namespaces=ns) or "")), f"sitemap missing valid lastmod for {loc}")
        check(bool(url.findall("im:image", ns)), f"sitemap missing image entries for {loc}")
    check(locs == indexable, f"sitemap route mismatch (missing={sorted(indexable-locs)}, extra={sorted(locs-indexable)})")
    check(f"{SITE}/thank-you" not in locs, "noindex thank-you URL must not appear in sitemap")

css = DIST / "prerender.css"
check(css.is_file(), "prerender.css missing")
if css.is_file():
    check("prefers-reduced-motion" in css.read_text(encoding="utf-8"), "reduced-motion support missing from static CSS")

vercel_path = ROOT / "vercel.json"
if vercel_path.is_file():
    try:
        config = json.loads(vercel_path.read_text(encoding="utf-8"))
        check(config.get("cleanUrls") is True, "Vercel cleanUrls is not enabled")
        for rule in config.get("rewrites", []):
            src = rule.get("source", "")
            dest = rule.get("destination", "")
            check(src not in {"/(.*)", "/:path*", "/(.*).html"} and dest != "/index.html", f"broad fallback rewrite found: {rule}")
    except json.JSONDecodeError as exc:
        errors.append(f"vercel.json invalid JSON: {exc}")

if errors:
    print("PRERENDER TEST FAILURES:")
    for error in errors:
        print(f" - {error}")
    raise SystemExit(1)
print(f"PASS: {len(pages)} route HTML files; {len(indexable)} sitemap URLs; SEO, links, schema, robots, Ads hooks and custom 404 checks passed.")
