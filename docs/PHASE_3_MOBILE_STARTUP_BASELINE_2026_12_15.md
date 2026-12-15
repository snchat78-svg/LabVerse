# Phase 3 — Synthetic mobile startup and offline-resume baseline

**Date:** 2026-12-15  
**Status:** Instrumentation added; first exact-head CI measurement pending.  
**Branch:** `main` only.

## Measurement design

- Three independent cold-start runs in fresh Chromium contexts.
- Mobile-emulated viewport: 360 × 800 CSS pixels, device scale factor 2.625, touch enabled.
- Controlled slow-device/network profile: 4× CPU throttling and Fast 3G network emulation (150 ms latency, 1.6 Mbps download, 750 Kbps upload).
- Browser HTTP cache is disabled for each cold-start run.
- A separate same-context run warms and installs the production service worker, then measures a fresh navigation while offline using the cached app shell.
- Metrics include app UI-ready wall time, navigation timing, First Contentful Paint, Largest Contentful Paint when exposed by Chromium, JS/CSS encoded resource bytes, and offline cache entry counts.
- The CI step emits machine-readable JSON in its log and a compact table in the GitHub Actions step summary.

## Interpretation boundary

This is a repeatable **synthetic Chromium profile**, not a physical Android benchmark. The offline-resume measurement is an offline browser navigation/reopen, not a claim about a native Android app or an operating-system-suspended process. Missing paint metrics are reported as null rather than fabricated.

No startup/offline performance budget is set from this first measurement. A budget or optimization target must be proposed only after inspecting the observed cold-start samples and offline-resume result. Existing PWA and service-worker lifecycle tests remain separate and are not repeated as a substitute for this measurement.

## First measurement

**Pending the first exact-head GitHub Actions run.** Record the run URL, exact `head_sha`, median cold-start values, each of the three samples, offline-resume values and any environment/test limitations here after inspecting the run logs and step summary.

## Fixed roadmap state

Phase 1.1 **IN PROGRESS**; Phase 2 **BLOCKED**; Phase 3 **PARTIAL**; bounded Phase 4 navigation **DONE**; Phase 4.1 **IN PROGRESS**; Phases 5–6 **NOT STARTED**.

## Next exact task

Inspect the mobile baseline step on the exact main-head Actions run. If the instrumentation fails, correct that failure before using any values. If it passes, preserve the measured values and decide the next performance work from evidence. Do not enter blocked Phase 2 or start Phase 5/6.
