# Phase 3 — Instrument calculation to Observation Notebook transfer

**Date:** 9 December 2026  
**Scope:** Explicit Save/Transfer actions for the Class XI Physics Vernier caliper and Screw Gauge calculators.  
**Implementation state:** Implemented; exact-head Actions verification passed.

## Student workflow

- Complete the configured instrument observations until the corrected mean is available.
- Select **Save corrected result to Observation Notebook** in the calculator.
- LabVerse creates a subject-linked notebook record against the exact registered Physics practical ID.
- The value and unit are saved together with the instrument setup, least count/pitch, zero-check direction and signed zero correction, and the individual scale observations.
- For the Screw Gauge irregular-lamina mode, one explicit action saves both the corrected mean thickness and the derived volume as separate linked records. The graph-paper area remains visible in the record notes.
- The notebook reports that this is a local-device save; it is not cloud-synced.

## Data integrity

- Existing notebook envelope and record schema remain version 1; no migration is needed.
- Transfer validates the task link, record labels, values, units, notes and record-capacity limit before writing.
- A complete transfer is persisted to local storage before the records are shown in the notebook. A storage failure does not display an unsaved transfer as successful.
- A transfer ID and a consumed-ID guard prevent the same pending action being processed twice during React re-renders.
- Manual observation entry, JSON import/export and CSV export remain compatible.
- The notebook does not recalculate or scientifically certify these values; it stores the exact calculator output and the assumptions/readings needed to inspect it.

## Verification

Browser smoke additions cover:
- Vernier mean transfers to the Class XI Vernier practical, preserving unit, main-scale division, signed zero error and each row's scale readings.
- Screw Gauge lamina transfer creates two practical-linked records (mean thickness and volume) and preserves pitch setup, number of rotations, circular divisions, zero correction, graph-paper area and individual readings.
- Both actions update the local notebook and display the explicit local-only save status.

Exact-head app/test commit 65416b7e9bf0460b48527a25542de34f3ee23a17: GitHub Actions run #178 (https://github.com/snchat78-svg/LabVerse/actions/runs/48272077671) SUCCESS. TypeScript, generated-data verification, production build, bundle budget, React browser smoke (61 groups), static↔React parity (16 groups) and complete item-level stockroom coverage (515 unique IDs) all passed.
