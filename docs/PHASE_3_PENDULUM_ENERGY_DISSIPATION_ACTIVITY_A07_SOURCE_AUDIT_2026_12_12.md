# Phase 3 — RBSE-XI-PHY-ACT-A07 source, method and equipment audit

Audit date: 2026-12-12  
Status: **SOURCE/METHOD/EQUIPMENT AUDIT COMPLETE — DESIGN ONLY; IMPLEMENTATION NOT STARTED**

## 1. Task identity and RBSE evidence boundary

The canonical task is `RBSE-XI-PHY-ACT-A07`, Class XI Physics, Activity A, title: **Study energy dissipation of a simple pendulum over time**. The existing task crosswalk points to the user-uploaded RBSE 2026–27 Class XI syllabus and page range 114–119; the prior exact page checkpoint identifies the activity title on uploaded PDF page 118. The registered upload is `11_2027_copy.pdf` (23,343,499 bytes; 155 pages; SHA-256 `a1899f74bdf72303c0ada379c96b515f11ac3e61ba0d10c30f146b56e345a8c5`). Its presence and hash identify the supplied copy only: it has **not** been byte-compared with the official RBSE endpoint.

The official RBSE syllabus index continues to list the 2027 Class XI syllabus link: https://rajeduboard.rajasthan.gov.in/anudeshika-etc/anudeshika-syllabus.htm (direct PDF target: https://rajeduboard.rajasthan.gov.in/anudeshika-etc/11_2027.pdf). Current official-byte identity, revision and errata remain unverified. The RBSE task row supplies a task title, not a detailed method, apparatus specification, graph instruction or damping model. Do not label the NCERT method below as RBSE-approved.

Existing source-of-truth records:
- `data/catalogues/source_pdf_registry_2026_11_10.csv` — RBSE-XI-SYLLABUS-2026-27 upload identity and provenance.
- `data/catalogues/rbse_xi_physics_activity_traceability.csv` — canonical A07 task row.
- `data/catalogues/phase1_source_authentication_procurement_gaps.csv` — current RBSE official-PDF byte-authentication blocker.

No previously registered RBSE/NCERT PDF is being requested again.

## 2. Comparable NCERT method inspected

Primary comparison source: NCERT, *Manual of Secondary Stage Physics Laboratory Kit for Grades XI and XII*, code 13164, ISBN 978-93-5292-653-4. The manual states first edition October 2018 and reprints through August 2024. Official PDF: https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf

Activity 7 is printed on pages 79–81. The text layer was inspected. A PDF-page screenshot attempt was unavailable through the current retrieval service, so **visual page verification is not claimed**. The publication carries an all-rights-reserved notice; LabVerse must author original explanations, graphics and UI rather than copy its figures or wording.

The source method, paraphrased:
- Apparatus named: heavy pendulum bob, laboratory stand, split cork, 1.5–2 m fine cotton thread, metre scale, spring balance, sheet paper and cotton.
- It gives (E_n=\tfrac12 kA_n^2) and (k=mg/L), where (L=l+r) is the effective length to the bob's centre, (m) is bob mass and (A_n) is the amplitude.
- The bob is released from a small angular displacement (not more than 15°); a scale is placed below it in the plane of swing. The source takes amplitude readings to 0.5 cm, starts with a stated example (A_0=15\,cm), and records the amplitude after 5, 10, 15, ... oscillations.
- It asks for a graph of (A_n^2) against oscillation count (n). It suggests adding a small cotton/paper strip to increase damping and repeating the observations.
- The observation page asks for bob mass, bob radius, thread length/effective length, spring-balance and metre-scale least counts, initial amplitude and the energy values.

This is **comparable historical NCERT guidance**, not proof of RBSE method equivalence, current procurement, or permission to reproduce NCERT content.

## 3. Method mismatch and scientific decisions

