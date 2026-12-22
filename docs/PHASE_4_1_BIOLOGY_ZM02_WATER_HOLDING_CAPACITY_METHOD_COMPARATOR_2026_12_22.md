# Phase 4.1 — ZM-02 soil water-holding-capacity method comparator (2026-12-22)

## Decision

Add existing catalogue candidate `NCERT-BIO-WM-SPEC-045 — Mortar and Pestle` to the **candidate-only** evidence set for `RBSE-XII-BIO-ZM-02 — Water-holding capacity of different soil samples`. Disposition: `POSSIBLE_ROLE_OR_VARIANT`, `NOT_PROMOTED`, zero exact catalogue item IDs. This is a one-to-many candidate relationship: SPEC-045 remains separately recorded for ZM-01 and is now also a possible method-role candidate for ZM-02. No source item identity, task method approval, stock, asset or execution permission is inferred.

## New official NCERT comparator evidence

Official NCERT *Laboratory Manual: Biology, Class XII*, Exercise 16, printed p.60 (NCERT-hosted PDF): https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXII/biology/lelm212.pdf

- The manual's stated aim is to determine soil water-holding capacity.
- Its requirements list a pestle and mortar.
- Its procedure says the soil sample is dried and then ground into fine powder before the water-retention measurement.
- The same method uses a perforated Gooch crucible with blotting paper, a water-filled Petri dish and two glass rods; the listed candidate item set does not establish those exact apparatus identities or the required geometry.
- The method describes a mass-based calculation from dry and wet soil; it does not supply an RBSE-approved procedure or validated LabVerse data.

This is an NCERT method comparator, not proof that RBSE prescribes the same steps. The RBSE practical-register entry remains title-only in the current registered source copy and its official byte identity is NOT_VERIFIED.

## Exact vs possible match

The NCERT comparator names a mortar and pestle and explicitly assigns it a soil-preparation role. That supports a possible functional role for the existing SPEC-045 catalogue candidate. It does not establish exact physical identity: the uploaded candidate is recorded as glass with a rough-textured inner surface, while the NCERT method does not specify the material. The uploaded file remains a user-uploaded, non-byte-authenticated variant with two historical hashes retained.

The candidate is not promoted because RBSE method equivalence, uploaded source identity, resource-specific rights and qualified Biology/soil-science/laboratory-safety review remain open. Glass breakage and the effect of grinding on particle-size composition require expert assessment; no physical-use instruction is approved.

## Repository data and regression boundary

- Added one ZM-02 candidate-decision row for existing ID SPEC-045; the ZM-02 candidate set is now 10 IDs.
- Updated the existing task-level candidate references and dashboard task candidate IDs without creating a new item ID or a new task.
- ZM-02 candidate counts: 0 direct source-label; 8 possible role/variant; 2 no-verified-equivalent; 6 requirement gaps.
- The existing six gaps remain open: soil sample type/provenance; drainage apparatus geometry; drying method/conditions; controlled saturation protocol; water-retention measurement/result criteria; source authentication/rights/expert/safety review.
- Extended the existing ZM-02 validator to assert the NCERT Exercise 16 / printed p.60 comparator, candidate-only disposition, exact-match absence, and unchanged safety/stock/asset boundaries.
- No method quantity, concentration, calibration, hazard approval, physical stock, experimental result, 3D asset or runtime behavior was added.

## Phase state

Phase 4.1 remains IN PROGRESS. Phase 1.1 remains IN PROGRESS; Phase 2 remains BLOCKED. Phase 5 and Phase 6 remain NOT STARTED. This source comparator does not close any external, rights, method, domain or safety gate.

## Next precise action

Continue canonical Zoology Major order with ZM-03 (pH of water/soil samples): inspect its existing candidate adjudication and evidence gaps, then compare only source-supported roles against the official NCERT method. Preserve the existing one-to-many task relationships and do not promote an item from a generic label alone.
