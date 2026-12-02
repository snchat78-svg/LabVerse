# Phase 1.1 — Class XI Biology Botany Minor candidate adjudication (2026-12-02)

## Scope and source chain

This bounded work unit covers only the five existing Class XI Biology Botany Minor tasks RBSE-XI-BIO-BN-01 through BN-05. It consumes, without rewriting, the existing task-gap register, RBSE Biology practical-register crosswalk, 177-row Biology-with-microscope catalogue and its 177-row index/detail audit.

The RBSE source is the mapped user-uploaded 11_2027_copy.pdf, pages 132–133, SHA-256 a1899f74bdf72303c0ada379c96b515f11ac3e61ba0d10c30f146b56e345a8c5, 23,343,499 bytes. Its page image is recorded as reviewed, but official RBSE endpoint byte identity remains NOT_VERIFIED. The NCERT candidate index audit uses the existing historical upload fingerprint 9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb; this does not establish official-byte identity or reuse rights.

## Adjudication summary

| Existing canonical task | Candidate relationships | Direct label candidates | Possible role/variant | No verified equivalent | Requirement gaps |
|---|---:|---:|---:|---:|---:|
| BN-01 — stomatal distribution | 6 | 2 | 3 | 1 | 3 |
| BN-02 — potato osmometer/osmosis | 8 | 0 | 8 | 0 | 3 |
| BN-03 — plant pigment chromatography | 6 | 1 | 5 | 0 | 3 |
| BN-04 — upper/lower leaf transpiration | 6 | 0 | 5 | 1 | 3 |
| BN-05 — imbibition in seeds/raisins | 5 | 0 | 5 | 0 | 3 |
| **Total** | **31** | **3** | **26** | **2** | **15** |

The 31 task-to-candidate relationships reference 25 unique existing catalogue item IDs. The CSV preserves every original candidate ID once per task, its catalogue label/specification page/evidence, index page and index-audit hash, any detail-page visual audit and its hash, plus the RBSE source-row fingerprint. Reuse of the same catalogue item by more than one task remains a separate task relationship; no one-to-many relationship was collapsed.

### Decision boundaries

- BN-01: Glass Slide and Student Laboratory Microscope are direct label-level candidates for observation; Cavity Slide, Cover Slips and Forceps remain possible variants/roles. Petroleum Jelly has no evidenced role in this task. No leaf species, peel preparation, mounting medium or field-of-view calibration is inferred.
- BN-02: all eight candidates are possible generic vessel/stopper/tubing/transfer roles only. No candidate is a verified potato osmometer. Potato tissue, semipermeable membrane, solution identity/concentration, calibrated scale and method remain gaps.
- BN-03: Chromatography Paper is the one direct label candidate. Measuring Cylinder, Plastic Funnel, Mortar and Pestle, Dispensing Bottle and Glass Rod remain possible support roles only. No plant sample, solvent composition, Rf/reference value or method is inferred.
- BN-04: Capillary Tubes, Rubber Tube, Laboratory Stand, Thread Roll and Measuring Tape remain possible components/supports, not a verified potometer. Wash Bottle has no evidenced role in measuring transpiration rate. No assembly, seal, calibration, environmental controls or rate formula is invented.
- BN-05: Plastic Beaker, Measuring Cylinder, Forceps, Plastic Petri Dish and Digital Balance are possible generic roles only. The task title does not specify a weighing endpoint. No seed/raisin identity, water condition, protocol or measurement result is inferred.

The exact candidate decisions and item-specific evidence fields are in the adjudication CSV at data/catalogues/rbse_xi_biology_botany_minor_candidate_adjudication_2026_12_02.csv.

## Verification

The source-data validator checks:
- 177 catalogue rows and 177 audit rows;
- all 31 existing candidate relationships and all 15 requirement gaps;
- all 25 unique candidate IDs against both catalogue and audit;
- each RBSE task row ordinal, source page, byte count, SHA-256 and official-byte status;
- each catalogue/index/detail evidence field and historical source hash;
- exact preservation of dashboard sourceItemIds, task IDs and candidate counts;
- no exact-item promotion, approval or physical-stock claim.

The validator is wired to the push and pull-request scientific source-data workflow. GitHub Actions status must be checked independently; a PASS is not claimed until the run completes successfully.

## Phase gates

- **Phase 1.1:** IN PROGRESS. This five-task label-level candidate adjudication unit is complete only.
- **Phase 2:** BLOCKED. Method provenance, official source-byte identity, reuse rights, identity-specific hazard/SDS evidence and qualified Biology/lab-safety review remain open.
- **Phase 4.1:** IN PROGRESS; four qualified subject-review conflicts remain open.
- **3D assets / scientific runtime:** NOT STARTED. No 3D model, experiment method, simulated result or executable action is claimed.
