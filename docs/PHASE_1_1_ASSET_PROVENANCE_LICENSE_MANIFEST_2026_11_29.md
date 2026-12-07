# Phase 1.1 — Asset provenance and rights gate register (2026-11-29)

## Purpose

Create a row-level provenance/rights control surface for every existing stockroom catalogue record before LabVerse begins publishing original 3D models, diagrams, specimens, slides, cards or other derived visual assets.

This manifest is not an asset library and does not claim that any model or illustration exists. It deliberately separates source identity, item-level inspection, external reuse permission, original asset creation and physical stock.

## Coverage

- Physics: 105 apparatus records.
- Chemistry: 53 apparatus records plus 124 historical/manual reagent references.
- Biology: 175 inventory records plus 58 historical/manual reagent references.
- **Total: 515/515 catalogue records**, one row per unique record ID.

Machine-readable register: `data/catalogues/asset_provenance_license_manifest_2026_11_29.csv`.

## Source identity and evidence preserved

- Physics records point to source register ID `PHYSICS-MANUAL-13164`; the register does not contain a captured binary hash for the submitted manual. Item-level evidence states remain as stored (mainly text-read/manual evidence).
- Chemistry apparatus records point to `CHEM-MSCL-UPLOADED-SPEC`; two upload hashes remain distinct: `db08a381ed1d349dc6ee292c05610d74683cd65b1308223e8472cb4ca2fe5b9d` and `b991bd409074478c6ff0557a481b251de4a65727f50872e0c47e14d2df472b2e`. Neither is claimed to match the official current attachment.
- Chemistry reagent references point separately to historical manual code `CHEM-MSCL-MANUAL-13166`; this is not merged with the specification candidate and no original manual binary hash is recorded in the registry.
- Biology kit inventory points to `BIO-KIT-WITH-MICROSCOPE`. The two 199-page upload variants remain distinct: `c88112e9013d37028091214dc5473eb81af6bf6cc54e71b266aee779826517d2` and `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb`. For individual details that carry a current-upload visual-audit hash/page, those exact fields are copied into the manifest; otherwise a per-record binary mapping is not inferred.
- Biology reagent references point separately to manual code `BIO-MANUAL-13163`; the user-uploaded duplicate hash is recorded, but official NCERT byte equality remains unverified.
- Existing `evidence`, `visualAudit`, and safety-note values are copied as-is. Index-only, OCR and text-read evidence is not upgraded to individual detail-page inspection.

## Reuse and asset decisions

Every row is currently recorded as:
- `asset_status = NOT_CREATED`
- `external_artwork_reuse_status = NO_REUSE_PERMISSION_RECORDED`
- `rights_review_status = PENDING_RESOURCE_SPECIFIC_RIGHTS_REVIEW`
- `asset_approval_status = NOT_APPROVED`
- `physical_stock_status = NOT_ESTABLISHED`

NCERT manuals and source imagery are treated as link/citation sources unless written reuse permission is documented. User-uploaded files do not establish reuse rights. The next asset path is to create original LabVerse geometry/illustrations or use individually licensed assets, capturing creator/owner, licence identifier, attribution wording, permission evidence, source provenance, creation version and reviewer approval for each asset. Do not reuse NCERT page drawings, source photos, card artwork or slide imagery by default.

## Important boundaries

This manifest does not:
- create or approve any 3D model, image, slide, specimen or visual card;
- infer exact source-page mappings where absent;
- authenticate official NCERT or RBSE bytes;
- prove delivered quantities, current school stock, procurement acceptance or calibration;
- replace item-specific chemical, biological, sharps, heating, electrical or specimen safety review;
- authorize physical handling, chemical mixing, live experiment steps or scientific runtime.

The Biology Kit Box remains OCR-only for its detail page (PDF page 9 / printed page 4); its technical measurements must not be promoted to visual confirmation until the primary specification page image is checked.

## Phase and next work

This bounded Phase 1.1 rights/provenance sub-work unit is complete as a *register*, not a licence clearance. Phase 1.1 remains IN PROGRESS; Phase 2 remains BLOCKED; Phase 4.1 category desk review and UI disclosure sub-units are complete but the overall phase remains IN PROGRESS; real 3D assets and scientific runtime remain NOT STARTED.

**Next exact work unit:** prioritise the unresolved source byte/page and rights evidence, beginning with Biology-with-microscope Kit Box PDF page 9 (printed page 4); separately, any first original LabVerse 3D asset must be created with a fully recorded creator/source/licence/provenance entry before it becomes available in the workbench.


## CI verification

Scientific source-data integrity [run 46250051318](https://github.com/snchat78-svg/LabVerse/actions/runs/46250051318) **PASS** on validator commit `7828dad76e0a821cee9159b4d95548e1fb22418e`. The new asset provenance/licence manifest validator passed together with every existing source-data validator.
