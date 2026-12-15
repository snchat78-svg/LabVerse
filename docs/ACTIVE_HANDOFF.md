# LabVerse — active handoff (2026-12-15)

## Latest verified checkpoint — selective Physics worksheet loading

- Repository: [snchat78-svg/LabVerse](https://github.com/snchat78-svg/LabVerse)
- Working branch: `main` only.
- Verified code/test head: https://github.com/snchat78-svg/LabVerse/commit/48ebe626220a2d6b04c15f525b7a0334efa7e8fb.
- Exact-head React app [Actions #508 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49556002296); matching head SHA 48ebe626220a2d6b04c15f525b7a0334efa7e8fb.
- Full report: [PHASE_3_SELECTIVE_PHYSICS_WORKSHEET_LOADING_2026_12_15.md](PHASE_3_SELECTIVE_PHYSICS_WORKSHEET_LOADING_2026_12_15.md).
- EXP-01…EXP-16 no longer mount when Physics Scientific Analysis opens with no selected task. The new Physics practical/activity selector loads only the chosen task's worksheet. Switching practicals unmounts the previous calculator; all existing calculators and activities remain reachable.
- The Observation Notebook remains available separately. Its raw-observation-only boundary and no-fabricated-results rule are unchanged.

## Current verified evidence

- Mobile synthetic profile: 360×800, DPR 2.625, 4× CPU, Fast 3G (150 ms latency / 1.6 Mbps down / 750 Kbps up), cache disabled; three fresh contexts per scenario.
- First Physics Analysis view with no worksheet selected: median **425.1 ms**, zero observed long tasks, one JS request (ObservationNotebook, **13,177 bytes**).
- Select Vernier: median **362.7 ms**, zero observed long tasks, two JS requests (**13,030 + 168 = 13,198 bytes**). The calculator chunks for unselected practicals do not load on the first Analysis entry.
- Subject catalogue medians: Physics **245.2 ms**, Chemistry **176.9 ms**, Biology **204.4 ms**.
- CI run #508: typecheck, generated subject data, build, bundle, PWA/offline shell, startup/offline baseline, interaction baseline, service-worker lifecycle, React smoke **84 groups**, parity **16 groups**, and stockroom **515/515 IDs + 515/515 memberships** all PASS.
- Synthetic Chromium only; not a physical Android device or APK test. Production CSS gzip is **11,221 / 11,264 bytes**, so avoid unnecessary global CSS additions.

## Fixed phase state

- Phase 1.1 — **IN PROGRESS**
- Phase 2 — **BLOCKED**
- Phase 3 — **PARTIAL**
- Bounded Phase 4 navigation — **DONE**
- Phase 4.1 — **IN PROGRESS**
- Phase 5 — **NOT STARTED**
- Phase 6 — **NOT STARTED**

## Next exact task

Next permitted Phase 3 task: extend the same three-sample mobile interaction measurement to the first Chemistry and Biology Scientific Analysis views. Record the lazy JS chunks, resource bytes and long tasks; determine whether the shared Observation Notebook is needed on each route before making any further loading change. Preserve the NOT_MODELLED/no-results boundary.

## Open external evidence gates

1. **Phase 1.1 / ZN-01:** recover the exact complete `BIO-KIT-WITH-MICROSCOPE` original through a materially new authorized route; record full byte count and SHA-256 before inspecting SPEC-047 PDF p.54 / printed p.59 and SPEC-125 PDF p.140 / printed p.145. Do not repeat ZN-01 route 12, request another upload, or substitute a mirror/related manual/kit.
2. **Phase 4.1:** qualified Physics/Biology decisions remain pending for `ALIGNMENT`, `LIQUID_TRANSFER`, `DATA_RECORDING` and `SAMPLE_CONTAINER`. Keep provisional UI alternatives/disclosures.

Do not start blocked Phase 2 or Phases 5–6 while prerequisites remain open. No science source, curriculum, stockroom identity, quantity, method, safety, rights, expert approval or 3D asset was changed in this performance slice. No APK, cloud sync, real 3D environment or validated experiment runtime is claimed.