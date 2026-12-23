import json
import tempfile
import unittest
from pathlib import Path
from urllib.parse import parse_qs

from scripts.recover_official_gem_ssbk_attachment import (
    BASE, LANDING, SEARCH, BIDS, FILENAME, GeM, find_attachment_urls, official, run
)

TOKEN = "0123456789abcdef0123456789abcdef"
PDF = b"%PDF-1.4\nmock official test payload\n"


class Response:
    def __init__(self, body, url, content_type="text/html"):
        self.body = body if isinstance(body, bytes) else body.encode()
        self.url = url
        self.headers = {"Content-Type": content_type}
    def read(self): return self.body
    def geturl(self): return self.url
    def __enter__(self): return self
    def __exit__(self, *_): return False


class FakeOpener:
    def __init__(self, wrong=False, page=None):
        self.requests, self.wrong, self.page = [], wrong, page
        self.csrf_seen = []
    def open(self, req, timeout=30):
        self.requests.append(req)
        url = req.full_url
        if url == LANDING:
            return Response(f"<script>var csrf_bd_gem_nk = '{TOKEN}';</script>", url)
        if url == SEARCH:
            form = parse_qs(req.data.decode())
            self.csrf_seen.append(form.get("csrf_bd_gem_nk", [""])[0])
            payload = json.loads(form["payload"][0])
            bid = payload["param"]["searchBid"]
            returned = "GEM/2026/B/0000000" if self.wrong else bid
            doc = {"b_bid_number": [returned], "b_id": ["7654321"], "bbt_title": ["Biology Kit"]}
            return Response(json.dumps({"code": 200, "response": {"response": {"numFound": 1, "docs": [doc]}}}), url, "application/json")
        if url.endswith("/showbidDocument/7654321"):
            body = self.page or f'<a href="/download/{FILENAME}">{FILENAME}</a>'
            return Response(body, url)
        if FILENAME in url:
            return Response(PDF, url, "application/pdf")
        raise AssertionError(f"Unexpected URL: {url}")


class GeMRecoveryTests(unittest.TestCase):
    def test_official_host_allowlist(self):
        self.assertTrue(official("https://bidplus.gem.gov.in/all-bids"))
        self.assertTrue(official("https://gem.gov.in"))
        self.assertFalse(official("https://tenderkart.in/file.pdf"))
        self.assertFalse(official("https://gem.gov.in.attacker.example/file.pdf"))

    def test_filename_link_requires_official_host(self):
        page = (f'<a href="/download/{FILENAME}">{FILENAME}</a>'
                f'<a href="https://tenderkart.in/{FILENAME}">mirror</a>').encode()
        urls, contexts = find_attachment_urls(page, f"{BASE}/showbidDocument/1")
        self.assertEqual(urls, [f"{BASE}/download/{FILENAME}"])
        self.assertGreaterEqual(len(contexts), 2)

    def test_exact_bid_only_then_pdf_hash(self):
        fake = FakeOpener()
        with tempfile.TemporaryDirectory() as d:
            report = run(Path(d), opener=fake) if False else None
            # Inject the controlled opener without changing network code.
            client = GeM()
            client.opener = fake
            import scripts.recover_official_gem_ssbk_attachment as module
            original = module.GeM
            module.GeM = lambda: client
            try:
                report = run(Path(d))
            finally:
                module.GeM = original
            self.assertEqual(report["status"], "OFFICIAL_PDF_BYTES_DOWNLOADED")
            self.assertEqual(report["bids"][0]["internal_bid_id"], "7654321")
            self.assertEqual(Path(report["bids"][0]["downloaded_attachment"]["path"]).read_bytes(), PDF)
            self.assertTrue(all(x == TOKEN for x in fake.csrf_seen))
            self.assertTrue((Path(d) / "recovery-report.json").exists())

    def test_mismatched_number_never_opens_bid_page(self):
        fake = FakeOpener(wrong=True)
        client = GeM()
        client.opener = fake
        import scripts.recover_official_gem_ssbk_attachment as module
        original = module.GeM
        module.GeM = lambda: client
        try:
            with tempfile.TemporaryDirectory() as d:
                report = run(Path(d))
        finally:
            module.GeM = original
        self.assertEqual(report["status"], "NO_EXACT_OFFICIAL_BID_RESPONSE")
        self.assertFalse(any("/showbidDocument/" in x.full_url for x in fake.requests))

    def test_external_attachment_is_never_downloaded(self):
        fake = FakeOpener(page=f'<a href="https://tenderkart.in/{FILENAME}">{FILENAME}</a>')
        client = GeM()
        client.opener = fake
        import scripts.recover_official_gem_ssbk_attachment as module
        original = module.GeM
        module.GeM = lambda: client
        try:
            with tempfile.TemporaryDirectory() as d:
                report = run(Path(d))
        finally:
            module.GeM = original
        self.assertEqual(report["status"], "EXACT_OFFICIAL_BID_FOUND_ATTACHMENT_NOT_DOWNLOADED")
        self.assertEqual(report["bids"][0]["attachment_candidate_urls"], [])
        self.assertFalse((Path(d) / FILENAME).exists())


if __name__ == "__main__":
    unittest.main()
