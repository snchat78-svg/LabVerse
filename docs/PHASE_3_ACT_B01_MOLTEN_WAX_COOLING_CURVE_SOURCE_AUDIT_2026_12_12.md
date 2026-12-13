# Phase 3 — RBSE Class XI Physics ACT-B01: molten-wax cooling curve source, method and equipment audit

**Date:** 2026-12-12  
**Task:** `RBSE-XI-PHY-ACT-B01` — observe state change and plot a cooling curve for molten wax  
**Disposition:** `SOURCE_AUDIT_COMPLETE; DESIGN_ONLY; IMPLEMENTATION_GATED`

## 1. RBSE task evidence

The user-supplied `11_2027_copy.pdf` was inspected at PDF page 118 (text and rendered page image). Section B, Activity 1 states: “To observe the change of state and plot a cooling curve for molten wax.” This is title-level curriculum evidence; the supplied page contains no detailed apparatus list, method, temperatures, sampling schedule, wax grade, mass or hazard approval.

The repository source-authentication register identifies this upload as 23,343,499 bytes and records SHA-256 `a1899f74bdf72303c0ada379c96b515f11ac3e61ba0d10c30f146b56e345a8c5`. That digest identifies the supplied copy only. It does not prove byte equality with the currently hosted RBSE syllabus, authenticate the issuing revision, or resolve errata. The exact B01 title/page mapping is therefore **supplied-copy page 118 confirmed; official RBSE bytes/revision not authenticated**.

## 2. Comparable NCERT method source

**Source:** NCERT, *Manual of Secondary Stage Physics Laboratory Kit for Grades XI and XII*, code 13164, ISBN 978-93-5292-653-4; first edition October 2018, reprints listed through August 2024. The official-host PDF identifies NCERT as publisher and states **ALL RIGHTS RESERVED**.

**Relevant entry:** Activity 8, “To observe the change of state and plot a cooling curve for molten wax.” This is a close comparable method source for B01, not proof that RBSE has adopted or approved this exact procedure.

Official PDF:  
https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf

The extracted Activity 8 apparatus list names a 500 mL metallic jug/mug, tripod stand, wire gauge, clamp stand, hard-glass boiling tube, Celsius thermometer (least count 0.5 °C), stopwatch/stop-clock, burner, paraffin wax and a cork with a hole to hold the thermometer vertically.

The source procedure records thermometer range/least count, stop-clock least count and room temperature; heats the water bath until the wax melts and an approximate melting point is observed; then removes the boiling tube from the bath after switching off the burner. Temperature is recorded at two-minute intervals. The learner plots temperature (vertical axis) against time (horizontal axis), estimates the melting point from the cooling curve and marks the interval during which the wax is liquid. The source observation table expresses time in seconds.

The Activity 8 text contains a method-boundary ambiguity requiring expert clarification before it becomes an actionable setting: the procedure says to heat to **at least 20 °C above** the approximate melting point, while its precaution says wax should **not be heated more than 20 °C above** that point. Do not silently turn these statements into a learner-controlled temperature target or a general safety limit.

The official PDF text was inspected. Its PDF screenshot retrieval failed in this pass, so the NCERT apparatus figure has **not** been visually verified here. No diagram or figure is copied into LabVerse.

## 3. Equipment candidate adjudication

The existing B01 candidate list remains provisional; no item is promoted to verified, procured, calibrated or physically in stock.

| Candidate ID | Registered item label | B01 comparison | Audit classification |
|---|---|---|---|
| NCERT-PHY-KIT-009 | Stopwatch with split timeout | Activity 8 names a stopwatch/stop-clock and asks the learner to record its least count. | Strong function/type match; actual resolution and calibration remain unknown. |
| NCERT-PHY-KIT-031 | Laboratory thermometer | Same instrument class; Activity 8 names a 0.5 °C least-count thermometer. The item register does not establish the supplied item's actual range, divisions or calibration. | Instrument-type match only; specification unverified. |
| NCERT-PHY-KIT-034 | Tripod stand | Same named support type. | Strong label match; exact construction and current stock unverified. |
| NCERT-PHY-KIT-049 | Wire gauge | Activity 8 names a wire gauge as the heating support. | Strong label match; source register notes the canonical label/use needs review. |
| NCERT-PHY-KIT-029 | Plastic beaker (100 mL and 250 mL) | Activity 8 specifies a 500 mL metallic jug/mug. Capacity and material differ. | Possible container substitute only; not an exact match. |
| NCERT-PHY-KIT-035 | Spirit lamp | Activity 8 names a burner. A spirit lamp is not shown to be the same specified heat source. | Possible alternative only; requires Physics and safety review. |
| NCERT-PHY-KIT-050 | Boiling tube fitted with glass tube in a rubber cork | Activity 8 describes a hard-glass boiling tube with a separate cork hole to hold the thermometer. Fit, glass grade and assembly configuration are not established. | Possible component/configuration match only. |

