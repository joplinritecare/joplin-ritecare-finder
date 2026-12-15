"""
Unit tests for scripts/check_links.py firewall & error handling.

Run with:
    pytest tests/
or (zero dependencies):
    python -m unittest discover -s tests -v
"""
import http.client
import importlib.util
import unittest
import urllib.error
from pathlib import Path
from unittest.mock import MagicMock, patch

SCRIPT_PATH = Path(__file__).resolve().parent.parent / "scripts" / "check_links.py"
spec = importlib.util.spec_from_file_location("check_links", SCRIPT_PATH)
check_links = importlib.util.module_from_spec(spec)
spec.loader.exec_module(check_links)


class TestCheckLinks(unittest.TestCase):
    def test_http_200_returns_ok(self):
        mock_resp = MagicMock()
        mock_resp.__enter__.return_value.getcode.return_value = 200
        with patch("urllib.request.urlopen", return_value=mock_resp):
            status, detail = check_links.check_url("https://example.org")
        self.assertEqual(status, "OK")
        self.assertEqual(detail, "HTTP 200")

    def test_http_404_returns_fail(self):
        err = urllib.error.HTTPError("https://example.org", 404, "Not Found", {}, None)
        with patch("urllib.request.urlopen", side_effect=err):
            status, _ = check_links.check_url("https://example.org")
        self.assertEqual(status, "FAIL")

    def test_http_403_returns_warn(self):
        err = urllib.error.HTTPError("https://example.org", 403, "Forbidden", {}, None)
        with patch("urllib.request.urlopen", side_effect=err):
            status, _ = check_links.check_url("https://example.org")
        self.assertEqual(status, "WARN")

    def test_remote_disconnected_returns_warn(self):
        with patch(
            "urllib.request.urlopen",
            side_effect=http.client.RemoteDisconnected("Remote end closed"),
        ):
            status, detail = check_links.check_url("https://www.moritecare.org/locations/")
        self.assertEqual(status, "WARN")
        self.assertIn("bot firewall", detail)

    def test_dns_error_returns_fail(self):
        with patch(
            "urllib.request.urlopen",
            side_effect=urllib.error.URLError("nodename nor servname provided"),
        ):
            status, _ = check_links.check_url("https://nonexistent.invalid")
        self.assertEqual(status, "FAIL")


if __name__ == "__main__":
    unittest.main()