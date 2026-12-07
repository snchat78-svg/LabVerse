# Phase 4.1 — React stockroom review-alternative disclosure parity (2026-12-05)

## Purpose

Close a student-facing disclosure gap between the React workspace and the existing static dashboard. The source-backed stockroom review-status data already records four disputed subject/category placements. The static dashboard exposed both the current cabinet and desk-review candidate; React only exposed a generic “Review required” marker. Learners therefore could not see the exact alternative without switching dashboard implementations.

## Source-of-truth reviewed

- `dashboard/data/stockroom-review-status.json` — four conflicts; Physics two, Biology two, Chemistry none.
- `data/catalogues/physics_stockroom_cabinet_desk_review_2026_11_29.csv` and the corresponding Biology/Chemistry review ledgers.
- Existing React `app/src/App.tsx`, `app/src/stockroomTaxonomy.ts`, static `dashboard/assets/dashboard.js`, and existing smoke/parity tests.

The four alternatives remain exactly as already recorded:

| Subject | Category | Current taxonomy shelf | Desk-review alternative |
|---|---|---|---|
| Physics | ALIGNMENT | Alignment & Levelling | Mechanics, Oscillations & Waves |
| Physics | LIQUID_TRANSFER | Liquid Handling & Transfer | Fluids & Materials |
| Biology | DATA_RECORDING | Data & Recording | Visual Aids |
| Biology | SAMPLE_CONTAINER | Samples & Containers | Storage & Lab Support |

No domain decision has been made. Every decision remains pending qualified subject-expert review.

## Implementation

- React stockroom now renders an accessible `role=status` / `aria-live=polite` summary listing the current taxonomy shelf and the desk-review alternative for each conflict in the selected subject.
- The static dashboard uses the same explicit “Current shelf” / “desk-review alternative” wording.
- The React stylesheet adds the compact, responsive summary treatment, consistent with the existing dashboard disclosure.
- React browser smoke tests assert both unresolved alternatives for Physics and Biology while retaining the existing item-count and shelf reachability checks.
- React/static parity tests compare the complete conflict-summary text for both subjects.
- A first parity run detected a title-case formatting mismatch; the React category-label regex escaping was corrected in commit `1327cfd20da091b0ff626655e4ad5fc13512b3ea`. The corrected code read-back contains the intended word-boundary expression.

## Commits

- [React UI disclosure](https://github.com/snchat78-svg/LabVerse/commit/c11fbd3cf09e27b4e9ff1d94f2cdcb971a7a42a8)
- [Disclosure styling](https://github.com/snchat78-svg/LabVerse/commit/5f9c84b91b6645d96aa0ce30c829fa50b2a06fb4)
- [Static dashboard wording parity](https://github.com/snchat78-svg/LabVerse/commit/e2c59cd51776830659595bc6528edaa979d70ea8)
- [React smoke assertions](https://github.com/snchat78-svg/LabVerse/commit/63e109057f9d29cb4e448a59da6851aacb3bb4f3)
- [React/static parity assertions](https://github.com/snchat78-svg/LabVerse/commit/80c5b0aca479198d273bdbf5aa4e1f70bb08b35f)
- [Title-case regex correction](https://github.com/snchat78-svg/LabVerse/commit/1327cfd20da091b0ff626655e4ad5fc13512b3ea)

## Verification

- Dashboard checks [run #231](https://github.com/snchat78-svg/LabVerse/actions/runs/47520198196): **SUCCESS**.
- Dashboard browser smoke [run #108](https://github.com/snchat78-svg/LabVerse/actions/runs/47520198156): **SUCCESS**.
- React app check [run #131](https://github.com/snchat78-svg/LabVerse/actions/runs/47520198155): **SUCCESS** at the static-dashboard asset commit.
- The expanded React run [#133](https://github.com/snchat78-svg/LabVerse/actions/runs/47520206383) completed TypeScript, production build and 39-group browser smoke successfully, then exposed a title-case mismatch in the newly added parity assertion. The job log was used to diagnose and correct the escaping in commit [1327cfd](https://github.com/snchat78-svg/LabVerse/commit/1327cfd20da091b0ff626655e4ad5fc13512b3ea).
- Corrected React app [run #134](https://github.com/snchat78-svg/LabVerse/actions/runs/47520275428) completed **SUCCESS**. Verified steps: TypeScript typecheck, production build, React browser smoke **39 groups PASS**, static-to-React parity **16 groups PASS**, and full item-level stockroom coverage **PASS**. Both Physics and Biology conflict-disclosure parity assertions passed. The Vite build emitted its existing large-chunk advisory, but the build completed successfully.
- Repository read-back confirmed the updated React component, styles, static dashboard script, smoke/parity tests and tracking documents. No physical Android-device certification is claimed.
## Scope boundary

This work changes only navigation disclosure. It does not rewrite raw categories or taxonomy, approve any proposed cabinet, change item IDs or membership, assert physical school stock, change source evidence, approve methods/hazards/rights, or implement 3D assets/scientific runtime.

## Phase state and next exact work

- Phase 1.1: **IN PROGRESS** — primary execution pointer remains recovery/authentication of `BIO-KIT-WITH-MICROSCOPE`, followed by SPEC-047 PDF page 54 and SPEC-125 PDF page 140 inspection and adjudication of the same five ZN-01 candidates.
- Phase 2: **BLOCKED** — source/method provenance, rights, hazard evidence and qualified review gates remain.
- Phase 4.1: **IN PROGRESS** — this React/static disclosure subtask is implemented; the four subject-expert decisions remain pending.
- Phase 5 real 3D assets: **NOT STARTED**.
- Phase 6 deterministic scientific runtime: **NOT STARTED**.

**Next primary action:** continue ZN-01 source recovery from an existing authorized route, verify the actual binary and SHA-256, inspect pages 54 and 140, then adjudicate only the five already-registered candidate IDs. No repeat-upload request and no source substitution.
