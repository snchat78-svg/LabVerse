# Phase 3 — English application language contract

**Date:** 16 December 2026  
**Repository:** `snchat78-svg/LabVerse`  
**Branch:** `main`

## User requirement

The learner-facing LabVerse application interface and any future Android APK must remain English. Hindi is for GitHub handoff, roadmap and engineering documentation only. The application must not switch language automatically from the device/browser locale.

## Verified baseline and changes

- `app/index.html` already declares `<html lang="en">`.
- `dashboard/index.html` already declares `<html lang="en">`.
- Existing React app workspace names and interface labels are English; the offline notice uses “Offline mode” and English explanatory text.
- Added `"lang": "en"` to `app/public/manifest.webmanifest`, so the installable PWA explicitly declares English metadata.
- Extended `app/tests/pwa-offline.mjs` to assert that the rendered document declares `lang="en"` and that the installed PWA manifest declares `lang: "en"`.
- Added requirement **FR-20** to `docs/REQUIREMENTS.md`, accepted decision **ADR-011** to `docs/DECISIONS.md`, and the English-only application language rule to `docs/UI_UX_SPEC.md`.
- The installed web application in this repository is a React/Vite PWA. The inspected app package does not currently include a native Android/Capacitor build pipeline; this change sets the English language contract for the future APK too, but does not claim an APK was built.

## Verification status

- Code/documentation edits committed to `main`.
- PWA browser acceptance is the required regression check because it validates both document and manifest language while running the existing offline acceptance flow.
- **Exact-head React CI after these edits: pending at the time of this report.** Do not mark the new assertions verified until the workflow completes successfully at the tested commit.
- No physical Android device test was performed. No Android/WebView, APK, native lifecycle or low-memory result is claimed.

## Phase status

No phase status changed: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phase 5/6 NOT STARTED.

## Next exact task

Run the physical Android PWA field acceptance checklist on a real handset and record actual device/build details, offline draft recovery, subject isolation, lifecycle results and five startup/readiness samples. If a repeatable defect is observed, implement only that specific fix, add a regression and verify its exact `main` head. Do not repeat already-passed synthetic offline flows without a new failure or evidence.
