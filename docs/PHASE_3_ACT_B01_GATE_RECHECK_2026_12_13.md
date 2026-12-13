# Phase 3 — ACT-B01 external gate recheck (2026-12-13)

**Task:** `RBSE-XI-PHY-ACT-B01` — observe state change and plot a cooling curve for molten wax.  
**Disposition:** `GATE_RECHECK_PARTIAL; EXTERNAL_EVIDENCE_REQUIRED; IMPLEMENTATION_BLOCKED`  
**Branch:** `main` only. This is a bounded evidence recheck and validator regression; it does not alter the fixed phase order.

## 1. Official RBSE 2026–27 source identity

- Official index: [RBSE syllabus and instructions](https://rajeduboard.rajasthan.gov.in/anudeshika-etc/anudeshika-syllabus.htm). The live index lists `पाठ्यक्रम 2027 → कक्षा 11 हेतु`.
- Exact linked Class XI PDF: [11_2027.pdf](https://rajeduboard.rajasthan.gov.in/anudeshika-etc/11_2027.pdf). The index target is confirmed, but the PDF bytes could not be retrieved in this recheck. Its revision/date, size, SHA-256 and equality to the supplied `11_2027_copy.pdf` therefore remain **NOT VERIFIED**.
- The recorded supplied-upload digest `a1899f74bdf72303c0ada379c96b515f11ac3e61ba0d10c30f146b56e345a8c5` identifies that upload only; it is not an official-hosted-file digest.
- Prior-session official RBSE 2025–26 title continuity is historical evidence only and does not authenticate the current 2026–27 file or a detailed method.

**Gate:** `PARTIAL / OPEN`. No new official PDF hash or revision was obtained.

## 2. Comparable NCERT Activity 8 — evidence boundary

- Official English manual: [NCERT Manual of Secondary Stage Physics Laboratory Kit for Grades XI and XII, Activity 8, PDF p.110](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf#page=110) and [continuation, PDF p.111](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf#page=111).
- The official manual's Activity 8 is a **comparable NCERT method source only**, not an RBSE method approval. It gives the molten-wax cooling-curve task, a listed apparatus/material set, thermometer and clock precision capture, temperature readings at two-minute intervals, and temperature-versus-time plotting.
- The same source contains unresolved wording: its procedure says “at least 20°C above” the approximate melting point, while the precaution says “not more than 20°C above.” Do not infer a learner set point, maximum or safety threshold from that conflict. It requires qualified Physics and laboratory-safety adjudication.
- The PDF text was inspected; screenshot retrieval for the relevant pages failed in this session. The diagram/figure is not claimed as visually verified and is not copied.
- The manual's front matter states **ALL RIGHTS RESERVED** and a prior-permission restriction. This recheck makes no legal determination about general NCERT website policy versus the manual-specific notice. No NCERT prose, table, diagram or close paraphrase may be reused/adapted without written rights-holder clarification/permission. Use independently authored LabVerse content only while the rights gate remains open.
- A Hindi edition was also located as comparable corroboration during the source search; no separate item specification or permission is inferred from that search.

**Gate:** NCERT rights clarification/independent-content review remains **OPEN**; the comparator is not RBSE approval.

## 3. Method, item and safety boundaries

- The supplied RBSE 2026–27 copy page 118 remains title-level evidence only. No detailed RBSE apparatus list or method is established.
- Existing task-level traceability candidate IDs remain exactly as recorded in `data/catalogues/rbse_xi_physics_activity_traceability.csv`; per-item adjudication remains a separate one-to-many evidence view. The new validator deliberately checks both views independently rather than silently reconciling or overwriting them.
- In the item adjudication, exact-type/comparable method components, possible-only alternatives, and the unresolved no-ID metallic-jug/paraffin-wax requirement remain distinct. All candidate links stay `NOT_PROMOTED`. The absence of a catalogue ID is not a claim that the school has no stock.
- Exact apparatus specifications, wax grade/mass, school procurement/stock and calibration are not established. No candidate item is declared physically available or approved.
- Heating/burner, heated water bath, molten wax and hot glassware safety/supervision review remains open. Do not publish an unsupervised physical procedure or imply that a live heat simulation controls real hazards.
- B01 is not EXP-14: do not transfer EXP-14's two-thermometer enclosure correction, Newton-cooling log fit or cooling constant.

**Gate:** qualified Physics/method/equipment review and qualified laboratory safety/supervision sign-off remain **OPEN**.

## 4. Actual bounded engineering work in this recheck

Updated the existing `scripts/validate-physics-source-crosswalk.mjs` rather than creating a parallel validator. The current source-data workflow already runs this validator on changes to that file.

The ACT-B01 regression guard checks:
- one canonical task-level B01 row and its preserved seven candidate IDs;
- the independent item-level adjudication: four explicit NCERT analogue candidates, two possible-only candidates, and one unresolved no-ID jug/wax requirement;
- no candidate promotion, no physical-procurement assertion, no safety approval, and the existing source/method implementation gates;
- the separate task-level and item-level views are intentionally not forced to have identical candidate sets;
- the B01 source-audit document continues to retain both the “at least 20 °C above” procedure wording and the “not be heated more than 20 °C above” precaution wording, alongside the manual's ALL RIGHTS RESERVED notice.

The first exact-head source-data run (#214 on `ad05240`) exposed a pre-existing unmatched CSV quote in an unrelated ACT-A07 narrative row. No source-data row was edited. The validator now parses only the header plus the selected B01 record from that legacy activity-traceability CSV, leaving the unrelated A07 text untouched. The corrected validator then passed on exact head `d58f5647af59f9118710240cdcc4c4285fc6dc47`.

A short-lived intermediate commit `596eaad` had an incomplete Git tree because its tree operation omitted the base-tree SHA. This was corrected immediately by `d58f564`, restoring from the complete parent tree. The restored main tree contains 510 tracked paths, including the app, workflows and all required roadmap documents. The current branch is the restored tree; no source, app or roadmap phase was removed from the resulting main state.

**Exact-head CI for `d58f5647af59f9118710240cdcc4c4285fc6dc47`:**

| Run | Workflow | Result |
|---|---|---|
| [#215](https://github.com/snchat78-svg/LabVerse/actions/runs/49063849094) | Scientific source-data integrity | SUCCESS |
| [#418](https://github.com/snchat78-svg/LabVerse/actions/runs/49063849056) | React app checks | SUCCESS |
| [#297](https://github.com/snchat78-svg/LabVerse/actions/runs/49063849072) | Dashboard checks | SUCCESS |
| [#131](https://github.com/snchat78-svg/LabVerse/actions/runs/49063849058) | Dashboard browser smoke | SUCCESS |
| [#4](https://github.com/snchat78-svg/LabVerse/actions/runs/49063849061) | App dependency lock | SUCCESS |

All five runs reported the exact `d58f5647...` head SHA. Job steps were inspected; no failed steps were present. All five runs returned zero published artifacts. The source-data job log includes `ACT-B01 task/equipment crosswalk evidence gates: PASS` and `ACT-B01 unresolved method and rights source boundaries: PASS`. These checks validate record boundaries only; they do not approve B01's physical method or safety.

No app code, B01 worksheet, scientific model, assets, simulated results, physical stock, concentrations, hazards or approvals were added. The fixed roadmap and phase order are unchanged.

## 6. Latest main verification and no-repeat retrieval decision

- Exact-head React App [run #420](https://github.com/snchat78-svg/LabVerse/actions/runs/49064264462) SUCCESS at `0d542bfc5d61881161ec8f733246eab0b79b6280`; all app, browser, parity and stockroom coverage steps passed; no artifacts.
- The live official RBSE index shows the 2027 Class XI link target `11_2027.pdf`, but the PDF remains inaccessible through the web reader. A separate direct-file retrieval attempt also failed. No new file bytes/hash/revision were acquired. Do not repeat the same retrieval paths without a new authorised route.
- Existing B01 source/equipment and source-boundary regression run #218 remains PASS on `2aa2161`. Its work must not be repeated; only genuinely new external evidence can advance the open gates.

## 7. Follow-up validator path correction and final exact-head verification

- The source-data validator's external-audit path was corrected to be repository-root-relative.
- Exact-head [source-data CI #218](https://github.com/snchat78-svg/LabVerse/actions/runs/49064168055) for `2aa21612478183e61fcb17d9d7876bec5b4761e2` completed SUCCESS. The B01 task/equipment candidate guard and unresolved method/rights wording guard both printed PASS. All other workflow steps passed; no artifacts were published.
- The prior code head `d58f564` also passed exact-head React app #418, dashboard #297, dashboard browser smoke #131 and app dependency lock #4. These app checks are separate from physical method/safety approval.

## 6. Gate register and next action

| Gate | Status | Evidence required to close |
|---|---|---|
| Official RBSE 2026–27 bytes/revision | PARTIAL / OPEN | Obtain official original bytes; record URL, revision/date, size and SHA-256; compare against supplied upload |
| NCERT rights | OPEN | Written rights-holder clarification/permission, or completion of the documented independent-content review boundary |
| Physics method/equipment | OPEN | Qualified written method adjudication, explicit apparatus equivalence/specification and unresolved 20°C wording resolution |
| Laboratory safety/supervision | OPEN | Qualified review of exact setup, supervision and stop conditions |
| B01 worksheet/model/tests | NOT STARTED / IMPLEMENTATION BLOCKED | Only after required external gates above are documented closed |

**Next exact task:** continue `RBSE-XI-PHY-ACT-B01` gate closure only. First retrieve/authenticate the official `11_2027.pdf` bytes and revision and hash-compare them with the supplied upload; record the external rights, Physics/equipment and lab-safety decisions as they become available. If evidence is unavailable, preserve the blocker. Do not restart A01–A07, reuse EXP-14, implement B01, or jump to B02.

**Phase status unchanged:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.


## 8. New primary-source evidence — NCERT Physics Laboratory Kit Manual (2026-12-13)

**Source:** [NCERT, माध्यमिक स्तर भौतिकी प्रयोगशाला किट मैनुअल — कक्षा 11 और 12, Activity 8 (official PDF; printed page 86)](https://www.ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_HI.pdf#page=112). The retrieved document identifies itself as document 13240, ISBN 978-93-5292-564-3, first edition August 2022, and carries an explicit all-rights-reserved notice.

- Activity 8 is titled as observing change of state in wax and plotting the cooling curve of molten wax. The apparatus list includes a 500 mL metallic jug/mug, tripod, wire gauze, clamp stand, hard-glass boiling tube, laboratory thermometer with 0.5 °C least count, stopwatch, burner, paraffin wax and a one-hole cork.
- This is **new apparatus provenance / comparator evidence only**. It does not authenticate RBSE's 2026–27 PDF, approve an RBSE method, establish LabVerse physical stock, establish exact apparatus equivalence, or constitute expert/safety sign-off. Existing candidate IDs and NOT_PROMOTED statuses remain unchanged.
- **Unresolved method wording conflict:** the procedure's water-bath instruction specifies a minimum margin above the approximate wax melting point, while the precautions separately limit the wax temperature to no more than a 20 °C margin above its melting point. These refer to different stated contexts and do not provide a safe, unambiguous set point for implementation. Do not reconcile them by assumption, turn either phrase into an app control, or claim a validated heating method. A qualified Physics reviewer must adjudicate the source interpretation and a qualified laboratory-safety reviewer must approve the exact setup, supervision and stop conditions.
- **Rights boundary:** the manual's explicit all-rights-reserved notice does not grant permission to reproduce or adapt its expression, tables or figures. The already-recorded independent-content route remains the only working content route unless a written rights decision is obtained; this note paraphrases the equipment evidence and does not copy manual content.
- The source remains NCERT, not RBSE. The official RBSE `11_2027.pdf` bytes/revision/hash and comparison with the supplied upload remain NOT VERIFIED.

No code, candidate mapping, physical stock record, scientific result, safety state, worksheet or model was changed. All ACT-B01 external gates remain OPEN and implementation remains BLOCKED.


## 8.1 English-edition metadata and independent Activity 8 cross-check (2026-12-13)

- The official English-language NCERT *Manual of Secondary Stage Physics Laboratory Kit, Grades XI–XII* identifies itself as document 13164, ISBN 978-93-5292-653-4; first edition October 2018, with reprints in January 2019, March 2020 and August 2024. [Official NCERT PDF, Activity 8](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf#page=110).
- Printed pages 81–83 cover the wax phase-change/cooling-curve activity. The stated apparatus includes a 500 mL metallic jug/mug, tripod, wire gauze, clamp stand, hard-glass boiling tube, Celsius thermometer of 0.5 °C least count, stopwatch/stop-clock, burner, paraffin wax and one-hole cork.
- The English edition independently corroborates the Hindi-edition comparator, but neither authenticates the RBSE 2026–27 PDF, grants RBSE method approval, proves physical school stock or completes apparatus equivalence.
- The English procedure specifies heating in the water bath to at least 20 °C above the approximate melting point; its precautions say wax should not be heated more than 20 °C above its melting point. The conflict is unresolved. Do not infer or publish a numeric set point or safety limit; qualified Physics and laboratory-safety adjudication remain required.
- NCERT front matter identifies document 13164 and an ALL RIGHTS RESERVED notice. No rights permission is claimed; preserve the original LabVerse-content route. PDF text was inspectable, but the screenshot endpoint failed in this pass, so the diagram is not visually verified or copied.
- Exact-head React app Actions [run #422](https://github.com/snchat78-svg/LabVerse/actions/runs/49067449966) passed at code/documentation head `dc941b1`; this verifies app checks only, not the external science/rights/safety gates.

All B01 gates remain open, no candidate ID is promoted, and implementation remains blocked.

## 2026-12-13 — Fresh ACT-B01 official-source route check and exact-head handoff

- Pre-update main head: `211f75f1e2ba19782648ffa01352189dba68de8a`. Exact-head React App Actions [run #423](https://github.com/snchat78-svg/LabVerse/actions/runs/49068566784) passed with matching `head_sha`; install, TypeScript, generated subject data, production build, bundle budget, preview, browser smoke, dashboard↔React parity and 515-item stockroom coverage passed.
- Freshly opened the live official RBSE syllabus index: its 2027 Class XI entry still links to `https://rajeduboard.rajasthan.gov.in/anudeshika-etc/11_2027.pdf`. Following that link remains inaccessible in the web reader; a separate container-side download attempt also failed.
- Search surfaced third-party 2026–27 syllabus copies, but none is an authorised RBSE host copy suitable for official revision/byte authentication. No official PDF bytes, revision metadata, size or SHA-256 were obtained; no comparison to `11_2027_copy.pdf` is claimed. Do not repeat the same direct URL through the already-failed routes.
- No gate closed, no candidate promoted, no validator rerun, and no B01 worksheet/model/assets/tests were added. ACT-B01 remains `EXTERNAL_EVIDENCE_REQUIRED; IMPLEMENTATION_BLOCKED`.
- Fixed phase state unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
- Next work remains limited to genuinely new official RBSE file bytes or the already-required documented rights, qualified Physics/equipment and laboratory safety/supervision decisions. Keep B01 blocked until all mandatory gates are reviewed and closed; do not restart A01–A07, reuse EXP-14, jump to B02 or begin Phase 5 asset work.

---
