# Joplin RiteCare — Where to Start Finder (v1.4 — Live-Verified Statewide Missouri Pediatric Edition)

A **zero-PHI, mobile-first Progressive Web App (PWA)** helping Missouri families navigate children's speech, language, hearing, and **live-verified child/parent appointment transportation** across all 114 counties and St. Louis City.

---

## Live-Verified Pediatric & Policy Upgrades in v1.4

- **Joplin Transit Rebrand & URL Fix:** Updated to the current `joplinmo.gov` FLEX (formerly MAPS) & LINK (formerly Sunshine Lamp Trolley) page.
- **MO HealthNet NEMT Late-Ride & Escort Rules:** Added MTM's `"Where's My Ride?"` late-pickup line (`866-269-5944`, TTY 711) alongside the `We Care` complaint line (`866-436-0457`) and confirmed child rules (parent required under 17; 1 parent rides free under 21; IEP travel handled by school districts).
- **RideKC (June 2026 Fare Update):** Reflects RideKC's cashless fare structure (`$2` / `$4` daily cap, children 5 & under free, ages 6–18 half-price, RideKC Freedom riders free on fixed-route buses) plus IRIS microtransit rules (under 11 escorted by 12+; ages 7 & under require car seat/booster).
- **St. Louis Metro Transit (2026 Rider Guide) + SLCH Social Work:** Clarifies that Call-A-Ride charges regular fare for children at any age, requires adult supervision, rides PCAs free, and **supplies a car seat for age 4 & under / under 40 lbs when requested at booking**. Also adds **Via Metro STL** (under 13 accompanied by parent/guardian) and **St. Louis Children's Hospital Social Work** (`314-454-5437`).
- **City Utilities Springfield & Spanish Docs:** Clarifies kids under 5 ride city buses free (youth 5–18 `$1`), Access Express requires reserving seats for every child/PCA in advance, and Spanish users route directly to `cutransit.net/spanish/`.
- **JEFFTRAN & Handi-Wheels:** Distinguishes fixed-route (under 6 free with adult) vs. Handi-Wheels paratransit (under 5 free; all children must be accompanied by an adult).
- **All 7 Missouri Regions Selectable via UI or URL (`?region=`):**
  - `southwest`, `kc-west`, `northwest`, `central`, `northeast`, `stl-east`, `south-southeast` (combinable with `&lang=es`).

---

## Quick Verification & Local Preview

```powershell
# 1. Run all 9 automated pediatric, parity & zero-PHI guardrail tests
python -m unittest discover -s tests -v

# 2. Verify all 36 external links live
python scripts/check_links.py

# 3. Preview locally
python -m http.server 8080
```
