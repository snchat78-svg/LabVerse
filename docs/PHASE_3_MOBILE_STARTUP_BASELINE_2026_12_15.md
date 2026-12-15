# Phase 3 — Synthetic mobile startup and offline-resume baseline

**Date:** 2026-12-15  
**Status:** Measurement and exact-head CI **VERIFIED**.  
**Implementation/test commit:** [`3c3429a`](https://github.com/snchat78-svg/LabVerse/commit/3c3429a0f4756cf6080fa561c3dbd17d34644007)  
**Branch:** `main` only.

## Measurement design

- Three independent cold-start runs in fresh Chromium contexts.
- Mobile-emulated viewport: 360 × 800 CSS pixels, device scale factor 2.625, touch enabled.
- Controlled slow-device/network profile: 4× CPU throttling and Fast 3G emulation (150 ms latency, 1.6 Mbps download, 750 Kbps upload).
- Browser HTTP cache disabled for each cold-start sample.
- Separate online warm-up and service-worker installation, followed by a fresh navigation while offline using the cached app shell.
- Captured UI-ready wall time, navigation/paint timing, JavaScript/CSS resource timing bytes, and app-shell cache counts.
- The UI-ready wall-time stopwatch includes the explicit 200 ms post-render settling wait in the test. FCP/LCP and DOM timing are reported separately.
- Resource byte values are Resource Timing `encodedBodySize`; offline cache-served resource bytes are not a network-transfer total and must not be compared directly with cold online values.

## Exact-head CI verification

All three workflow runs below reported the same `head_sha=3c3429a0f4756cf6080fa561c3dbd17d34644007`:

- React app [Actions #495 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49538452413). All steps passed: pinned install, TypeScript, generated subject-data check, production build and bundle budget, PWA/offline shell, this new mobile baseline, service-worker lifecycle, React browser smoke **83 groups**, static↔React parity **16 groups**, and item-level stockroom coverage **515/515 IDs + 515/515 cabinet memberships**.
- Scientific source-data integrity [Actions #283 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49538453106).
- App dependency-lock verification [Actions #7 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49538452503).

## First measured baseline

<text>Profile: synthetic Chromium mobile, not a physical phone.</text>

| Metric | Cold-start median (3 samples) | Offline reopen |
|---|---:|---:|
| App UI-ready wall time (includes 200 ms settle) | **1,236 ms** | **315 ms** |
| First Contentful Paint | 1,028 ms | 108 ms |
| Largest Contentful Paint | 1,028 ms | 108 ms |
| DOM content loaded | 902 ms | 52 ms |
| Response start | 2 ms | 13 ms |
| JavaScript resources | 1 | 1 |
| JS Resource Timing encodedBodySize | 91,225 bytes | 308,336 bytes* |
| CSS resources | 1 | 1 |
| CSS Resource Timing encodedBodySize | 11,347 bytes | 64,934 bytes* |
| Cached shell entries before offline reopen | — | 36 |
| Cached JavaScript entries | — | 31 |
| Offline navigation response | — | **HTTP 200** |

*Offline resource byte counts describe cache-served Resource Timing entries; they are not bytes downloaded over the network and are not directly comparable to the cold-start values.

### Individual cold-start samples

| Sample | UI-ready wall time | FCP | LCP | DOM content loaded |
|---|---:|---:|---:|---:|
| 1 | 1,250 ms | 1,040 ms | 1,040 ms | 906 ms |
| 2 | 1,236 ms | 1,028 ms | 1,028 ms | 902 ms |
| 3 | 1,226 ms | 1,020 ms | 1,020 ms | 901 ms |

The machine-readable record was emitted by the passing mobile-baseline step at 2026-12-15 12:20:59 UTC. The workflow log is the source for the sample values.

## Interpretation and limits

This is a repeatable **synthetic Chromium profile**, not a physical Android benchmark. The offline-resume measurement is a browser navigation/reopen against the service-worker app shell, not a native Android application or an operating-system-suspended process resume. The UI-ready wall-time includes a deliberate 200 ms settling wait; use the browser paint/navigation values when comparing timing profiles.

No new startup/offline performance budget is set from this first synthetic measurement. The app already passed its existing bundle-budget gate; a new budget or optimisation target should wait for more representative evidence. Do not infer physical-device performance from these figures.

## Fixed roadmap state

Phase 1.1 **IN PROGRESS**; Phase 2 **BLOCKED**; Phase 3 **PARTIAL**; bounded Phase 4 navigation **DONE**; Phase 4.1 **IN PROGRESS**; Phases 5–6 **NOT STARTED**.

No curriculum source, task mapping, inventory identity, physical stock, scientific method, chemical quantity/concentration, safety approval, rights decision, 3D asset or experimental result was changed by this engineering slice.

## Next exact task

Continue the permitted Phase 3 engineering track with a **measurement-only mobile interaction/long-task baseline** for entering Physics, Chemistry and Biology catalogues and opening the first Scientific Analysis view. Capture tap-to-view-ready timings and main-thread long tasks under the same synthetic profile. Do not set arbitrary interaction budgets before collecting the measurements. Keep Phase 2 blocked and do not start Phase 5/6.
