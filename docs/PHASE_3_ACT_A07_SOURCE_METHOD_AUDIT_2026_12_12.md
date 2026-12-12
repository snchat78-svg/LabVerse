# Phase 3 — RBSE Class XI Physics ACT-A07 source and method audit

Date: 2026-12-12  
Task: `RBSE-XI-PHY-ACT-A07` — study energy dissipation of a simple pendulum over time.  
Status: SOURCE/METHOD AUDIT RECORDED; IMPLEMENTATION NOT STARTED.

## 1. RBSE task identity and boundary

The repository's RBSE 2026–27 Class XI Physics audit records Activity A07 in the Section A list on uploaded syllabus PDF page 118. The wording is the activity title only; it does not provide a detailed procedure, apparatus schedule, measurement interval, graph specification or approval of an NCERT method. The uploaded-copy provenance limitation in `docs/PHASE_1_RBSE_2027_OFFICIAL_AUDIT.md` remains applicable. NCERT evidence below is comparable teaching guidance, not RBSE method approval.

## 2. Comparable NCERT method evidence

Primary comparable source: NCERT, *Manual of Secondary Stage Physics Laboratory Kit*, Activity 7, printed pp.148–151 (PDF pages around 107–110):  
https://ncert.ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf

The current NCERT-hosted manual search extract for Activity 7 identifies the aim as studying dissipation of simple-pendulum energy with time. It gives a heavy bob, support/split cork, 1.5–2 m thread, metre scale, spring balance, paper and cotton in one extracted apparatus list. Its model is (k=mg/L), (E_n=\tfrac12 kA_n^2), with amplitude decreasing under damping. It permits recording amplitude after selected oscillation counts (n), and plotting (A_n^2) against (n). It also describes adding cotton/paper to increase damping and repeating.

A second indexed extraction of the manual shows a weighing balance and cellophane sheet in the apparatus list, and describes the alternative time form (E(t)=E_0e^{-\lambda t}) as well as the oscillation-count form (E_n=E_0e^{-\alpha n}). These list/edition differences are retained as unresolved source variants; this audit does not silently combine them into one authoritative apparatus list.

Source pages:
- Activity aim, apparatus and principle: https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf#page=107
- Table/record structure: https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf#page=109
- Comparable manual extraction with the count-based procedure and precautions: https://n20.ncert.org.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm109.pdf#page=6

## 3. Important source ambiguity — dissipation sign

The extracted Activity 7 table labels its final column as “Dissipation of energy” but prints the expression ((E_n-E_0)). Since the same source describes decreasing amplitude and hence decreasing oscillator energy, (E_n-E_0) is non-positive for a damped run. A positive loss convention would instead require a separately justified (E_0-E_n), but this audit does not silently correct the source. Any future worksheet must preserve the source expression as printed, explicitly distinguish signed energy change from positive dissipated-energy magnitude, and defer the latter until an authoritative correction or qualified written adjudication is recorded.

The model also assumes the small-angle pendulum relation (k=mg/L) and uses measured amplitude as the energy proxy. It is not a direct measurement of heat, air drag or support losses. Any exponential fit or damping coefficient must be separately justified and labelled as a model fit, not a direct observation.

## 4. Existing stockroom evidence — candidates only

The existing item-level audit already links A07 to these stable IDs:
- `NCERT-PHY-KIT-007` Laboratory stand assembly
- `NCERT-PHY-KIT-009` Stopwatch with split timeout
- `NCERT-PHY-KIT-021` Bob with hook
- `NCERT-PHY-KIT-040` Cotton thread
- `NCERT-PHY-KIT-041` Split rubber cork
- `NCERT-PHY-KIT-071` Folding meter scale

The corresponding catalogue rows say proposed/needs review; current school supply is not established. These are not promoted, confirmed as the exact heavy bob/thread/rigid support, or declared sufficient. NCERT's alternative references to a spring balance versus weighing balance are not resolved by the RBSE title-only page. Paper, cotton and cellophane variant relevance and exact task-specific stock mapping remain open. No new IDs or links were created.

The prior EXP-06 simple-pendulum calculator is a different task (L–T and L–T² graphs and seconds-pendulum length). It is not an implementation of A07 and must not be reused as if it models energy decay. It may be inspected for shared UI/Notebook conventions only; no duplicate pendulum engine should be introduced.

## 5. Safety, rights and implementation boundary

The audit supports only a future learner-entered observation worksheet after the source ambiguity and model contract are resolved. It does not establish a safe real-world method, apparatus dimensions, measured values, physical stock, calibration, rights to reproduce NCERT illustrations/tables, teacher approval, or RBSE method equivalence. No real-time pendulum simulation, sensor, 3D asset or energy solver is implemented by this audit.

Phase 2 remains BLOCKED. Do not enable executable experiment behavior until source/method provenance, rights, and experiment-specific hazard/safety gates pass. Keep exact and possible inventory matches distinct and preserve existing one-to-many links.

## 6. Verification and next work

This is a documentation/source-audit work unit; no app source or tests were changed. The pre-audit live main head was `b3770a90e734c5aa389df2947f9ca752c07d9fae`. At that exact head:
- React app Actions run #388: SUCCESS — https://github.com/snchat78-svg/LabVerse/actions/runs/48777110750. The single `app-foundation` job passed TypeScript, generated subject-data validation, production build, bundle budget, browser smoke, static-to-React parity and complete stockroom coverage.
- Dashboard integrity run #292: SUCCESS — https://github.com/snchat78-svg/LabVerse/actions/runs/48777110753. JavaScript syntax, source-catalogue read-model validation and JSON schema syntax passed.
- Both run records reported `head_sha=b3770a90e734c5aa389df2947f9ca752c07d9fae`; neither run produced artifacts.

No new CI claim is made for this audit documentation commit; the workflows will be checked again against the resulting documentation head.

**Next exact task:** resolve the A07 source-method discrepancy and build a task-specific evidence matrix for amplitude/time-or-count observations, measurement resolution, mass/length provenance, and the signed-versus-positive energy-dissipation convention. Inspect existing A07 item-detail pages and official NCERT source variants. Do not implement the calculator until the energy sign convention and apparatus variant are adjudicated; do not repeat ACT-A01–A06.
