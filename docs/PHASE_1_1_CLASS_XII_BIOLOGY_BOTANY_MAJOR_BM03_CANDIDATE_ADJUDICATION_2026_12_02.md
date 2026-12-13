# Phase 1.1 — Class XII Biology Botany Major BM-03 candidate adjudication
Date: 2026-12-02
Task: RBSE-XII-BIO-BM-03 — Plant population density by quadrat method

## Source and identity
- RBSE practical-register row ordinal 16; file 12_2027_copy.pdf; PDF pages 144–147.
- The source crosswalk retains one register row to one canonical task and the existing BOTANY_MAJOR_ANY_ONE group.
- Registered upload fingerprint: 18,279,805 bytes; SHA-256 2249c6233817ba625460a97b1fab829d57d5ce6842a19bb12be80794c40e7e34. Official-byte identity remains NOT_VERIFIED; page-image review is recorded in the existing crosswalk.
- The existing Biology-with-microscope index audit contains 177 rows. The ten candidate labels are index-confirmed against historical upload SHA-256 9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb. This does not authenticate the upload against official NCERT bytes or grant reuse rights.

## Candidate adjudication
All ten pre-existing candidate IDs were joined to the specification catalogue, index/detail audit, stockroom task links and asset provenance/licence manifest. The source item IDs already present on the dashboard were preserved exactly.

| Existing candidate | Catalogue label | Decision | Evidence boundary |
|---|---|---|---|
| NCERT-BIO-WM-SPEC-013 | All-Pins | Possible role/variant | Potential marking aid only; sharp points; not a quadrat frame |
| NCERT-BIO-WM-SPEC-035 | Tags | Possible role/variant | Potential labelling only; no source-defined tag protocol |
| NCERT-BIO-WM-SPEC-036 | Rope | Possible role/variant | Generic field marking only; 4 m does not define quadrat geometry |
| NCERT-BIO-WM-SPEC-038 | Herbarium Sheets | No verified equivalent | Herbarium/voucher preparation is not specified |
| NCERT-BIO-WM-SPEC-040 | Graph Paper | Possible role/variant | Potential later data plotting only; no measured dataset |
| NCERT-BIO-WM-SPEC-052 | Nails | Possible role/variant | Possible generic fixing only; sharp points and no approved method |
| NCERT-BIO-WM-SPEC-058 | Magnifying Glass | No verified equivalent | No magnification step is specified for density measurement |
| NCERT-BIO-WM-SPEC-068 | Plastic Boxes | No verified equivalent | No collection/storage step is specified |
| NCERT-BIO-WM-SPEC-072 | Measuring Tape | Possible role/variant | Measurement aid only; no quadrat side length/area defined |
| NCERT-BIO-WM-SPEC-078 | Digital Balance (Pocket) | No verified equivalent | Mass measurement is not a demonstrated population-count role |

**Result:** 0 direct source-label candidates, 6 possible role/variant candidates and 4 no-verified-equivalent decisions. No exact quadrat frame, field sampling kit or task-ready dataset is established by these ten rows. All ten remain NOT_PROMOTED / NOT_APPROVED; exact catalogue item IDs are blank and physical stock remains NOT_ESTABLISHED.

The existing index/detail audit records visual checks on two detail pages (All-Pins, PDF page 22; Nails, PDF page 64). The other eight detail pages remain NOT_VISUALLY_CHECKED_THIS_PASS. All ten index labels are recorded as visually confirmed in the historical index audit; OCR/index evidence is not treated as a detail-page or official-source authentication.

## Explicit requirement gaps
1. **Quadrat frame geometry and dimensions:** no catalogue item identifies a frame or establishes shape, material, side length or area. Rope, pins and nails are not silently combined into a frame.
2. **Field sampling design and replication:** no approved source defines the site selection, quadrat placement pattern, number of quadrats, replication or inclusion rules.
3. **Species identity and observation dataset:** no species, location, count sheet or field dataset is established by the task crosswalk.
4. **Area denominator, calculation and result validation:** no task-specific approved area, reporting unit, calculation checks or reference result is registered.
5. **Official source identity, rights and qualified review:** RBSE official-byte identity is unverified; NCERT upload equality and reuse rights remain open; Biology and lab-safety review is required.

No quadrat dimensions, field species, sampling coordinates/layout, replicate count, observations, quantities, measurement values, density result, safety permission or procedure was invented. Candidate IDs were not added to or removed from the canonical catalogue. Sharp-point warnings on All-Pins and Nails remain visible.

## Dashboard, validation and gates
- Added this task-scoped decision ledger and a dedicated Node validator.
- Linked the ledger and its counts to the existing BM-03 dashboard task without changing its task ID, candidate sourceItemIds or practical-register row link.
- Wired the BM-03 validator into scientific source-data CI on push and pull request.
- All records remain candidate-only; source authentication, rights, expert review, procurement and task-specific safety are separate unresolved gates. No 3D asset or scientific runtime is implemented by this work unit.
- Phase 1.1 remains IN PROGRESS. Phase 2 remains BLOCKED pending authoritative procedure/source provenance, rights, identity-specific hazard evidence and qualified review. Phase 4.1 remains IN PROGRESS with four qualified subject-review conflicts. Real 3D assets and scientific runtime remain NOT STARTED.

Implementation commit: https://github.com/snchat78-svg/LabVerse/commit/320ee51681fbb972c74252a941311a04cb228309
Safety-note correction commit: https://github.com/snchat78-svg/LabVerse/commit/03f9bc35202ab1cb5a7ea49f9de1f3d99943bfec

Verification: corrected source-data CI [46815010286](https://github.com/snchat78-svg/LabVerse/actions/runs/46815010286) PASS, including the BM-03 validator; corrected dashboard integrity [46815010303](https://github.com/snchat78-svg/LabVerse/actions/runs/46815010303) PASS. Implementation dashboard integrity [46814912972](https://github.com/snchat78-svg/LabVerse/actions/runs/46814912972) PASS. React app checks [46814912977](https://github.com/snchat78-svg/LabVerse/actions/runs/46814912977) **PASS** (TypeScript, production build, browser smoke, static-to-React parity and complete 515-item stockroom coverage); dashboard browser smoke [46814913029](https://github.com/snchat78-svg/LabVerse/actions/runs/46814913029) **PASS**.

Next work pointer: Class XII Biology Botany Major BM-04 — plant population frequency by quadrat method; ten pre-existing candidate IDs; RBSE practical-register row ordinal 17/pages 144–147. Treat it as a separate task from BM-03. Inspect and adjudicate the exact candidates and task gaps; do not invent quadrat dimensions, species, sampling layout, raw field data or result values.
