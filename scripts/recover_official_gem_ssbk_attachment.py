#!/usr/bin/env python3
"""Read-only probe for the official GeM SSBK attachment route."""
from __future__ import annotations

import hashlib
import html
import json
import os
import re
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlencode, urljoin, urlparse
from http.cookiejar import CookieJar
from urllib.request import HTTPCookieProcessor, Request, build_opener

BASE = "https://bidplus.gem.gov.in"
LANDING = f"{BASE}/all-bids"
SEARCH = f"{BASE}/all-bids-data"
FILENAME = "ssbk_with_microscope_2025-08-05-14-25-51_86314dd2325c4ac232b0ee8c2b920d97.pdf"
BIDS = ("GEM/2026/B/8080797", "GEM/2026/B/7876775")
MAX_BYTES = 40 * 1024 * 1024
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36"


def official(url: str) -> bool:
    host = (urlparse(url).hostname or "").lower()
    return host == "gem.gov.in" or host.endswith(".gem.gov.in")


def first(value) -> str:
    if isinstance(value, list):
        return str(value[0]) if value else ""
    return str(value) if value is not None else ""


class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links = []
        self.href = None
        self.label = []

    def handle_starttag(self, tag, attrs):
        attrs = {str(k).lower(): (v or "") for k, v in attrs}
        for key in ("href", "src", "data-url", "data-href", "data-file"):
            value = attrs.get(key, "")
            if value and FILENAME.lower() in unquote(html.unescape(value)).lower():
                self.links.append(value)
        if tag.lower() == "a":
            self.href, self.label = attrs.get("href"), []

    def handle_data(self, data):
        if self.href is not None:
            self.label.append(data)

    def handle_endtag(self, tag):
        if tag.lower() == "a" and self.href is not None:
            if FILENAME.lower() in " ".join(self.label).lower():
                self.links.append(self.href)
            self.href, self.label = None, []


class GeM:
    def __init__(self):
        self.opener = build_opener(HTTPCookieProcessor(CookieJar()))
        self.csrf = None

    def request(self, url, data=None, headers=None):
        h = {"User-Agent": UA, "Accept": "*/*"}
        if headers:
            h.update(headers)
        with self.opener.open(Request(url, data=data, headers=h), timeout=30) as r:
            return r.read(), r.geturl(), r.headers.get("Content-Type", "")

    def init(self):
        body, final, _ = self.request(LANDING, headers={"Accept": "text/html"})
        if not official(final):
            raise RuntimeError("GeM landing page redirected outside official domain")
        page = body.decode("utf-8", errors="replace")
        match = re.search(r"csrf_bd_gem_nk.*?['\"]([a-f0-9]{32})['\"]", page, re.I | re.S)
        if not match:
            raise RuntimeError("Expected GeM CSRF token not found on landing page")
        self.csrf = match.group(1)

    def post(self, payload):
        if not self.csrf:
            self.init()
        body = urlencode({
            "payload": json.dumps(payload, separators=(",", ":")),
            "csrf_bd_gem_nk": self.csrf,
        }).encode()
        raw, final, _ = self.request(SEARCH, data=body, headers={
            "Content-Type": "application/x-www-form-urlencoded",
            "Accept": "application/json",
            "Referer": LANDING,
            "Origin": BASE,
            "X-Requested-With": "XMLHttpRequest",
        })
        if not official(final):
            raise RuntimeError("GeM search redirected outside official domain")
        return json.loads(raw.decode("utf-8"))

    def find_exact(self, bid):
        docs, attempts = {}, []
        for status in ("ongoing_bids", "bidrastatus"):
            payload = {
                "page": 1,
                "param": {"searchBid": bid, "searchType": "fullText"},
                "filter": {
                    "bidStatusType": status,
                    "byType": "all",
                    "highBidValue": "",
                    "byEndDate": {"from": "", "to": ""},
                    "sort": "Bid-End-Date-Latest",
                },
            }
            data = self.post(payload)
            nested = data.get("response", {}).get("response", {})
            rows = nested.get("docs", []) if isinstance(nested, dict) else []
            attempts.append({
                "bid_status": status,
                "response_code": data.get("code"),
                "total_results": nested.get("numFound", 0) if isinstance(nested, dict) else 0,
            })
            for row in rows if isinstance(rows, list) else []:
                if isinstance(row, dict) and first(row.get("b_bid_number")) == bid:
                    bid_id = first(row.get("b_id"))
                    if bid_id:
                        docs[bid_id] = row
        return attempts, list(docs.items())

    def bid_page(self, bid_id):
        url = f"{BASE}/showbidDocument/{bid_id}"
        body, final, content_type = self.request(url, headers={"Accept": "text/html,application/xhtml+xml"})
        if not official(final):
            raise RuntimeError("Bid page redirected outside official GeM domain")
        return body, final, content_type

    def pdf(self, url):
        if not official(url):
            raise RuntimeError("Refusing a non-GeM attachment URL")
        body, final, content_type = self.request(url, headers={"Accept": "application/pdf,*/*"})
        if not official(final):
            raise RuntimeError("Attachment redirected outside official GeM domain")
        if len(body) > MAX_BYTES:
            raise RuntimeError("Attachment exceeds 40 MiB safety limit")
        if not body.startswith(b"%PDF-"):
            raise RuntimeError("Official link did not return PDF bytes")
        return body, final, content_type


