"""
Automated verification tests for Joplin RiteCare: Where to Start Finder (v1.4).

Run with:
    pytest tests/test_finder.py
or (zero dependencies):
    python -m unittest discover -s tests -v
"""
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PHONE_PATTERN = re.compile(r"^\d{3}-\d{3}-\d{4}$")
EXPECTED_REGIONS = [
    "southwest",
    "kc-west",
    "northwest",
    "central",
    "northeast",
    "stl-east",
    "south-southeast",
]


def collect_urls(obj):
    urls = []
    if isinstance(obj, dict):
        for v in obj.values():
            urls.extend(collect_urls(v))
    elif isinstance(obj, list):
        for item in obj:
            urls.extend(collect_urls(item))
    elif isinstance(obj, str) and (obj.startswith("http://") or obj.startswith("https://")):
        urls.append(obj)
    return urls


class TestRiteCareFinder(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.raw_content = (ROOT / "data" / "content.json").read_text(encoding="utf-8")
        cls.content = json.loads(cls.raw_content)
        cls.swa = json.loads((ROOT / "staticwebapp.config.json").read_text(encoding="utf-8"))
        cls.manifest = json.loads((ROOT / "manifest.json").read_text(encoding="utf-8"))
        cls.html = (ROOT / "index.html").read_text(encoding="utf-8")
        cls.js = (ROOT / "js" / "app.js").read_text(encoding="utf-8")

    def test_ui_and_statewide_transport_parity(self):
        en_keys = set(self.content["ui"]["en"].keys())
        es_keys = set(self.content["ui"]["es"].keys())
        self.assertEqual(en_keys, es_keys, "EN and ES top-level UI keys must match")

        en_t = self.content["ui"]["en"]["transportSection"]
        es_t = self.content["ui"]["es"]["transportSection"]
        self.assertEqual(set(en_t.keys()), set(es_t.keys()), "EN and ES transportSection keys must match")
        self.assertEqual(len(en_t["familyRules"]), len(es_t["familyRules"]))
        self.assertEqual(len(en_t["nemtPlans"]), len(es_t["nemtPlans"]))
        self.assertEqual(len(en_t["statewideOptions"]), len(es_t["statewideOptions"]))
        self.assertEqual([r["id"] for r in en_t["regions"]], EXPECTED_REGIONS)
        self.assertEqual([r["id"] for r in es_t["regions"]], EXPECTED_REGIONS)

        for r_en, r_es in zip(en_t["regions"], es_t["regions"]):
            self.assertEqual(
                len(r_en["providers"]),
                len(r_es["providers"]),
                f"Provider count mismatch in region {r_en['id']}",
            )

    def test_every_provider_has_child_parent_policy(self):
        for lang in ("en", "es"):
            t = self.content["ui"][lang]["transportSection"]
            self.assertTrue(len(t["familyRules"]) >= 4)
            self.assertTrue(len(t["nemtChildPolicy"].strip()) > 20)
            for region in t["regions"]:
                self.assertTrue(len(region["providers"]) >= 2, f"Region {region['id']} should have >=2 providers")
                for prov in region["providers"]:
                    self.assertIn("childPolicy", prov, f"Missing childPolicy on {prov['name']} ({lang})")
                    self.assertTrue(len(prov["childPolicy"].strip()) > 15)

    def test_pediatric_hospitals_and_2026_updates_included(self):
        self.assertNotIn("Phelps Health", self.raw_content)
        self.assertNotIn("joplinmo.org/365", self.raw_content)
        self.assertIn("joplinmo.gov/roads-transportation/public-transit/flex-service", self.raw_content)
        self.assertIn("St. Louis Children's Hospital", self.raw_content)
        self.assertIn("Children's Mercy", self.raw_content)
        self.assertIn("866-269-5944", self.raw_content)

    def test_no_citation_markers_leaked_in_files(self):
        for path in [ROOT / "data" / "content.json", ROOT / "index.html", ROOT / "js" / "app.js", ROOT / "README.md"]:
            text = path.read_text(encoding="utf-8")
            self.assertNotIn("[cite:", text, f"Citation tag leaked into {path.name}")

    def test_all_roadmaps_resolve_in_en_and_es(self):
        resources = self.content["resources"]
        for age_id, worries in self.content["roadmaps"].items():
            for worry_id, cfg in worries.items():
                self.assertTrue(len(cfg["cards"]) >= 3, f"Expected >=3 cards for {age_id}/{worry_id}")
                for card_key in cfg["cards"]:
                    self.assertIn(card_key, resources, f"Missing resource key {card_key}")
                    self.assertIn("en", resources[card_key])
                    self.assertIn("es", resources[card_key])
                self.assertIn("en", cfg["tip"])
                self.assertIn("es", cfg["tip"])

    def test_all_urls_use_https(self):
        urls = collect_urls(self.content)
        self.assertGreaterEqual(len(set(urls)), 35, "Expected core + all 7 Missouri regions HTTPS URLs")
        for url in urls:
            self.assertTrue(url.startswith("https://"), f"Non-HTTPS URL found: {url}")

    def test_phone_numbers_valid_format(self):
        for lang in ("en", "es"):
            t = self.content["ui"][lang]["transportSection"]
            for plan in t["nemtPlans"]:
                self.assertRegex(plan["phone"], PHONE_PATTERN)
            for region in t["regions"]:
                for prov in region["providers"]:
                    self.assertRegex(prov["phone"], PHONE_PATTERN, f"Bad phone in {region['id']}: {prov['name']}")
            for opt in t["statewideOptions"]:
                self.assertRegex(opt["phone"], PHONE_PATTERN)

        for key, langs in self.content["resources"].items():
            for lang, entry in langs.items():
                if "phone" in entry:
                    self.assertRegex(entry["phone"], PHONE_PATTERN, f"Bad phone in {key}.{lang}")

    def test_zero_phi_and_no_tracking_guardrails(self):
        forbidden_html = ["<form", "<input", "googletagmanager", "google-analytics"]
        for token in forbidden_html:
            self.assertNotIn(token, self.html.lower(), f"Forbidden token in HTML: {token}")

        forbidden_js = ["localStorage", "sessionStorage", "document.cookie", "indexedDB"]
        for token in forbidden_js:
            self.assertNotIn(token, self.js, f"Forbidden storage API in app.js: {token}")

        headers = self.swa["globalHeaders"]
        self.assertIn("form-action 'none'", headers["Content-Security-Policy"])
        self.assertEqual(headers["Referrer-Policy"], "no-referrer")
        self.assertEqual(headers["X-Frame-Options"], "DENY")

    def test_html_ids_referenced_by_js_exist(self):
        referenced_ids = set(re.findall(r'getElementById\("([^"]+)"\)', self.js))
        for elem_id in referenced_ids:
            self.assertIn(f'id="{elem_id}"', self.html, f"Missing element id in index.html: {elem_id}")


if __name__ == "__main__":
    unittest.main()
