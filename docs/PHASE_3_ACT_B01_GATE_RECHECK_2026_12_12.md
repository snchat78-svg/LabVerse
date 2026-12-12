# Phase 3 — ACT-B01 external gate recheck and next-session handoff

**Date:** 2026-12-12  
**Task:** `RBSE-XI-PHY-ACT-B01` — observe state change and plot a cooling curve for molten wax  
**Disposition:** `GATE_RECHECK_PARTIAL; EXTERNAL_EVIDENCE_REQUIRED; IMPLEMENTATION_BLOCKED`  
**Branch policy:** `main` only.

## 1. Scope of this recheck

This is a bounded recheck of the open gates recorded in [the B01 source/method/equipment audit](PHASE_3_ACT_B01_MOLTEN_WAX_COOLING_CURVE_SOURCE_AUDIT_2026_12_12.md). It does not repeat ACT-A01–A07, re-audit the already-inspected NCERT Activity 8 text, or implement the worksheet.

## 2. Official RBSE source identity

- The official RBSE syllabus-and-instructions index currently exposes a 2027 syllabus entry and a Class XI syllabus link: https://rajeduboard.rajasthan.gov.in/anudeshika-etc/anudeshika-syllabus.htm
- The official index page was reachable during this recheck. The linked Class XI source PDF could not be retrieved through the available web retrieval path in this pass. Therefore its bytes, SHA-256, issuing revision and exact equality to the supplied `11_2027_copy.pdf` remain **NOT VERIFIED**.
- The existing upload hash `a1899f74bdf72303c0ada379c96b515f11ac3e61ba0d10c30f146b56e345a8c5` identifies the supplied file only. It is not evidence that the upload is byte-identical to the official hosted PDF.
- The repository may continue to say that the supplied-copy page 118 confirms the B01 title. It must not say that the official RBSE PDF or detailed RBSE method is authenticated until the original bytes are downloaded, hashed and compared, with revision/page mapping recorded.

**Gate:** `PARTIAL / OPEN`. No new official PDF hash or revision evidence was obtained.

## 3. NCERT manual rights: conservative publication boundary

Two official NCERT web statements need to be read together:

1. NCERT's general website policy says NCERT-hosted material may be reproduced with proper acknowledgement and subject to its stated conditions; it separately warns that third-party material requires permission from its rights holder: https://ncert.nic.in/rules/regulations/CopyRightPolicy.htm
2. The specific *Manual of Secondary Stage Physics Laboratory Kit for Grades XI and XII*, publication code 13164, ISBN 978-93-5292-653-4, carries an **ALL RIGHTS RESERVED** notice and a prior-permission restriction. Official PDF URL: https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf

This recheck does not make a legal determination about the interaction of the general policy and the specific publication notice. Until NCERT/the relevant rights holder provides a written clarification or permission applicable to this manual, LabVerse must not reproduce or adapt its prose, tables, diagrams, figures or other protected expression. Continue with independently authored explanations and original assets only; do not copy the activity table or apparatus illustration.

**Gate:** `OPEN — WRITTEN RIGHTS CLARIFICATION/PERMISSION OR A DOCUMENTED INDEPENDENT-CONTENT REVIEW REQUIRED`.

## 4. Physics method and equipment review

The existing source audit remains controlling:

- The user's RBSE upload supplies the activity title only; it does not supply the B01 method or a detailed equipment specification.
- NCERT Manual 13164 Activity 8 is comparator evidence only, not RBSE approval.
- Its heating instructions contain the unresolved “at least 20 °C above” versus “not more than 20 °C above” wording conflict. No learner set-point, maximum temperature, or safety limit may be inferred from that conflict.
- Equipment candidates remain provisional. IDs `009/031/034/049` are type/label/function candidates with exact specifications, calibration and actual stock unresolved. IDs `029/035/050` remain possible-only substitutions. No candidate is promoted to exact match, procured, calibrated or physically in stock.
- Paraffin wax grade/composition/mass, 500 mL metallic vessel, boiling-tube/cork dimensions and clamp arrangement are not established by the Physics kit register. Do not invent them.

