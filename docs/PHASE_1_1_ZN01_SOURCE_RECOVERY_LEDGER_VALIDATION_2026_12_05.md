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