def find_attachment_urls(page: bytes, page_url: str):
    source = page.decode("utf-8", errors="replace")
    parser = LinkParser()
    parser.feed(source)
    urls = []
    for raw in parser.links:
        target = urljoin(page_url, html.unescape(raw).replace("\\/", "/"))
        path = unquote(urlparse(target).path).lower()
        if FILENAME.lower() in path and official(target) and target not in urls:
            urls.append(target)
    contexts, pos = [], 0
    lower = source.lower()
    while True:
        i = lower.find(FILENAME.lower(), pos)
        if i < 0:
            break
        contexts.append(source[max(0, i - 250): i + len(FILENAME) + 350])
        pos = i + len(FILENAME)
    return urls, contexts


def save_report(folder: Path, report):
    folder.mkdir(parents=True, exist_ok=True)
    (folder / "recovery-report.json").write_text(
        json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(json.dumps({
        "status": report.get("status"),
        "bids": [{
            "bid_number": b.get("bid_number"),
            "exact_match_count": b.get("exact_match_count", 0),
            "internal_bid_id": b.get("internal_bid_id"),
            "status": b.get("status"),
            "attachment_bytes": (b.get("downloaded_attachment") or {}).get("bytes"),
            "sha256": (b.get("downloaded_attachment") or {}).get("sha256"),
            "error": b.get("error"),
        } for b in report.get("bids", [])],
        "error": report.get("error"),
    }, ensure_ascii=False))


def run(folder: Path):
    report = {
        "checked_at_utc": datetime.now(timezone.utc).isoformat(),
        "official_host": BASE,
        "expected_attachment_filename": FILENAME,
        "bid_numbers": list(BIDS),
        "status": "STARTED",
        "bids": [],
        "boundary": "Read-only public search. Only an exact full bid-number match and a file served by official *.gem.gov.in hosts are accepted. No cookies or CSRF values are emitted.",
    }
    client = GeM()
    try:
        client.init()
    except Exception as e:
        report.update(status="OFFICIAL_GEM_SESSION_UNAVAILABLE", error=f"{type(e).__name__}: {e}")
        save_report(folder, report)
        return report

    any_exact, any_pdf, seen_urls = False, False, set()
    for bid in BIDS:
        row = {"bid_number": bid, "attempts": [], "exact_match_count": 0}
        try:
            attempts, docs = client.find_exact(bid)
            row["attempts"] = attempts
            row["exact_match_count"] = len(docs)
            if len(docs) != 1:
                row["status"] = "EXACT_BID_NOT_UNIQUELY_RESOLVED"
                report["bids"].append(row)
                continue
            any_exact = True
            bid_id, doc = docs[0]
            row.update(
                internal_bid_id=bid_id,
                returned_bid_number=first(doc.get("b_bid_number")),
                returned_title=first(doc.get("bbt_title")),
                official_bid_document_url=f"{BASE}/showbidDocument/{bid_id}",
            )
            page, final, ctype = client.bid_page(bid_id)
            row["official_page_final_url"] = final
            row["official_page_content_type"] = ctype
            (folder / f"bid-{bid_id}-official-page.html").write_bytes(page)
            urls, contexts = find_attachment_urls(page, final)
            row["attachment_candidate_urls"] = urls
            row["filename_contexts"] = contexts
            row["status"] = "EXACT_BID_FOUND_ATTACHMENT_NOT_LINKED" if not urls else "EXACT_BID_AND_ATTACHMENT_LINK_FOUND"
            for url in urls:
                if url in seen_urls:
                    continue
                seen_urls.add(url)
                try:
                    pdf, pdf_final, pdf_type = client.pdf(url)
                    target = folder / FILENAME
                    target.write_bytes(pdf)
                    row["downloaded_attachment"] = {
                        "filename": FILENAME,
                        "bytes": len(pdf),
                        "sha256": hashlib.sha256(pdf).hexdigest(),
                        "final_url": pdf_final,
                        "content_type": pdf_type,
                        "path": str(target),
                    }
                    row["status"] = "OFFICIAL_PDF_BYTES_DOWNLOADED"
                    any_pdf = True
                    break
                except Exception as e:
                    row.setdefault("attachment_errors", []).append(f"{type(e).__name__}: {e}")
            report["bids"].append(row)
        except Exception as e:
            row.update(status="OFFICIAL_BID_LOOKUP_FAILED", error=f"{type(e).__name__}: {e}")
            report["bids"].append(row)
    report["status"] = (
        "OFFICIAL_PDF_BYTES_DOWNLOADED" if any_pdf else
        "EXACT_OFFICIAL_BID_FOUND_ATTACHMENT_NOT_DOWNLOADED" if any_exact else
        "NO_EXACT_OFFICIAL_BID_RESPONSE"
    )
    save_report(folder, report)
    return report


if __name__ == "__main__":
    output = Path(os.environ.get("LABVERSE_GEM_RECOVERY_OUTPUT", "artifacts/gem-source-recovery"))
    result = run(output)
    raise SystemExit(0 if result.get("status") else 1)
