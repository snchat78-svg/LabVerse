# Phase 3 — Research Studio expected-range source audit: pendulum period T

**Audit date:** 21 December 2026  
**Task:** `RBSE-XI-PHY-EXP-06` — simple pendulum L–T / L–T² graph  
**Variable audited:** Period of one oscillation, `T`  
**Decision:** `NO_PRODUCTION_RANGE`; do not add a record to the production expected-range registry.

## 1. Source reviewed

NCERT, *Manual of Secondary Stage Physics Laboratory Kit for Grades XI and XII*, source ID `NCERT-PHYSICS-KIT-MANUAL-13164`, official PDF: [NCERT manual](https://www.ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf).

The official source identifies Experiment 6 on printed pages 23–26. Its method defines the string length `l`, bob radius `r`, hook length `e`, and effective length `L = l + r + e`. Table E 6.1 records the mean elapsed time `t` for `n` oscillations and the period `T = t/n`. The procedure repeats timing for the same `n`, changes pendulum length, and plots `L) against `T` and `T²`. It specifies a small angular displacement (not more than 15°) and planar motion without spin or vertical/elliptical movement. These are method conditions, not a numeric period acceptance interval.

## 2. Range-level assessment

The manual recommends choosing `n` so the **total elapsed time `t` for `n` oscillations is 50 seconds or more**; 20 or 25 are examples of `n`. That recommendation is a timing-quality instruction for `t`. It is not an allowable lower bound for the one-oscillation period `T`. Converting it into a fixed `T` threshold would depend on the selected `n` and would change the meaning of the source instruction.

The manual also uses `T = 2 s` as a graph reference to find the effective length of a seconds pendulum. This is a target point for that specific graph construction, not a general acceptable `T` interval.

**Result:** no numeric lower bound or upper bound for `T` is stated in the reviewed method. Therefore the audit does not invent a range, borrow a generic pendulum range, or turn the 50-second timing recommendation into a per-oscillation threshold.

## 3. Evidence and approval gates

| Gate | Audit result |
|---|---|
| Variable identity | Defined: mean elapsed time for repeated measurements of the same `n) complete oscillations divided by `n`; unit `s` |
| Numeric bounds | No source-defined lower/upper interval for `T` |
| Source content | Relevant PDF text layer read; screenshot endpoint for the relevant PDF pages was unavailable, so direct visual inspection is not claimed |
| Reuse rights | NCERT publication states **ALL RIGHTS RESERVED**; permission for reuse in this dataset is not documented |
| Method provenance | Source method is documented as comparable evidence; it is not an RBSE approval |
| Qualified domain review | Pending |
| Hazard review | Pending |

The NCERT PDF identifies copyright © NCERT 2018 and states that all rights are reserved. No excerpt, diagram, table image, or copied source data is added to LabVerse.

## 4. Implementation decision

- `app/src/expectedRangeRegistry.js` remains unchanged and empty.
- No expected-range warning is produced for this variable. The existing generic 1.5×IQR screen remains an advisory statistical prompt, not a physics allowable range.
- Research observations, entered values, graph calculations, source notes and experiment logic are unchanged.
- The audit is stored separately in `data/curriculum/expected_range_source_audit_2026_12_21.json`; a regression test prevents this no-range finding from being represented as a production range.

## 5. Next sequential work

Audit the distinct measured variable **coefficient of limiting friction (`μₗ`)** for `RBSE-XI-PHY-EXP-07` using the already documented NCERT Experiment 7 source. Distinguish its formula/graph method from a source-defined allowable numeric interval. Do not revisit the pendulum-period audit unless materially new source evidence or approval is received.

## Verification boundary

A source audit and passing automated checks do not establish a physical apparatus specification, local measurement, RBSE approval, or a safe real-world setup. The separate Android handset acceptance and the Phase 1.1 Biology-with-microscope original-source blocker remain open.
