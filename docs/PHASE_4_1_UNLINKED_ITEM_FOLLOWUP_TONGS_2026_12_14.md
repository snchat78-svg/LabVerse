# Phase 4.1 — A Pair of Tongs source and task-boundary follow-up (2026-12-14)

## Decision

NCERT-MSCL-SPEC-053 — A Pair of Tongs is a source-supported tool-family / role candidate against item 54 in the official NCERT DEK-hosted Microscale Chemistry Laboratory Kit manual. The upload describes chrome-plated steel, overall length 160 mm, 5 mm steel rod diameter, quantity one. The official-hosted manual lists one pair of metallic, scissor-like tongs with two gripping arms and says they are for holding glass rods/test tubes during experiments.

This is **not** proof that the uploaded 160 mm item is the exact official item 54 variant. The official item table gives no dimensions, metal grade, coating, load rating, allowable temperature, jaw geometry, pinch-force limit or procurement specification. The uploaded MSCL_copy.pdf bytes are not authenticated against the official NCERT attachment.

## Source separation

- Uploaded register row: NCERT-MSCL-SPEC-053 (printed p.61 / PDF p.63), chrome-plated steel, 160 mm overall length, 5 mm rod diameter, one item; OCR text plus visual check in the uploaded-copy catalogue. Upload provenance remains unauthenticated.
- Official NCERT DEK-hosted manual: [Manual of Micro Scale Chemistry Laboratory Kit](https://www.ncert.nic.in/division/dek/pdf/Manual_MicroScale_Chemistry_Laboratory_Kit-11%2612_EN.pdf), printed p.14, item 54, quantity one. Text extraction describes metallic scissor-like tongs and gives the general holding use. The current-hosted PDF screenshot could not be retrieved in this pass; item-table evidence is text-layer evidence.
- Older official 2018 first-edition manual: [Manual_01.pdf](https://n20.ncert.org.in/pdf/school-kit/Manual_01.pdf). Its printed p.13 item 49 is stainless-steel forceps, not tongs. That row remains distinct and unchanged in the older index. The 2018 Experiment 3.1 apparatus list names a pair of tongs; Experiment 4.1 also names tongs and its method describes holding an ignition tube with them. These are method-analogue references, not a procurement/edition identity claim.
- The existing upload-to-2018 reconciliation remains truthful: tongs had no direct predecessor in that 2018 apparatus index. The separate official-hosted item 54 record is now recorded in ncert_mscl_manual_apparatus_index.csv without rewriting item 49 or the old 51-item sequence.

## Task relevance adjudication

| Existing task | Decision | Evidence boundary |
|---|---|---|
| RBSE-XI-CHEM-PRA-02 — glass tube/rod working | Removed candidate | The reviewed task and Unit 2 source do not establish a tongs role. General kit utility is not enough for a task candidate. |
| RBSE-XI-CHEM-PRA-03 — heating/test tubes, filtration and measurement | Retained as support-only candidate | Official item 54 states a general test-tube/glass-rod holding role. No task-specific Unit 2 method use is verified. |
| RBSE-XI-CHEM-PRA-19 — organic extra-element detection | Retained as method-analogue candidate | NCERT Experiment 4.1 lists tongs and names their use to hold an ignition tube. This remains documentary evidence only; the source task has a separate high-consequence sodium-fusion safety blocker. |
| RBSE-XII-CHEM-QUAL-01 — qualitative analysis | Retained as candidate-only | NCERT Experiment 3.1 lists a pair of tongs, but exact Class XII RBSE method/equipment equivalence has not been validated. |
| RBSE-XII-CHEM-OPT-02 — inorganic preparations | Removed candidate and proposed tongs asset | The reviewed NCERT preparation-method apparatus lists do not establish a tongs-specific role. |
| RBSE-XII-CHEM-OPT-03 — organic preparations | Removed candidate and proposed tongs asset | The reviewed NCERT preparation-method apparatus lists do not establish a tongs-specific role. |

The same decisions are applied in both the Class XI practical-only and combined Chemistry traceability registers, and the Class XII register. No tasks[].sourceItemIds, task status, reagent, method, operational link or guided-mode readiness state is promoted.

## Safety, rights and implementation boundary

- Hot-object and pinch hazards remain explicit. A safe operating/load/temperature limit, jaw grip specification, metal/coating grade, edge condition, and pinch-protection design have not been established.
- Physical stock: NOT_VERIFIED. Procurement equivalence: NOT_AUTHENTICATED. Safety approval: NOT_GRANTED.
- No 3D asset, physics/grip model, learner interaction, hot-object action or task execution is created. Phase 5 remains not started and Phase 2 execution gates remain closed.
- NCERT source rights are ALL RIGHTS RESERVED; this report uses source links and original factual paraphrase only. It does not reproduce protected procedures, tables or images.

## Deterministic verification

The Phase 4.1 validator and Node regression tests check the upload-vs-official item separation, preserve old item 49 forceps, retain only supported task candidates, remove unsupported candidates/assets, and keep all stock/procurement/safety/operational/asset gates closed.

## Next exact item

NCERT-MSCL-SPEC-054 — Glass Pipette. Compare the uploaded 5 mL graduated borosilicate pipette with the official-hosted manual item 55 and older manual item 42; preserve capacity/least-count/quantity differences and do not infer calibration or procurement equivalence.
