# Phase 4.1 — Glass Pipette source and task-boundary follow-up (2026-12-14)

## Decision

`NCERT-MSCL-SPEC-054 — Glass Pipette` is a 5 mL graduated borosilicate glass pipette entry in the user-uploaded `MSCL_copy.pdf` candidate register: quantity four, OCR text plus visual check. The upload row does not state accuracy/least count, calibration status or tolerance. Its bytes remain unauthenticated against the official NCERT attachment.

Two separate official manual records are retained and are not conflated:
- **Older 2018 first-edition manual item 42**, printed p.12: 5 mL graduated borosilicate glass pipette, stated 0.05 mL accuracy/least count, quantity four. The existing upload-to-2018 reconciliation row already maps the uploaded item to this source as `MATCH_WITH_MISSING_ACCURACY_DETAIL`; that historical row is left unchanged.
- **Separately retrieved NCERT DEK-hosted manual item 55**, printed p.14: 5 mL graduated glass pipette, stated 0.05 mL accuracy/least count, quantity one. The current hosted item table does not explicitly state borosilicate material. Revision metadata and procurement status are not established. This record is added as `MSCL-MAN-APP-055`, separate from old item 42.

The nominal capacity and stated 0.05 mL accuracy/least-count wording align across the two official manual records, but the quantities differ (older item 42: four; DEK-hosted item 55: one) and the uploaded row gives no accuracy value. Exact identity/equivalence among upload, older item 42 and hosted item 55 is therefore **NOT_ESTABLISHED**; none is proof of a current delivered kit BOM.

## Task relevance adjudication

| Existing RBSE task | Decision | Source/method evidence boundary |
|---|---|---|
| `RBSE-XI-CHEM-PRA-03` — heating, filtration and liquid-volume measurement | Retained as support-only candidate | The task title includes liquid-volume measurement and item 55 gives a general solution-volume measurement role. The reviewed task-specific Unit 2 method does not establish this exact pipette variant or calibration. |
| `RBSE-XI-CHEM-PRA-04` — prepare standard oxalic-acid solution | Removed | NCERT Experiment 2.1 lists a 10 mL volumetric flask, funnel, watch glass, wash bottle, balance and spatula; it does not list a pipette. |
| `RBSE-XI-CHEM-PRA-14` — titrimetric analysis | Removed | The reviewed Volumetric Analysis methods use volumetric flasks for standard-solution preparation and paired burettes for titrations; a pipette-specific role is not established. |
| `RBSE-XI-CHEM-PRA-15` — NaOH strength against oxalic acid | Removed | NCERT Experiment 2.2 specifies two 5 mL burettes and uses them to measure both titration volumes. |
| `RBSE-XI-CHEM-PRA-16` — prepare standard sodium carbonate solution | Removed | NCERT Experiment 2.3 lists a volumetric/measuring flask, watch glass, wash bottle and balance; it does not list a pipette. |
| `RBSE-XI-CHEM-PRA-17` — HCl strength against sodium carbonate | Removed | NCERT Experiment 2.4 specifies two 5 mL burettes for the titration. |
| `RBSE-XII-CHEM-REDOX-01` / `REDOX-02` | Removed | NCERT Experiments 2.5 / 2.6 use paired burettes; the reviewed method apparatus does not list a graduated pipette. |
| `RBSE-XII-CHEM-THERMO-02` — neutralisation enthalpy | Retained as method-supported candidate only | NCERT Experiment 10.2 explicitly lists a 5 mL pipette in the apparatus; this is documentary candidate evidence, not a verified uploaded variant or runtime approval. |
| `RBSE-XII-CHEM-ELECTRO-01` — Zn/Cu cell potential | Removed | NCERT Experiment 11.1 uses micro test tubes, electrolyte solutions, salt bridge and multimeter; its apparatus/method does not list or use a graduated pipette. |

The decisions are applied in both existing Class XI Chemistry task ledgers, the Class XII Chemistry ledger, and `rbse_chemistry_task_reagent_evidence_matrix.csv`. Candidate-only states remain candidates. No `tasks[].sourceItemIds`, task status, reagent identity, calibration, method execution or Guided Mode readiness was promoted.

## Safety, calibration, rights and implementation boundary

- The uploaded source marks the glass pipette as FRAGILE. Breakage/cut risk remains open; no learner-use safety approval is granted.
- Neither manual item record supplies a calibration certificate, serial-specific verification, glassware class/tolerance certificate or current physical-stock check. Do not infer a calibrated 5 mL delivery volume from the nominal marking or the stated 0.05 mL accuracy/least-count entry.
- Physical stock: `NOT_VERIFIED`. Procurement equivalence: `NOT_AUTHENTICATED`. Calibration/accuracy verification: `NOT_ESTABLISHED`. Safety: `NOT_GRANTED`.
- The current-hosted item 55 page screenshot endpoint was inaccessible in this pass; the official entry is text-layer evidence only. The older item 42 page screenshot was also unavailable in this pass; it remains text-layer evidence from the official-hosted older manual. The uploaded catalogue row is OCR plus visual check.
- NCERT sources state `ALL RIGHTS RESERVED`; this report uses links and original paraphrase only. No protected table or image is reproduced.
- No 3D pipette asset, calibration model, liquid-transfer action, learner interaction or practical execution was created. Phase 2 remains blocked; Phase 5 assets and Phase 6 runtime remain not started.

## Deterministic verification

The Phase 4.1 validator and regression tests check uploaded row 054, current-hosted item 55, old 2018 item 42, the unchanged historical reconciliation, task-candidate retention/removal, proposed asset cleanup and closed stock/calibration/safety/rights gates.

## Next exact work

After closing this last queued MSCL item, return to the registered Phase 1.1 primary blocker: recover and byte-authenticate the already-registered `BIO-KIT-WITH-MICROSCOPE` original source through an existing authorized route, then continue the ZN-01 detail review. Do not request a repeat upload, substitute an unauthenticated mirror or create assets from OCR alone. The four outstanding Phase 4.1 cabinet-category decisions remain open for qualified Physics/Biology review.
