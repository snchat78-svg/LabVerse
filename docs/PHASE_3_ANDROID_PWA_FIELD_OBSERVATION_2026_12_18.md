# Phase 3 — Android PWA field observation (2026-12-18)

## Scope and evidence classification

This is a partial field-observation record for the deployed LabVerse React PWA. It records only what the repository owner reported and what is visible in the two screenshots supplied in the 18 December 2026 conversation. The screenshots are conversation evidence; they are not stored in this repository.

- Repository deployment tested: `https://snchat78-svg.github.io/LabVerse/`
- Deployment source commit: [`1b34a2c1faf9250d847d4f6c40c3c9466e292873`](https://github.com/snchat78-svg/LabVerse/commit/1b34a2c1faf9250d847d4f6c40c3c9466e292873)
- Observation date: 2026-12-18 (screenshots show approximately 09:34–09:37 local device time).
- Device model, Android build, browser name/version, display size and free storage: **NOT RECORDED**. Do not infer these values from the screenshots or account metadata.
- User statement: “Install ho gya or offline work kr raha hai.”
- Screenshot evidence:
  - Browser screenshot visibly shows the LabVerse dashboard loaded at the GitHub Pages host. The page header, Class 11 selector, dashboard metrics and the start of the Physics workspace card are visible.
  - Android home-screen screenshot visibly shows a LabVerse launcher icon.
  - The screenshots do not show the app launched in standalone mode while offline, local draft contents, a force-closed offline relaunch, or timings.

## Recorded observations

| Check | Status | Evidence / limitation |
|---|---|---|
| Main published dashboard renders in a browser | **PARTIAL PASS** | Dashboard is visible in the supplied screenshot. The screenshot does not demonstrate all three subject routes or the full A1 path. |
| PWA installation | **USER-REPORTED PASS** | Owner reports installation complete; home-screen screenshot shows a LabVerse launcher icon. Standalone launch was not separately captured. |
| Basic offline operation | **USER-REPORTED PASS — scope unspecified** | Owner reports offline use is working. Exact offline steps, routes and persistence scenario have not yet been itemised. Do not equate this with A5–A12 completion. |
| A2 Observation Notebook local save/restore | **NOT RUN / NOT EVIDENCED** | No disposable test reading or restore screenshot/result supplied. |
| A3 Virtual Experiment Lab candidate placeholder local save/restore | **NOT RUN / NOT EVIDENCED** | No candidate placeholder save/restore evidence supplied. |
| A4 Research Studio draft local save/restore | **NOT RUN / NOT EVIDENCED** | No research-draft save/restore evidence supplied. |
| A5–A12 offline force-close/relaunch, Notebook restore, Workbench restore, cross-subject isolation, Research Studio restore, offline navigation, network recovery and lifecycle | **NOT RUN / NOT ITEMISED** | General offline report does not establish each distinct scenario. |
| Five-sample startup/catalogue/Analysis timings | **NOT RUN** | No stopwatch observations supplied. |
| Android battery, thermal, low-memory and long-background behaviour | **NOT RUN** | Not evidenced by screenshots or user statement. |

## Interpretation

1. The deployed site is reaching the handset browser and a LabVerse launcher icon is present. Installation is recorded as user-reported, supported by the visible icon.
2. Basic offline operation is recorded as user-reported, not independently reproduced by this workflow.
3. The full offline/local-draft acceptance gate remains open. Do not mark the Phase 3 handset gate DONE, and do not change application code without a repeatable defect.
4. Local drafts are device-local. Do not clear site data, uninstall the PWA, or use Incognito while conducting the remaining checks. Use only disposable test values; do not enter private/student-identifying information.

## Next precise field task

Continue the existing [Android PWA field checklist](ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md):

- First complete A2–A4 online using the checklist's disposable test records and confirm the UI reports local save.
- Then perform A5–A12 in order with network disabled, including force-close/relaunch, restore and subject-isolation checks.
- Record each outcome as PASS, FAIL or NOT RUN, plus the exact phone/browser details. Capture screenshots only where useful and redact personal information.
- Collect the five required samples for cold, warm and offline startup, Physics catalogue and Scientific Analysis. Do not substitute synthetic Chromium timings.

**Phase 3 status: PARTIAL.** This report does not certify Android acceptance, a native APK, cloud sync, real 3D apparatus or scientific runtime.


## 2026-12-28 addendum — target handset profile; field test still pending

The owner specified the target handset for the next field pass as **Samsung Galaxy M31 (SM-M315F), Android 12**. This is device-profile information only. It does not prove that the 18-Dec-2026 screenshots, the installed PWA or any offline scenario were performed on this exact handset.

Still not recorded: Android build number, Chrome/browser version, display size, free storage, and the exact installed PWA deployment observed on the handset. The 18-Dec screenshots remain a partial dashboard/launcher observation. Installation and basic offline use remain user-reported with unspecified scenario coverage. A2–A12 and all five manual timing samples remain NOT RUN / NOT EVIDENCED. Keep the Phase 3 gate PARTIAL until those real-device observations are supplied.

**Current test target deployment:** `3d67dbb67d45a7aaa921313366a11e7d7a86fc43` — React app checks, source-data integrity and PWA deployment all passed on this same application SHA. These automated results are not handset field-test evidence.
