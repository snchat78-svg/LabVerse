# LabVerse — Active Handoff (2026-12-18)

## Current verified repository state

- Repository: `snchat78-svg/LabVerse`; continue on `main` only.
- Last inspected `main` HEAD before this handoff refresh: [`c8433f6`](https://github.com/snchat78-svg/LabVerse/commit/c8433f61f2494b8058f752150fb255ad30a2668b).
- Latest application/source-data CI-tested head: [`bdee511`](https://github.com/snchat78-svg/LabVerse/commit/bdee51126d12f142cfb2c97da91c655cc24e9f0d).
- React app checks: [Actions #586 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/50222768324), exact `head_sha=bdee51126d12f142cfb2c97da91c655cc24e9f0d`.
- Scientific source-data integrity: [Actions #325 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/50222768070), same exact tested head.
- The two commits from `bdee511` to `c8433f6` changed only `docs/ACTIVE_HANDOFF.md` and `docs/LABVERSE_HINDI_STATUS_AND_HANDOFF.md`; no app source, tests or workflows changed.
- GitHub Pages deployment is complete: [manual deploy run #2 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/50060459581), deployed source commit `1b34a2c1faf9250d847d4f6c40c3c9466e292873`.
- Live React PWA: https://snchat78-svg.github.io/LabVerse/
- Preserved legacy static dashboard: https://snchat78-svg.github.io/LabVerse/dashboard/
- Do not repeat Pages configuration/deployment unless a new app/workflow change or a real deployment failure requires it.

## Latest Android evidence

See [Phase 3 Android PWA field observation](PHASE_3_ANDROID_PWA_FIELD_OBSERVATION_2026_12_18.md).

- Owner reports PWA installation and basic offline use; the supplied home-screen screenshot shows the LabVerse launcher icon.
- Browser screenshot shows the live dashboard. It is partial evidence for A1, not proof of all routes.
- Device model, Android build, browser/version, display size and storage are NOT RECORDED.
- A2–A4 local-draft actions, itemised A5–A12 scenarios and all five timing samples remain NOT RUN / NOT EVIDENCED.
- Keep Phase 3 **PARTIAL**. Do not turn a general “offline works” report into a full persistence/lifecycle PASS.

## Next exact task — physical Android acceptance

Use the existing [Hindi Android PWA checklist](ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md) on the installed PWA at the live root URL. Do not clear site data, uninstall the PWA, or use Incognito before collecting results because learner drafts are device-local.

1. Record test date/time, phone model, Android build, browser/version, available storage, live URL and deployed SHA.
2. Online A2: Physics → Scientific Analysis → Observation Notebook. Add only the disposable test reading `FIELD-OFFLINE-NOTE`, value `15.2`, unit `cm`; verify local-save status.
3. Online A3: Physics → Virtual Experiment Lab. Add a Vernier caliper candidate placeholder; keep it explicitly labelled as a catalogue candidate, not verified apparatus.
4. Online A4: Biology → Research Studio. Save a disposable test question; confirm safety review remains pending/not reviewed.
5. Perform A5–A12 in checklist order: network off, force-close/relaunch, Notebook restore, Workbench restore, Chemistry/Physics subject isolation, Research Studio restore, offline subject navigation, online/offline recovery and background/screen-lock/relaunch.
6. Record PASS, FAIL or NOT RUN for each item. Collect five samples each for cold startup, warm startup, offline startup, Physics catalogue readiness and Scientific Analysis readiness.

Only fix a defect after it is repeatable and evidenced on the device. Synthetic Chromium timings are not handset results.

## Fixed roadmap gates — do not change or skip

| Phase | State |
|---|---|
| Phase 1.1 — source/equipment evidence | IN PROGRESS |
| Phase 2 — scientific source/data pipeline | BLOCKED |
| Phase 3 — app engineering, offline and performance | PARTIAL |
| Bounded Phase 4 — workspace navigation | DONE |
| Phase 4.1 — stockroom/equipment review | IN PROGRESS |
| Phase 5 — real 3D workbench | NOT STARTED |
| Phase 6 — advanced simulation/research | NOT STARTED |

Do not start blocked Phase 2 or skip ahead to Phases 5–6. Preserve the open source-authentication, rights, hazard, scientific-method and qualified-review gates. No native APK, cloud sync, real 3D apparatus or fully validated scientific runtime is claimed.

## Permanent product constraints

- Learner-facing app/PWA and any future APK UI stay **English only**. Hindi is for project documentation/handoff.
- Current installable target is the PWA; a native APK build pipeline is not present.
- Device-local drafts are not cloud sync or multi-device backup. Preserve them during the field test.

## Session start and close rules

At each new session, re-check the live `main` HEAD, this file, `docs/ROADMAP.md`, `docs/PHASE_STATE.md`, `docs/WORK_LOG.md`, and the latest relevant CI runs. Continue only the next unfinished task; do not repeat completed checks or invent results.

After each verified work unit, update this handoff, the relevant phase state and work log with exact commit/CI evidence. Keep fixed phase gates unchanged unless new qualifying evidence supports a formal roadmap decision.
