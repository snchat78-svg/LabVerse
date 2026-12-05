# Phase 1.1 — ZN-01 source-recovery ledger validation (2026-12-05)

## Scope

This is a bounded evidence-integrity improvement for the already-active task RBSE-XII-BIO-ZN-01. It does not repeat the 2026-12-05 source-recovery attempt, change task order, create source/item IDs, or advance a later phase.

## Code and regression coverage

- Added scripts/validate-biology-zn01-source-recovery-followup.mjs to parse and validate the seven ordered route records in the existing ZN-01 acquisition ledger.
- The validator fails closed on malformed CSV, duplicate headers/route IDs, route-order or source-ID changes, invented observed byte counts, merged historical fingerprints, an incorrect 35,057-byte metadata difference, or claims that either pending detail page has been inspected.
- Added scripts/tests/biology-zn01-source-recovery-followup.test.mjs with parser and evidence-boundary regression cases.
- Wired the ledger, validator and test file into both push and pull-request path filters for the source-data GitHub Actions workflow; the workflow runs the validator and focused Node tests.

## Evidence boundary

The validator checks integrity of recorded acquisition evidence only. It does not authenticate either historical upload against NCERT, retrieve a PDF, calculate a new source SHA-256, inspect SPEC-047 PDF page 54 or SPEC-125 PDF page 140, adjudicate a candidate, approve a reuse right, establish physical stock, or approve a scientific method or result.

## Phase status

- Phase 1.1: **IN PROGRESS** — the primary ZN-01 source-recovery gate remains open.
- Phase 2: **BLOCKED** — source/method provenance, rights, hazards and qualified subject review remain prerequisites.
- Phase 4.1: **IN PROGRESS** — the four qualified subject-review decisions remain pending.
- Phase 5 real 3D assets: **NOT STARTED**.
- Phase 6 deterministic scientific runtime: **NOT STARTED**.

## Verification

The focused tests and the ledger validator are first-class steps in the source-data GitHub Actions workflow. Their result must be read from the run whose head SHA exactly matches the commit containing this work; a green run for a parent SHA is not acceptance. No local run or CI result is claimed in this report.

## Next exact action

Recover the already-registered BIO-KIT-WITH-MICROSCOPE binary through an existing authorized source route, verify its complete byte count and SHA-256, and only then visually inspect SPEC-047 PDF page 54 and SPEC-125 PDF page 140. Do not request a repeat upload or substitute another Biology document.


## Follow-up CI diagnostics (2026-12-05)

The first exact-HEAD source-data run [#147](https://github.com/snchat78-svg/LabVerse/actions/runs/47520596453) failed before the ZN-01 ledger steps because the existing BN-04 validator had a missing quote in its gap-register row-prefix literal. That syntax defect was corrected in [commit 73a38b3](https://github.com/snchat78-svg/LabVerse/commit/73a38b386a8de5eea9ef4b6c1df69294e278b6a8). The next exact-HEAD run [#148](https://github.com/snchat78-svg/LabVerse/actions/runs/47520810826) then parsed and executed 58 BN-04 checks: 57 passed, and one report-wording assertion failed because the validator expected a shortened phrase while the existing report explicitly says “all five individual specification/detail pages remain uninspected”. The report itself lists five NOT_VISUALLY_CHECKED_THIS_PASS rows. The follow-up change updates the assertion to the exact existing report wording and counts those five pending rows. It changes no scientific candidate decision, source provenance, rights, safety or subject-review gate.

The ZN-01 validator and its 10 focused tests remain unexecuted in these two runs because BN-04 failed first. A later exact-SHA source-data run is required before claiming validation.


## Follow-up: BN-05 syntax failure and narrow correction (2026-12-05)

The exact-HEAD run [#149](https://github.com/snchat78-svg/LabVerse/actions/runs/47520924664), for [commit f94bc00](https://github.com/snchat78-svg/LabVerse/commit/f94bc007d08223b7ed4e7999de0d72b953545a4b), passed BN-04 and failed when Node parsed the BN-05 validator. The job log identifies a missing closing single-quote in the task-gap row-prefix literal. The actual gap-register record begins with `"RBSE-XII-BIO-BN-05"`; only that literal delimiter is corrected. No scientific or rights assertion is altered. The next exact-SHA run must pass BN-05 and reach ZN-01 steps 42–43 before this validation work can be accepted.


## Follow-up: ZN-01 focused regression test diagnosis (2026-12-05)

Exact-HEAD source-data run [#150](https://github.com/snchat78-svg/LabVerse/actions/runs/47521126808), for [commit fcd85c1](https://github.com/snchat78-svg/LabVerse/commit/fcd85c1be402663ee3e72e21d0569ed64160dde2), completed the existing Physics/Chemistry/Biology validators, BN-04 (58 checks), BN-05 (60 checks), and the new ZN-01 evidence validator successfully. The 10 focused tests produced 9 PASS / 1 FAIL. The sole failure is the duplicate-header test regex: the parser correctly throws `duplicate CSV headers`, while the test expected the less specific phrase `duplicate headers`. The test now asserts the actual explicit diagnostic. Parser behavior and the evidence contract are unchanged. A new exact-HEAD run must still pass all 10 tests and the full workflow.


## Exact-HEAD CI acceptance (2026-12-05)

The follow-up source-data workflow [run #151](https://github.com/snchat78-svg/LabVerse/actions/runs/47521221751) completed **SUCCESS** on exact head SHA `678788137e8be0d461a549a0dd1956a305e03d6b`. All 46 workflow steps succeeded; BN-04 passed 59 documentary checks, BN-05 passed 60 documentary checks, the ZN-01 seven-route ledger validator passed, and the focused regression suite passed **10/10 tests**. The parser/test fixes were limited to matching registered CSV row delimiters, the exact report wording/five pending detail rows, and the duplicate-header test's expected diagnostic.

This acceptance is limited to repository evidence integrity. The official Biology-with-microscope PDF binary has not been acquired/authenticated in this run; neither SPEC-047 PDF p.54 nor SPEC-125 PDF p.140 has been visually inspected; no candidate, right, method, physical stock, asset, or scientific result is approved. Phase 1.1 remains IN PROGRESS and its primary ZN-01 source-recovery pointer is unchanged.
