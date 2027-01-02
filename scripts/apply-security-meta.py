#!/usr/bin/env python3
"""Build first-party CSP metadata for GitHub Pages HTML; preserves SEO markup.

Run at the end of a publication build so inline script hashes reflect final HTML.
Use --check in release validation, and do not apply to non-public previews.
This is browser-side policy only, not a WAF or HTTP response header.
"""
from pathlib import Path
import argparse
import base64
import hashlib
import html
import re
from urllib.parse import urlsplit
from html.parser import HTMLParser

ROOT = Path(__file__).resolve().parents[1]
MARKER = re.compile(r'<meta\b[^>]*\bdata-anthrise-security="[^"]+"[^>]*>\n?', re.I)
HEAD = re.compile(r'<head(?:\s[^>]*)?>', re.I)
CHARSET = re.compile(r'\s*<meta\b[^>]*\bcharset\s*=\s*[^>]+>', re.I)

class InlineScripts(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.capture = False
        self.parts = []
        self.hashes = set()
        self.external = []

    def handle_starttag(self, tag, attrs):
        if tag != "script":
            return
        a = dict(attrs)
        kind = (a.get("type") or "").lower().strip()
        src = a.get("src")
        if src:
            parsed = urlsplit(src)
            # Relative script paths are first-party. Reject other hosts, data,
            # javascript and protocol-relative URLs unless reviewed explicitly.
            if (parsed.scheme or parsed.netloc) and not (
                parsed.scheme == "https" and parsed.netloc == "anthrise-tech.com"
            ):
                self.external.append(src)
        self.capture = not src and kind in ("", "module", "text/javascript", "application/javascript")
        self.parts = []

    def handle_data(self, data):
        if self.capture:
            self.parts.append(data)

    def handle_endtag(self, tag):
        if tag == "script" and self.capture:
            payload = "".join(self.parts).encode("utf-8")
            if payload.strip():
                self.hashes.add("'sha256-" + base64.b64encode(hashlib.sha256(payload).digest()).decode() + "'")
            self.capture = False
            self.parts = []

def transform(original):
    clean = MARKER.sub("", original)
    head = HEAD.search(clean)
    if not head:
        # HTML permits an omitted head tag: insert into its implicit head.
        head = re.search(r"<html(?:\s[^>]*)?>", clean, re.I)
    if not head:
        raise ValueError("No HTML/head element")
    scripts = InlineScripts()
    scripts.feed(clean)
    if scripts.external:
        raise ValueError("Unexpected external executable scripts: " + ", ".join(scripts.external))
    policy = "; ".join([
        "default-src 'self'",
        "script-src 'self'" + ((" " + " ".join(sorted(scripts.hashes))) if scripts.hashes else ""),
        "script-src-attr 'none'",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data: blob:",
        "font-src 'self' data:",
        "media-src 'self' blob: data:",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self' mailto:",
        "frame-src 'self'",
        "worker-src 'self' blob:",
        "manifest-src 'self'",
    ])
    offset = head.end()
    charset = CHARSET.match(clean, offset)
    if charset:
        offset = charset.end()
    csp = '<meta data-anthrise-security="csp" http-equiv="Content-Security-Policy" content="' + html.escape(policy, quote=True) + '">\n'
    if not re.search(r'<meta\b[^>]*\bname\s*=\s*["\x27]referrer["\x27]', clean, re.I):
        csp += '<meta data-anthrise-security="referrer" name="referrer" content="strict-origin-when-cross-origin">\n'
    result = clean[:offset] + csp + clean[offset:]
    return result

def run(root, check=False):
    count = 0
    changed = []
    for p in sorted(root.rglob("*.html")):
        if any(part.startswith(".") or part.startswith("_qa") for part in p.relative_to(root).parts):
            continue
        original = p.read_text("utf-8")
        updated = transform(original)
        if updated != original:
            changed.append(p.relative_to(root))
            if not check:
                p.write_text(updated, "utf-8")
        count += 1
    print(f"{count} HTML pages examined; {len(changed)} {'need policy update' if check else 'updated'}")
    return 1 if check and changed else 0

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--root", type=Path, default=ROOT)
    args = parser.parse_args()
    raise SystemExit(run(args.root.resolve(), args.check))