1. **“Over time” versus the NCERT x-axis:** the manual's observation table and graph use oscillation count (n), not elapsed seconds. Its apparatus list for Activity 7 does not explicitly include a stopwatch. LabVerse must not relabel (n) as seconds or claim that a cycle-count graph is an elapsed-time graph. The next worksheet should retain both the measured elapsed time (s) and cycle count (n) for each amplitude observation where the learner can measure them. The RBSE-facing graph should use actual elapsed time if time is the declared x-variable; a separate (A_n^2)-versus-(n) view may be labelled as the NCERT-comparable view.
2. **Energy approximation and units:** (E_n=\tfrac12(mg/L)A_n^2) is a small-angle pendulum approximation. Convert (m) to kg and (L,A_n) to metres before calculating joules; preserve the learner's raw entries and instrument least counts. (L=l+r) is only valid when (l) is measured from the suspension point to the top of the bob and (r) is the bob radius. Do not assume a bob mass, local (g), radius, calibration or measurement precision.
3. **Sign convention in the source table:** the printed column labels energy dissipation as (E_n-E_0). When energy has decreased, this quantity is negative; the positive amount of energy lost is (E_0-E_n). The worksheet must show the chosen definition explicitly (for example, “energy remaining” (E_n), “signed change” (E_n-E_0), and/or “positive energy dissipated” (E_0-E_n)); do not silently repeat a misleading positive-loss label with the negative expression. Obtain Physics review of the presentation before treating it as a validated result.
4. **No supplied damping law:** the source supports recording amplitude decay and comparing (A_n^2) as an energy proxy. It does not supply an air-resistance coefficient, pivot-friction coefficient, validated viscous-damping law or a universal exponential/linear fit. Do not infer a damping coefficient or force a monotonic curve from noisy measurements. Retain irregular observations and instrument resolution transparently.
5. **Changing the damping:** adding paper/cotton changes the bob's drag conditions and possibly its mass/geometry. Keep baseline and changed-damping runs separate, record the change, and do not attribute the difference to one physical coefficient without a validated model.

## 4. Equipment crosswalk audit

The existing five candidates remain provisional. The manual item register identifies these additional direct/possible candidates which were missing from the task row:
- `NCERT-PHY-KIT-024` — “Spring balance 250g”: the activity text names a spring balance and records its least count. Its actual calibration, least count, range accuracy and suitability for the bob-mass entry are not established.
- `NCERT-PHY-KIT-071` — “Folding meter scale”: the activity text requires a metre scale, but the item-register role note links this folding scale to the optical bench. Its suitability/placement for the pendulum amplitude measurement is a candidate match only.
- `NCERT-PHY-KIT-009` — stopwatch with split timeout: retained as a candidate for an actual elapsed-time data path, but the NCERT Activity 7 apparatus list and table do not specify timed readings; this is an adaptation to the RBSE “over time” wording, not an NCERT method claim.

Existing candidates:
- `007` laboratory stand assembly; `021` bob with hook; `040` cotton thread; `041` split rubber cork.
- `009` stopwatch, subject to the time-axis qualification above.

Paper/cotton damping adjuncts are not verified as separate supplied kit SKUs in the current item schedule. The 2018 manual's item schedule is not the current procurement BOM. The current Physics kit specification attachment is still unretrieved/authentication-blocked; item-register presence is not proof of delivery or actual school stock. All candidates remain **NOT_PROMOTED**. No dimensions, material grades, bob mass, stand stability, scale resolution or timing calibration are inferred.

## 5. Safety, rights and implementation boundary

- A07 remains virtual-only/bounded pending teacher and qualified Physics/safety review. No instruction to conduct an unsupervised physical swing test is added.
- Create original LabVerse assets and original paraphrased learning content. No NCERT diagrams, figures or long text are copied.
- Proposed model ID `PHY-OSCILLATION-PENDULUM-DAMPING-001` remains design-only. No validated damping solver, real-time physical sensing, 3D apparatus, calibrated instrument or scientific discovery is claimed.
- No experiment data is prefilled. Any synthetic test fixture must be labelled synthetic and must never be presented as an observation.

## 6. Decision and next exact work

**Audit outcome:** source/method/equipment review is recorded; A07 may move to a bounded student-input worksheet design/implementation task. The source mismatch, sign convention, candidate-equipment status and scientific limits above are mandatory acceptance constraints.

**Next exact task:** implement `RBSE-XI-PHY-ACT-A07` as a task-scoped, lazy-loaded student-input worksheet: record raw amplitude, actual elapsed time and cycle count; validate units and effective length; show an explicitly labelled (A^2)-versus-time graph and (separately labelled) optional (A^2)-versus-cycle-count graph; calculate energy only when all required sourced inputs are supplied; label the approximation and the (E_0-E_n) positive-loss convention; preserve raw readings/provenance in the local Observation Notebook; and add regression/browser coverage. Do not fit a damping coefficient, invent observations, promote equipment IDs or claim a 3D/real-time simulation. Keep domain review pending.

## 7. Verification record

- Repository: `snchat78-svg/LabVerse`; default branch: `main`.
- Prior app code/test head retained: `8bba36997579a0f222e8b1465d62c93e10ccc3f7`.
- Prior ACT-A06 exact-head React CI: Actions run #387 SUCCESS — https://github.com/snchat78-svg/LabVerse/actions/runs/48776645708 (82 browser groups, 16 parity groups, 515/515 stockroom IDs and memberships; typecheck, generated-data validation, production build and bundle budget passed).
- This audit changes source/roadmap documentation only; no application code or test suite was changed and no new application CI result is claimed. A07 implementation tests remain NOT RUN / NOT STARTED.
