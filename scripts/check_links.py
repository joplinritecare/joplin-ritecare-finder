#!/usr/bin/env python3
"""
Automated Link Checker for Joplin RiteCare: Where to Start Finder (v1.4.1).

Extracts every HTTP/HTTPS URL from data/content.json and verifies it is live.
Used both locally and by .github/workflows/link-check.yml (semi-annual audit).

Usage:
    python scripts/check_links.py
"""
import http.client
import json
import sys
import urllib.error
import urllib.request
from pathlib import Path

CONTENT_PATH = Path(__file__).resolve().parent.parent / "data" / "content.json"
TIMEOUT_SECONDS = 15
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/131.0.0.0 Safari/537.36"
    ),
    "Accept": "text/html,application/xhtml+xml,application/pdf;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
}


def extract_urls(obj, path=""):
    """Recursively collect (json_path, url) tuples from content.json."""
    found = []
    if isinstance(obj, dict):
        for k, v in obj.items():
            found.extend(extract_urls(v, f"{path}.{k}" if path else k))
    elif isinstance(obj, list):
        for idx, item in enumerate(obj):
            found.extend(extract_urls(item, f"{path}[{idx}]"))
    elif isinstance(obj, str) and (obj.startswith("http://") or obj.startswith("https://")):
        found.append((path, obj))
    return found


def check_url(url):
    """Return (status_category, detail) where category is OK, WARN, or FAIL."""
    for method in ("HEAD", "GET"):
        req = urllib.request.Request(url, headers=HEADERS, method=method)
        try:
            with urllib.request.urlopen(req, timeout=TIMEOUT_SECONDS) as resp:
                code = resp.getcode()
                if 200 <= code < 400:
                    return ("OK", f"HTTP {code}")
                return ("FAIL", f"HTTP {code}")
        except urllib.error.HTTPError as err:
            if method == "HEAD" and err.code in (403, 405, 501):
                continue
            if err.code == 403:
                return ("WARN", "HTTP 403 (bot protection — verify manually in browser)")
            if err.code == 429:
                return ("WARN", "HTTP 429 (rate limited — verify manually)")
            return ("FAIL", f"HTTP {err.code} {err.reason}")
        except http.client.RemoteDisconnected:
            if method == "HEAD":
                continue
            return ("WARN", "Connection closed by server (likely bot firewall — verify manually)")
        except urllib.error.URLError as exc:
            if method == "HEAD":
                continue
            if isinstance(exc.reason, http.client.RemoteDisconnected):
                return ("WARN", "Connection closed by server (likely bot firewall — verify manually)")
            return ("FAIL", f"Connection error: {exc.reason}")
        except Exception as exc:
            if method == "HEAD":
                continue
            return ("FAIL", f"Connection error: {exc}")
    return ("FAIL", "Unknown failure")


def main():
    if not CONTENT_PATH.exists():
        print(f"ERROR: Could not find {CONTENT_PATH}", file=sys.stderr)
        sys.exit(2)

    data = json.loads(CONTENT_PATH.read_text(encoding="utf-8"))
    url_entries = extract_urls(data)

    by_url = {}
    for jpath, url in url_entries:
        by_url.setdefault(url, []).append(jpath)

    print(f"Checking {len(by_url)} unique URLs from {CONTENT_PATH.name}...\n")

    failures = []
    warnings = []
    for url, paths in by_url.items():
        status, detail = check_url(url)
        print(f"[{status:4s}] {detail:28s} | {url}")
        if status == "FAIL":
            failures.append((url, detail, paths))
        elif status == "WARN":
            warnings.append((url, detail, paths))

    print("\n--- Summary ---")
    print(f"Total unique URLs: {len(by_url)}")
    print(f"Warnings (manual check): {len(warnings)}")
    print(f"Hard failures (broken):  {len(failures)}")

    report_path = Path("link-check-report.md")
    lines = ["# Joplin RiteCare Link Audit Report\n"]
    if failures:
        lines.append("## Broken Links (Action Required)\n")
        for url, detail, paths in failures:
            lines.append(f"- **{url}** — `{detail}` (used in: `{', '.join(paths)}`)")
    if warnings:
        lines.append("\n## Warnings (Verify Manually in Browser)\n")
        for url, detail, paths in warnings:
            lines.append(f"- **{url}** — `{detail}` (used in: `{', '.join(paths)}`)")
    if not failures and not warnings:
        lines.append("All external links passed verification.")
    report_path.write_text("\n".join(lines) + "\n", encoding="utf-8")

    if failures:
        sys.exit(1)
    sys.exit(0)


if __name__ == "__main__":
    main()