The Activity 8 list also requires paraffin wax and a 500 mL metallic jug/mug. Paraffin wax is not a specified row in the 106-item Physics kit register, and the existing 100/250 mL plastic-beaker entry does not establish the stated 500 mL metallic vessel. A stand assembly (NCERT-PHY-KIT-007) exists in the manual register, but it is not currently linked in the B01 row; this audit does not add it without a separate clamp-stand equivalence review. The list does not provide a wax sample mass, paraffin grade/brand/composition, boiling-tube dimensions, cork dimensions or a technical acceptance specification.

The current B01 item IDs, proposed asset IDs, model-rule ID and test-vector IDs are retained without promotion. They describe candidates/plans, not implemented assets or verified apparatus.

## 4. Separation from the existing EXP-14 cooling-curve worksheet

The implemented `RBSE-XI-PHY-EXP-14` worksheet covers cooling of a **hot body** for a Newton's-law-of-cooling analysis: enclosure/reference-water temperatures, two thermometers, excess temperature and a log-linear fit to derive a cooling constant. B01 is a **molten-wax state-change** activity: one wax-temperature trace against elapsed time, a phase-change region, melting-point interpretation and liquid-state interval.

These are different tasks and different scientific outputs. Do not reuse EXP-14's two-thermometer model, enclosure-temperature correction, logarithmic regression or cooling constant for B01. A generic chart component may be evaluated separately, but the B01 domain model and tests must represent wax phase change and measured data only.

## 5. Safety, rights and scientific-integrity gates

- The comparator method uses a burner, heated water bath, hot wax, hot glassware and removal/handling of a heated tube. NCERT explicitly says not to heat the wax-containing boiling tube directly on a flame and gives the 20 °C precaution described above. The source does not constitute a LabVerse safety assessment or school approval.
- Keep the app virtual/data-analysis-only until a qualified Physics teacher/laboratory safety reviewer approves the exact method, apparatus substitutions, supervision boundary, handling controls and any locally applicable stop conditions. Do not present this as a home experiment or an unsupervised physical procedure.
- The manual states ALL RIGHTS RESERVED. Use original LabVerse-authored explanations, graphs and assets; do not reproduce NCERT prose, tables, diagrams or artwork. A rights/reuse review is still required for any planned derivative content.
- No melting point, wax property, mass, time series, plateau tolerance, sample composition or result is prefilled. Do not force an ideal horizontal plateau or silently infer a melting point from an unreviewed threshold.
- Any later data worksheet should preserve learner-entered temperature and actual elapsed-time observations, instrument ranges/least counts, ambient conditions, wax identity/source and raw readings. It must distinguish measured values from calculations and interpretation. No live heater, sensor, physical stock or real-time simulation is implemented by this audit.

## 6. Audit outcome and next gate

- RBSE supplied-copy page 118 title mapping: **confirmed**.
- Official RBSE byte/revision identity and detailed RBSE method: **open**.
- NCERT Manual 13164 Activity 8 comparable method text: **inspected; not RBSE approval**.
- Candidate item links: **retained as unverified**, with exact-type versus possible-substitute distinctions above.
- NCERT rights review, apparatus equivalence/procurement/stock, thermometer calibration/range, Physics expert review and safety approval: **open**.
- Application code and app tests: **not changed / not run**. The source audit and catalogue/documentation update do not implement B01.

**Next exact task:** close the B01 provenance, rights, Physics-method/equipment and hazard/supervision review gates. Only after those are documented should a task-scoped, student-input cooling-curve data worksheet be specified. Do not reuse EXP-14's Newton-cooling fit or claim a real wax/heating simulation.

**Phase state remains:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