**Gate:** `OPEN — QUALIFIED PHYSICS REVIEW AND ITEM-LEVEL EQUIVALENCE DECISIONS REQUIRED`.

Required reviewer record: reviewer role/qualification, source/version/page reviewed, accepted or rejected method choices, resolution of the 20 °C text conflict, exact apparatus specification or explicitly unknown fields, and date/sign-off. No reviewer or approval is claimed in this report.

## 5. Laboratory safety and supervision

The comparator method involves a burner, a heated water bath, molten wax and hot glassware. The earlier audit records the source precaution not to heat the wax-containing boiling tube directly over a flame. This is not a school risk assessment or permission to perform the activity.

- Keep B01 virtual/data-analysis-only in LabVerse. Do not provide an unsupervised home procedure, operational heating controls, or instructions that encourage physical handling.
- Do not expose a live burner/heater simulation that implies real temperature or hazard control.
- A qualified school laboratory safety reviewer must assess the exact proposed setup, substitutions, supervision, containment/handling, local rules and stop conditions before any physical-practical guidance is published.
- The unresolved method temperature wording must be resolved by the Physics reviewer and safety reviewer together; neither a software default nor an AI-generated threshold is an acceptable resolution.

**Gate:** `OPEN — NO SCHOOL/LAB SAFETY APPROVAL RECORDED`.

## 6. B01 implementation boundary

B01 is a molten-wax phase-change cooling curve, not the existing `RBSE-XI-PHY-EXP-14` hot-body/Newton's-law-of-cooling worksheet. Do not transfer EXP-14's two-thermometer model, enclosure/reference-temperature correction, logarithmic regression, or cooling constant.

After all required external gates are documented, the permitted first implementation scope is a bounded student-input observation/graph worksheet. It must preserve raw learner-entered temperature and actual elapsed-time observations, instrument range/least count, ambient conditions and wax identity/source; clearly distinguish measurements from derived interpretation; and avoid prefilled experimental readings, invented material constants, forced horizontal plateaus, inferred temperatures or live-sensor claims. The exact worksheet contract and tests are a later task, not authorized by this recheck.

## 7. Gate register

| Gate | Current evidence | Status | What closes it |
|---|---|---|---|
| RBSE source identity/revision | Official 2027 index entry seen; linked source PDF bytes/hash unavailable in this pass; supplied-upload hash only | PARTIAL / OPEN | Retrieve official original, hash it, compare with upload, record exact revision/page |
| NCERT publication rights | General website policy and specific manual ALL RIGHTS RESERVED notice both inspected | OPEN | Written NCERT/rights-holder clarification or permission, or documented decision to publish wholly independent content without protected expression |
| Physics method | Comparable Activity 8 text; temperature-margin conflict unresolved | OPEN | Qualified Physics reviewer’s written method adjudication |
| Equipment | Candidate IDs categorized as exact-type/function vs possible-only; no specs/stock/calibration proof | OPEN | Item-level specification/equivalence review and independently evidenced stock/calibration |
| Laboratory safety/supervision | Heating/hot wax/hot glassware hazards identified; no local review | OPEN | Qualified laboratory safety review with exact setup, supervision and stop conditions |
| B01 worksheet/model/tests | No B01 app implementation or tests in the source audit or this recheck | NOT STARTED | Only after the preceding required gates are closed; separate acceptance contract and tests |

## 8. Exact next task for the next conversation

**Continue only `RBSE-XI-PHY-ACT-B01` gate closure.** First obtain and authenticate the official RBSE Class XI 2026–27 PDF (download original bytes, record URL/revision/date/size/SHA-256 and compare to the supplied upload). In parallel, track written NCERT rights clarification, qualified Physics method/equipment review and qualified laboratory safety/supervision review. If any evidence is unavailable, record the specific blocker and do not implement B01 yet.

Do not restart A01–A07, jump to B02, reuse EXP-14, mark Phase 3 DONE, or change candidate equipment status without evidence. Keep the main phase statuses unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
