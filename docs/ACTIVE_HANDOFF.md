## 2026-12-29 — Candidate model discovery added; APK #13 artifact built; exact-head verification underway

**Latest application/code commit:** [3f61460](https://github.com/snchat78-svg/LabVerse/commit/3f614600f164275c119a9a0318a114e2db78cb8a)  
**Latest main documentation commit before this checkpoint:** `3407d19df897071398e9edf811a2832af9306e5d`  
**This checkpoint records verified events only; in-progress workflows are not marked PASS.**

### Implemented
- Fixed Android emulator screenshot capture: stream PNG bytes through `adb exec-out screencap -p` to the CI workspace and write UI hierarchy to `/data/local/tmp`. Added exact-string regression checks. This replaces the prior shared `/sdcard` screenshot target that produced Permission denied.
- Added Research Studio's optional **Candidate rule discovery** extension. It compares constant, linear and quadratic empirical descriptions using leave-one-out RMSE; requires at least 6 complete pairs and 4 distinct X values; uses centred/scaled X; and shows a candidate only after the internal 10% relative-improvement screen. It preserves raw readings and reports incomplete/invalid rows separately.
- Added unit tests, report tests and browser smoke coverage for linear/quadratic selection, minimum-data gates, no-pattern cases, immutability and evidence-language boundaries.
- Kept candidate discovery and report/model extension chunks on-demand. Preserved the existing Research Studio/core route limit of 120 KiB gzip rather than raising it. Optional extensions have separate per-chunk/combined limits.
- Documented the candidate-model scope, limitations and the future independent-validation gates in `docs/RESEARCH_STUDIO.md` and `docs/PHASE_3_RESEARCH_STUDIO_CANDIDATE_MODEL_DISCOVERY_2026_12_29.md`.

### Exact application commit verification — still running at checkpoint
- React app checks [run #901](https://github.com/snchat78-svg/LabVerse/actions/runs/52539109130), code SHA `3f614600f164275c119a9a0318a114e2db78cb8a`: production build and bundle-budget check **PASSED**; the full job is still IN PROGRESS (no failures reported at last inspection).
- Android APK [run #13](https://github.com/snchat78-svg/LabVerse/actions/runs/52539108964), same code SHA: APK built and verified; artifact `LabVerse-Android-debug-13`, ID `18151358336`, size 4,113,471 bytes, available in the run's Artifacts section. Emulator smoke is still IN PROGRESS; do not mark device smoke PASS until screenshot, UI hierarchy and crash evidence complete.
- PWA deployment [run #163](https://github.com/snchat78-svg/LabVerse/actions/runs/52539163704), same code SHA: **SUCCESS**. Published GitHub Pages site: https://snchat78-svg.github.io/LabVerse/.
- The earlier 0682 React failure was a genuine bundle-budget overrun by always-loading model discovery. Corrected by making discovery explicitly user-opened and splitting optional chunks; the exact 3f614 React run's bundle-budget step then passed without widening the existing core limit.

### Scientific boundary
The algorithm identifies only a **candidate empirical relationship**. Leave-one-out validation reuses the same dataset and is not an independent experiment. It cannot prove causation, novelty or a scientific law. Independent observations, controls, uncertainty/provenance, prior-art review and qualified domain review are required before any promotion. Simulation data remain distinct from physical measurements.

### Phase status — do not overstate
Keep the roadmap's existing coarse status: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED. Android physical-handset A1–A12 and five timing samples remain unrecorded. 3D bench/runtime and validated domain simulation are not delivered by this feature. No weighted completion percentage is defined.

### Exact next work
1. Finish and inspect React run #901; if browser smoke fails, fix the reproduced issue without removing existing tests.
2. Finish APK run #13. Require emulator boot, APK install, foreground activity/PID, PNG screenshot, UI hierarchy and crash-buffer check. If screenshot/temp-path permissions still fail, inspect the exact failing command and change only that defect.
3. Keep physical-device field acceptance separate and record it only from an explicitly selected LabVerse handset.
4. Resume the next roadmap-authorised source/biology work only within existing evidence/approval gates; Phase 2 remains blocked until Phase 1.1 exit criteria are met.

---

## 2026-12-29 — APK #9 artifact confirmed; emulator smoke narrowed to screenshot permission issue

**Exact main SHA:** `e1d99b4345fe6b87ccd951160092be98456cc42e`.

- Android APK workflow [run #9](https://github.com/snchat78-svg/LabVerse/actions/runs/52514556611): APK build, TypeScript, Vite production build, Android/PWA preflight, Capacitor sync, Gradle `assembleDebug`, package identity, ZIP integrity, SHA-256 verification and APK artifact upload all **PASSED** (steps 1–15).
- Downloadable artifact is `LabVerse-Android-debug-9`, artifact ID `18140648777`, 4,109,188-byte ZIP, expires 28-Jan-2027. The separate emulator evidence artifact is `LabVerse-Android-emulator-smoke-9`, ID `18143167399`.
- Emulator boot now succeeds (boot completed after about 772 seconds), `com.labverse.app` installs successfully, launcher intent is sent, and the smoke script reaches the screenshot stage. The job then fails because `adb shell screencap -p /sdcard/labverse-emulator-smoke.png` returns `Permission denied`. This is a screenshot-path permission issue, not an APK/Gradle/package-install failure. Foreground/process files were generated; only three evidence files were uploaded because screenshot capture stopped the script. Do not mark emulator smoke PASS yet.
- Exact-head React checks [run #896](https://github.com/snchat78-svg/LabVerse/actions/runs/52514556573): **SUCCESS, 32/32 steps**. Scientific source-data integrity [run #835](https://github.com/snchat78-svg/LabVerse/actions/runs/52514556606): **SUCCESS, 149/149 steps**.
- PWA deployment [run #159](https://github.com/snchat78-svg/LabVerse/actions/runs/52515337131): typecheck, data, production build, browser acceptance, Pages artifact upload all passed; deploy-pages then failed to find the uploaded `github-pages` artifact metadata (`Found 0 artifact(s)`). Treat this as a deployment/artifact lookup failure, not an app-build failure; latest deployment on exact SHA `e1d99b4` is not confirmed.
- Current coarse phase state from the roadmap remains: Phase 1.1 **IN PROGRESS**; Phase 2 **BLOCKED**; Phase 3 **PARTIAL**; Phase 4 **DONE**; Phase 4.1 **IN PROGRESS**; Phases 5–6 **NOT STARTED**. The roadmap does not define a weighted project-completion percentage; do not invent one.
- No learner-facing app runtime, experiment content, scientific source evidence, or simulation behavior changed in this CI-only checkpoint. The Android output remains a debug/test-signed package, not a Play Store release.
- **Next exact work:** change screenshot capture to stream directly from `adb exec-out screencap -p` into the workspace artifact (avoid writing to shared `/sdcard`), add a regression assertion, rerun exact-main APK smoke and require foreground activity + live PID + screenshot + UI hierarchy + crash-buffer result. Separately retry Pages deployment or diagnose artifact metadata lookup. Then perform real handset acceptance and the Hindi PWA A1–A12/five timing samples on an explicitly selected LabVerse test phone; keep Phase 3 PARTIAL until observed.

---

## 2026-12-29 — APK artifact publication made independent of emulator boot

- Rechecked Android APK Actions run [#8](https://github.com/snchat78-svg/LabVerse/actions/runs/52464173961), exact head `b6afa9b38a75504ba6106ab0c1a577dff19487bc`. TypeScript, production web build, Android/PWA preflight, Capacitor sync, Gradle `assembleDebug`, APK package identity, ZIP integrity and SHA-256 verification all **PASSED** (steps 1–14).
- The TCG environment variable fixed the prior emulator-launch rejection: emulator v37 started under QEMU TCG. The emulator nevertheless remained ADB `offline` during startup and never reported `sys.boot_completed=1` within the configured 600-second boot window. The emulator step failed; artifact upload was skipped because it originally came afterwards.
- Same exact-head React checks [#894](https://github.com/snchat78-svg/LabVerse/actions/runs/52464174830) **PASSED**. This confirms the React app checks, not Android emulator or physical-phone acceptance.
- Pipeline correction: upload the verified debug APK, package metadata and SHA-256 immediately after APK verification and **before** starting the emulator. Upload emulator screenshot/UI/crash/log evidence in a separate `if: always()` step with missing evidence treated as a warning. This keeps a reproducibly built APK available even when the emulator host is too slow to boot.
- Added regression assertions for upload order, required APK/hash files and unconditional diagnostic upload. No learner app runtime, experiment catalogue, PWA offline behavior, scientific model, physical apparatus claim or signing key was changed.
- Keep Phase 3 **PARTIAL**. Emulator smoke has not passed; real-phone A1–A12 and the five manual timing samples remain unrecorded. Do not infer a LabVerse test handset from unrelated Android support work.
- **Next exact work:** verify the new exact-head APK run produces the downloadable `LabVerse-Android-debug` artifact before emulator boot; then diagnose/adjust the API 36 TCG emulator profile separately and require install, foreground process, screenshot and crash-buffer evidence before marking emulator smoke PASS. Physical-phone acceptance remains a separate user-device gate.

---

## 2026-12-29 — First LabVerse Android debug APK built, verified and uploaded

**Android APK Actions run #4: SUCCESS (19/19 steps), exact application SHA:** `fa12415bbab5251334f2cdb5adf39043fdcbf6d3`.
- APK artifact: `LabVerse-Android-debug-4`, artifact ID `18113719304`, archive size 4,109,188 bytes; expires 28-Jan-2027. Download from https://github.com/snchat78-svg/LabVerse/actions/runs/52449839231 (Artifacts section).
- APK name: `LabVerse-debug.apk`; size **4,471,145 bytes**; package `com.labverse.app`; version `1.0` / code `1`; min SDK 24; target/compile SDK 36. APK ZIP integrity passed and package identity was checked with Android build tools.
- APK SHA-256: `7778d378eaa2784a40f8318d53167baea8962045571a9f5b1a2925041d254ad7`.
- Uploaded artifact ZIP SHA-256: `62405813fb3737121cb5c9c8313fd23d75e10f118cd097590dd72d0c435ee817`.
- Android job passed SDK installation, locked web dependencies, pinned Capacitor 8.7.2, TypeScript, Vite production build, Android/PWA preflight, Capacitor Android project generation/sync, Gradle `assembleDebug`, package/ZIP/hash verification and artifact upload.
- Existing React/PWA source and offline service worker are packaged locally inside the APK. This is a **debug/test-signed build**, not a Play Store release; it has no production signing key. Do not assume a future release APK will install as an in-place update of this debug build.
- This APK build does **not** close real-phone validation: test handset/build/browser, first launch, offline use, local draft restore, lifecycle and five timing samples remain to be observed. Keep Phase 3 PARTIAL; do not mark A1–A12 PASS from CI or APK artifact existence.
- Exact next work: install this APK on an explicitly chosen LabVerse test phone; record actual phone model, Android version/build, browser/WebView version, free storage, install/launch behavior, screenshots of repeatable issues, and run the dedicated APK smoke test. Separately complete the existing Hindi PWA A1–A12 checklist with its five manual timings. Do not clear PWA site data or claim cloud sync.
- APK build report: `docs/PHASE_3_ANDROID_APK_BOOTSTRAP_2026_12_29.md`.

---

## 2026-12-29 — Capacitor web asset output path aligned with existing Vite build

- The API 36-compatible run #3 (https://github.com/snchat78-svg/LabVerse/actions/runs/52449570119) successfully installed the SDK, installed Capacitor 8.7.2, passed TypeScript and built the production web app. It then failed the Android preflight because the test assumed app/dist.
- Existing Vite config intentionally emits the deployable PWA to repository-root dist/ from app/, and the PWA precache script also reads that root output. The native wrapper is therefore being corrected to use webDir ../dist, and its preflight resolves and verifies the same location. The PWA output and deploy path remain unchanged.
- No React runtime, canonical data, PWA routing or production output path was changed; this correction points Capacitor at the existing generated output.
- Next exact run must prove preflight, Capacitor sync, Gradle build, APK identity, SHA and artifact upload. APK remains pending until then.

---

## 2026-12-29 — Stable Android SDK / Capacitor toolchain selected for the first APK

- The retry #2 (https://github.com/snchat78-svg/LabVerse/actions/runs/52449387974) on ad18e91f24546d03f30f3d344c98b90c6256e7cf got past SDK setup but failed when the stable SDK package feed could not resolve platforms;android-37. No React build or Gradle build was reached.
- To avoid coupling the first test APK to the Android 17 preview package/channel, the CI toolchain is now pinned to Capacitor 8.7.2 + Android API 36 / Build Tools 36.0.0. Capacitor's target-SDK matrix maps its 8.x line to API 36; API 37 is the 9.x target. This is a deliberately stable debug-build baseline, not a Play release claim.
- Updated install-only Capacitor pins and SDK/aapt package paths. React app sources, npm manifest/lockfile, PWA payload and scientific data remain unchanged.
- APK still pending: the new exact-head run must complete assembleDebug, verify com.labverse.app, check ZIP integrity, compute SHA-256 and upload the artifact.
- Keep real-device A1–A12 and five manual timing samples open.

---

## 2026-12-29 — APK SDK setup failure isolated and corrected; exact-head retry pending

- First Android workflow run [#1](https://github.com/snchat78-svg/LabVerse/actions/runs/52449194114) on `b5eba5b36641bf2fdf6e6406fd0d0ba39c990132` failed at `android-actions/setup-android@v3`, before app install/build. The action's default package list included legacy SDK package `tools`; the runner's current SDK repository returned **“Failed to find package 'tools'”** and exited 1.
- Corrected the workflow to request only `platform-tools` from setup-android and then explicitly install `platforms;android-37` and `build-tools;37.0.0`. Removed the duplicate piped licence-accept command because setup-android already accepts SDK licences.
- This is a reproduced CI environment/package-selection issue; no app source, scientific data, PWA manifest or lockfile was altered.
- React app run #52449194096: TypeScript, subject-data, Research Studio and expected-range checks passed; production build and bundle-budget checks also passed. Remaining React/PWA browser/profile steps were still running at last check. Source-data run #52449194119 was still running.
- **APK still not available:** retry must complete Gradle `assembleDebug`, package-ID/archive/hash verification and artifact upload on its exact main SHA before claiming an APK.
- Next: verify the corrected APK workflow on its exact commit, inspect any new build failure, and keep physical-device A1–A12 / five timing samples open.

---

## 2026-12-29 — Phase 3 Android debug APK build pipeline bootstrap

**Parent main before this work:** `84dbfc337130cd1f00f0ee157b20bdd342d87e6e`.  
**Priority:** start the installable Android package path without changing the existing real-device acceptance status.

### Implemented in this checkpoint
- Added `app/capacitor.config.json` for the LabVerse Android container (application ID `com.labverse.app`, display name `LabVerse`, built web assets from `dist`, HTTPS local origin).
- Added a focused pre-build configuration check for the Capacitor identity, PWA manifest, generated offline shell and required output files.
- Added `.github/workflows/labverse-android-apk.yml`. It installs the pinned Capacitor 9.2.1 toolchain for the build only, uses Node 24 / Java 21 / Android SDK 37, builds the existing React production bundle, generates the Android wrapper and creates a debug APK.
- The workflow verifies the APK package ID, ZIP integrity and SHA-256, then publishes the APK plus metadata as a GitHub Actions artifact.
- Capacitor packages are installed with `--no-save --no-package-lock`; the app's existing dependency manifest and lockfile are intentionally unchanged.

### Scope / safeguards
- This is an **internal debug APK**, not a Play Store release. No production signing key or signing secret is added.
- The APK packages the current React/PWA experience. It does not add the still-unbuilt 3D workbench, validated experiment solvers, physical apparatus, sensors or scientific approval.
- Capacitor's current Android support floor is API 26 / Android 8; this is a build compatibility floor, not evidence that a particular handset has been field-tested.
- The wrapper build pipeline is independent of the physical-device A1–A12 field-acceptance gate. Keep Phase 3 **PARTIAL** until real-device results and all five timing samples are recorded.
- The generated Android project is created in the CI workspace for this first APK bootstrap; it is not yet a committed Android Studio project. Native customization / production release packaging remains future work.

### Verification state at checkpoint creation
- Existing main-head React checks, source-data checks and PWA deployment were green on `84dbfc337130cd1f00f0ee157b20bdd342d87e6e` (React run #884, source-data run #826, PWA deployment run #147).
- New APK workflow result and artifact must be checked against the new commit SHA before claiming that an APK is available. A workflow file or queued run alone is not a successful APK build.

### Next exact actions
1. Inspect the new Android APK Actions run on the exact resulting main SHA; fix only errors reproduced in its logs.
2. Once the artifact exists, provide the debug APK artifact and record its SHA-256; test install/launch on a LabVerse-designated real Android phone without inferring the device from unrelated troubleshooting.
3. Complete the existing Hindi A1–A12 PWA checklist and five manual timing samples. Keep all unobserved results NOT RUN.
4. Continue Phase 1.1 source-recovery queue only when a materially new authorized source payload is available; do not substitute metadata or skip its evidence gates.

---

## 2026-12-28 — Phase 3 Research Studio repeatability gate; app CI and PWA deployment verified

**Exact verified and deployed application SHA:** `3d67dbb67d45a7aaa921313366a11e7d7a86fc43`.
**Parent repository main HEAD before this documentation update:** `c4f4fa11920350f60cbe728417f3b1bc9d25df87` (this update changes documentation only; app source is unchanged).

### Completed
- Research Studio draft schema is now v6. New same-X groups are shown as repeatability *candidates* until the learner explicitly confirms that readings are independent repeats under the same method and conditions.
- The confirmation is a learner assertion only, not independent verification or scientific approval. It is cleared when readings, variables/units, instrument details, source/method reference or protocol conditions change.
- Existing schema v1–v5 drafts migrate with confirmation false; existing readings and metadata are preserved. Status and Markdown report wording distinguish unconfirmed candidate groups from user-confirmed-but-unverified groups.
- Kept the checkbox with the lazy-loaded measurement summary, removed duplicate parent UI and shortened disclosure copy to remain within the existing bundle budget. The budget threshold was not raised.
- No uncertainty propagation, calibration, sensor functionality, method approval, 3D model, physical apparatus claim or experimental result was added.

### Exact-head verification and deployment
- React app checks [run #878](https://github.com/snchat78-svg/LabVerse/actions/runs/52234320838): **SUCCESS, 32/32 steps**, exact head `3d67dbb67d45a7aaa921313366a11e7d7a86fc43`; zero failed steps.
- Scientific source-data integrity [run #820](https://github.com/snchat78-svg/LabVerse/actions/runs/52234320837): **SUCCESS, 149/149 steps**, exact head `3d67dbb67d45a7aaa921313366a11e7d7a86fc43`; zero failed steps.
- PWA deployment [run #141](https://github.com/snchat78-svg/LabVerse/actions/runs/52234932897): **SUCCESS, 18/18 steps**, exact head `3d67dbb67d45a7aaa921313366a11e7d7a86fc43`; zero failed steps. The deployment publishes `https://snchat78-svg.github.io/LabVerse/` and preserves the static dashboard route `/dashboard/`.
- All three workflows were independently checked against the same exact `main` SHA. Chromium/browser CI and successful deployment still do not establish real-device Android performance or complete A1–A12 field acceptance.
- **The Android handset field-acceptance gate remains open.** No APK was built in this work unit.
### Phase state
Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED. CI/deployment success does not establish device-specific performance, real physical stock, scientific approval, rights, safety clearance or calibration.

### Android field-test readiness (28-Dec-2026)
- No LabVerse Android handset has been identified or confirmed for the next field-test pass. Do not infer a test device from unrelated Android troubleshooting conversations.
- Android build number, browser version, display size and free storage remain NOT RECORDED. Existing dashboard/launcher screenshots support only a PARTIAL A1 observation; installation and basic offline use remain USER-REPORTED with unspecified test scope. A2–A12 and all five timing samples remain NOT RUN / NOT EVIDENCED.
- Keep Phase 3 PARTIAL. Do not infer device acceptance from CI, deployment, the launcher icon or a general offline-use report.

### Exact next work
1. Run the real-phone procedure in [`docs/ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md`](docs/ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md) on the installed home-screen PWA using deployed SHA `3d67dbb67d45a7aaa921313366a11e7d7a86fc43`. Record device/Android/browser details, A1–A12 results and all five timing samples. The LabVerse field-test handset remains unidentified; do not mark any test PASS without an actual observation. Do not clear site data or uninstall; leave unobserved rows NOT RUN. Keep Phase 3 PARTIAL until actual device evidence is recorded.
2. Queue126 / `NCERT-BIO-WM-SPEC-151` remains a separate source gate. Obtain explicit user approval before sending any request to NCERT DEK for the original official item-specification PDF or its official attachment URL/version. No request or source file has been received; do not substitute tender mirrors/manuals or start Queue127.

---

## 2026-12-26 — Queue 125 / SPEC-150 verified; exact source-data CI green

**Verified code/data main at this checkpoint:** 5aa0803ed5f31233db544a1946c1197210d7c6dd.  
**Core implementation:** [b52e4ac](https://github.com/snchat78-svg/LabVerse/commit/b52e4ac40401b9a88fbcf05f4f3e85d592068778). Follow-up commits: [d285ec4](https://github.com/snchat78-svg/LabVerse/commit/d285ec43036f1513c76cefb4a2101f4b3186ea02), [0d4a66d](https://github.com/snchat78-svg/LabVerse/commit/0d4a66dbe7af52a96e908a34e86decf292dfafa1), [2d2902c](https://github.com/snchat78-svg/LabVerse/commit/2d2902c34c38a6af152c4a2f52991ba858760043), [b26ec06](https://github.com/snchat78-svg/LabVerse/commit/b26ec06b275d774c788725ea366651939a005060), [017cb44](https://github.com/snchat78-svg/LabVerse/commit/017cb4467c82c650305cb8249e2e1b18d98e6b35), [5641986](https://github.com/snchat78-svg/LabVerse/commit/5641986f1e9993f5c4cb1ccb8b05d1b75d5475ea), [6f2b087](https://github.com/snchat78-svg/LabVerse/commit/6f2b08711873df73121a9680b59df44e9dbb92ee), [215c6dc](https://github.com/snchat78-svg/LabVerse/commit/215c6dc66c7dcf9983421a47fcda95cb2ae2a8b8), and [5aa0803](https://github.com/snchat78-svg/LabVerse/commit/5aa0803ed5f31233db544a1946c1197210d7c6dd).

### Completed Queue 125 work
- Audited `NCERT-BIO-WM-SPEC-150`, “Permanent Slide - V.S. of Root Apex of a Dicot” (index row 150, printed p.167, detail PDF p.172, index PDF p.4).
- Added exactly one `POSSIBLE_ROLE_OR_VARIANT` candidate reference to `RBSE-XI-BIO-SP-04` for a possible meristematic-tissue microscopy sub-role only. RBSE SP-04 does not explicitly name root apex/meristem. Official NCERT Biology Class XI Laboratory Manual Exercise 4 is an independent role comparator, not authentication of the uploaded slide as the exact NCERT item or RBSE requirement.
- Explicitly excluded SP-05 onion-root-tip/grasshopper mitosis evidence and SP-07 apical-bud-removal experimental setup.
- Candidate adjudication, canonical crosswalk/gap register, dashboard source references, XI traceability mirrors, six-pack legacy view, stockroom audit, metadata snapshot, both unlinked-item ledgers, source-recovery ledger/report, follow-up reports, validators/tests and CI path/steps have been updated.
- Canonical SP-04 now has **13** candidate references (**5 direct**, **8 possible-role/variant**, **0 no verified equivalent**) and **2** requirement-gap records. Legacy views have **14** references, with SPEC-077, SPEC-149 and SPEC-150 each once. Exact catalogue item IDs remain blank; crosswalk status remains `PENDING_ITEM_LEVEL_JOIN`.
- Stockroom metadata: **515** unique inventory/reagent records, **1,300** task-reference occurrences, **293** unique linked IDs, **0** dangling references. Current unlinked inventory: **40** rows (Physics 10 / Chemistry 8 / Biology 22); 35 are still without a candidate relationship in the reviewed scope. Removing SPEC-150 from those unlinked rows reflects a candidate relationship only, not physical school stock.
- Source recovery: recursive Library review surfaced 11 PDFs. `MSCL_copy.pdf` is Chemistry, two numbered PDFs are RBSE Hindi syllabi, and remaining opaque PDFs were not all content-authenticated. No full Biology SSBK specification bytes, new exact byte count, page count, ETag or SHA-256 were recovered.

### Verified workflows
- **Exact current code/data head 5aa0803ed5f31233db544a1946c1197210d7c6dd:** source-data integrity run [#51927606679](https://github.com/snchat78-svg/LabVerse/actions/runs/51927606679) — **SUCCESS, 147 steps, zero failed steps**. It includes source-recovery validator and 18 focused tests, stockroom metadata coverage, unlinked reconciliation, SPEC-147/148 validators+tests, SPEC-149 validator+test, SPEC-150 root-apex validator+test, and final reagent-reference task-evidence audit.
- React app checks [#51927082314](https://github.com/snchat78-svg/LabVerse/actions/runs/51927082314) — **SUCCESS, 32 steps** on 5641986. App code/inventory JSON was not changed after that run; later commits changed audit validators/docs only. Checks included typecheck, production build/budget, offline manifest/app shell, mobile cold start/offline resume, catalogue interactions, React Profiler diagnostics, service-worker recovery, browser smoke, static-dashboard/React parity and stockroom coverage.
- PWA/deploy run [#51927603677](https://github.com/snchat78-svg/LabVerse/actions/runs/51927603677) — **SUCCESS, 18 steps** on 215c6dc. It checked English manifest, offline learner workflows, `/dashboard/`, built/uploaded the PWA and deployed to GitHub Pages. The subsequent 5aa0803 commit changes validator regex only; no app bundle/data behavior changed after this deployment.
- The report guard fixes are limited to accepting the source's explicit SP-05/SP-07 task labels and consistent whitespace punctuation; they do not alter candidate mapping or science conclusions.

### Open source / approval gates
- Uploaded item detail page **172** remains `NOT_VISUALLY_CHECKED_THIS_PASS`; stain, material, visible tissue, dimensions and exact specimen identity are not established.
- Full registered Biology kit source bytes and official byte identity remain unavailable; historical upload fingerprints remain distinct and unchanged.
- Physical school stock, procurement, handling permission, Biology subject-expert review, lab-safety review and NCERT reuse rights remain unverified/pending.
- No exact RBSE catalogue join, operational practical link, 3D model, simulator, microscope interaction, scientific result or Phase 2 method approval is claimed.

### Exact next work
Continue Phase 4.1 queue order **126** — `NCERT-BIO-WM-SPEC-151`, “Permanent Slide - T.S. of Bougainvillea showing Xylem and Phloem” (printed p.168; indexed detail PDF p.173). Audit that item's own index/detail/source evidence independently; preserve exact IDs and possible-vs-exact match boundaries. Do not infer it from SPEC-150.

**Phase state:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---

## 2026-12-26 — Queue 125 SPEC-150 audit committed; exact-head verification continues

**Current main at note preparation:** 017cb4467c82c650305cb8249e2e1b18d98e6b35.  
**Queue 125 implementation:** [b52e4ac](https://github.com/snchat78-svg/LabVerse/commit/b52e4ac40401b9a88fbcf05f4f3e85d592068778) — 35 tracked files. Follow-up commits: [d285ec4](https://github.com/snchat78-svg/LabVerse/commit/d285ec43036f1513c76cefb4a2101f4b3186ea02), [0d4a66d](https://github.com/snchat78-svg/LabVerse/commit/0d4a66dbe7af52a96e908a34e86decf292dfafa1), [2d2902c](https://github.com/snchat78-svg/LabVerse/commit/2d2902c34c38a6af152c4a2f52991ba858760043), [b26ec06](https://github.com/snchat78-svg/LabVerse/commit/b26ec06b275d774c788725ea366651939a005060), [017cb44](https://github.com/snchat78-svg/LabVerse/commit/017cb4467c82c650305cb8249e2e1b18d98e6b35).

### Completed
- Audited queue 125 / NCERT-BIO-WM-SPEC-150, “Permanent Slide - V.S. of Root Apex of a Dicot” (printed p.167; indexed detail p.172; index p.4).
- Added exactly one POSSIBLE_ROLE_OR_VARIANT candidate for a possible meristematic-tissue microscopy subcomponent of RBSE-XI-BIO-SP-04. RBSE SP-04 does not explicitly name root apex/meristem. Official NCERT Biology Class XI Laboratory Manual Exercise 4 is only a role comparator: Section A lists root-apex V.S.; Section B directs meristem observation. It does not prove the uploaded item is the exact NCERT specimen or an exact RBSE match.
- Explicitly excluded SP-05 onion-root-tip/grasshopper mitosis evidence and SP-07 apical-bud-removal experimental setup.
- Updated candidate adjudication, task crosswalk/gap register, dashboard source references, both XI traceability mirrors, six-pack legacy view, stockroom audit, metadata coverage, unlinked reconciliations, source-recovery recheck, dependent validators/tests and CI workflow.
- SP-04 canonical reference count 13 = 5 direct, 8 possible-role/variant, 0 no-verified-equivalent, plus 2 requirement-gap rows. Legacy views retain 14 references including SPEC-077, SPEC-149 and SPEC-150 once each. Canonical crosswalk exact item IDs remain blank and PENDING_ITEM_LEVEL_JOIN.
- Stockroom snapshot: 515 unique inventory/reagent records; 1,300 task-reference occurrences; 293 unique linked IDs; 0 dangling references. Inventory without task links: 40 rows (Physics 10 / Chemistry 8 / Biology 22); 35 remain without a candidate reference in reviewed scope. Removing SPEC-150 from unlinked lists reflects a candidate reference only, not school physical stock.
- Library source recheck: 11 PDFs listed. MSCL_copy.pdf is Chemistry, 11_2027_copy.pdf and 12_2027_copy.pdf are RBSE Hindi syllabi. Remaining opaque PDFs were not all authenticated. Full Biology SSBK specification bytes, exact size/page count/ETag/new SHA remain unavailable.

### Verification and current blocker
- Exact-head source-data run [#51926661216](https://github.com/snchat78-svg/LabVerse/actions/runs/51926661216), on 017cb44, completed with 141 successful steps and failed at the SPEC-149 follow-up validator because that prior report still said canonical count 12 / possible count 7 / next queue 125. Nerium validator/test and Lotus validator/test passed; SPEC-150 validator/test were skipped after the SPEC-149 failure.
- The SPEC-149 report is now being synchronized to actual current state: canonical count 13, possible-role count 8, legacy count 14, next Queue126 / SPEC-151. Its validator already expects Queue126 and its own test preserves the role-only boundary.
- Earlier exact runs: #51926384492 b26 failed at Nerium old counts (then fixed in 017cb); #51926276006 2d290 failed at Toothpicks expected legacy list (fixed in b26); #51926099745 0d4a66 failed at stale Biology unlinked count 23 (fixed in 2d290); earlier source-recovery wording failures were fixed in d285ec4/0d4a66d.
- PWA deployment [#51926320479](https://github.com/snchat78-svg/LabVerse/actions/runs/51926320479) succeeded on 2d290. Dashboard checks and Chromium smoke succeeded on b52e4ac. These predate latest commits and are not exact-head acceptance. React app checks on b52e4ac were pending at last confirmed read.
- No claim that SPEC-150-specific CI has passed yet. Require a fully successful source-data run matching the latest main SHA.

### Gates still open
- Uploaded detail page 172 is not visually inspected. Material, stain, dimensions, visible tissue, exact specimen and full-source-byte identity remain unverified.
- Physical school stock, procurement, safe handling permission, Biology expert review and lab-safety approval remain unverified; NCERT content reuse rights remain pending.
- No exact item join, operational experiment link, 3D asset, simulator, microscope interaction, scientific result or Phase 2 method approval was created.

### Exact next actions
1. Complete source-data workflow after SPEC-149 report synchronization; inspect any new failure at its exact step/log and fix only the reproduced stale guard.
2. Require SPEC-150 validator and focused test to pass on the same exact main head.
3. Then continue Phase 4.1 queue order 126 — NCERT-BIO-WM-SPEC-151, “Permanent Slide - T.S. of Bougainvillea showing Xylem and Phloem” (printed p.168; detail PDF p.173). Audit its own source evidence independently.

**Phase state:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---

## 2026-12-25 — SPEC-149 validator assertions corrected; current-main data checks pass in-memory; exact-head Actions pending

**Validator implementation HEAD verified:** `e5fe8c00dc6a7a01d33eee617c1f25ffec25525a`.

### Phase 4.1 — Queue 124 / SPEC-149 verification recovery

- Investigated source-data Actions run [#51752233474](https://github.com/snchat78-svg/LabVerse/actions/runs/51752233474) on `f91dd58`. The preceding Physics/Chemistry/Biology candidate, crosswalk, stockroom and unlinked-inventory checks passed; the SPEC-149 validator failed before the focused test and final reagent-reference audit.
- Found two report-only assertion mismatches: the report phrases the NCERT comparator as `Exercise 4, independently lists ... (Section A)`, and formats the next queue number as `**125**`. The validator had assumed `Exercise 4, Section A` and plain `125`. No source evidence, candidate relationship, count, inventory or app data was changed to address these wording mismatches.
- Corrected both checks in `scripts/validate-phase4-1-biology-shoot-apex-followup.mjs`. Final regex escaping was corrected in commit `e5fe8c00dc6a7a01d33eee617c1f25ffec25525a`; earlier intermediate fixes were `504558d` and `8e9729a`.
- Re-read the current-main validator inputs directly from GitHub and reproduced its data/report/workflow assertions in memory. Verified: unique queue/index/catalogue/decision records; queue 124 and index row 149; printed page 166 / detail page 171 / index page 4; detail page remains uninspected; SP-04 canonical count 12; 5 direct / 7 possible-role / 0 verified-equivalent / 2 requirement gaps; SPEC-149 appears once in canonical, crosswalk and gap lists; each of the three legacy lists has 13 entries and preserves SPEC-077 plus SPEC-149 once; register operational join remains pending; stockroom row remains candidate-only with no asset/action readiness or physical-stock claim; and the report retains SP-05/SP-07 exclusions and queue-125 handoff. The corrected report regexes also pass a local Node assertion (2/2).
- **Verification boundary:** the full repository Node validator and `node --test` focused test have not been executed in the GitHub runner against `e5fe8c0`. A local clone was unavailable, and no exact-head Actions run is currently visible for the API-authored commits. The previous failed run is for `f91dd58`, not the corrected code. Do not call queue 124 CI-green or advance the queue yet.
- Existing app checks are still green on unchanged app code: [#51752233322](https://github.com/snchat78-svg/LabVerse/actions/runs/51752233322) passed on `f91dd58`; PWA deployment [#51754501681](https://github.com/snchat78-svg/LabVerse/actions/runs/51754501681) succeeded on that same app code. The SPEC-149 changes are validator/docs only; no fresh app deployment is claimed.

### Exact next work — do not skip the gate

1. Obtain an exact-head `LabVerse scientific source-data integrity` run for the current `main` HEAD (validator code `e5fe8c0`). Require the SPEC-149 validator, focused test and final reagent-reference audit to pass. If an API-authored commit did not trigger the workflow, dispatch it from GitHub Actions or make a normal authenticated push that matches the existing `main` path filter.
2. Only after queue 124 is exact-head green, start Phase 4.1 queue order **125** — `NCERT-BIO-WM-SPEC-150`, Permanent Slide - V.S. of Root Apex of a Dicot. Inspect its own uploaded index/detail evidence and independent comparator; do not infer its contents from SPEC-149.
3. Keep detail-page identity, exact item/source identity, physical stock, rights, Biology subject-expert review and lab-safety gates open until independently evidenced.

**Phase states unchanged:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---

## 2026-12-25 — Queue 124 source evidence committed; dependent validators aligned; SPEC-149 assertion fix pending exact-head CI

**Current main:** `d81be7a5214f13aac7ae2fe71688c6a5d6d6ceb9`.

### Phase 4.1 — Queue 124 / SPEC-149

- Added `NCERT-BIO-WM-SPEC-149` once as a `POSSIBLE_ROLE_OR_VARIANT` for meristematic-tissue microscopy only under RBSE-XI-BIO-SP-04. The NCERT Biology Class XI Laboratory Manual, Exercise 4, lists permanent V.S. shoot-apex/root-apex slides and uses them for meristem observation.
- RBSE SP-04 does not name meristem/shoot apex. SPEC-149 is explicitly excluded from SP-05 (onion-root-tip/grasshopper mitosis slides) and SP-07 (apical-bud-removal setup); it is not an exact catalogue item match.
- User-uploaded index row 149: printed p.166, indexed detail PDF p.171, index p.4. Index label/page is visually confirmed, but detail page 171 remains `NOT_VISUALLY_CHECKED_THIS_PASS`; dicot identity, slide content/stain, material/dimensions, official source bytes and physical stock remain unverified.
- Canonical SP-04 candidate count is 12: direct 5 / possible role or variant 7 / no-match 0 / requirement gaps 2. The legacy XI and six-pack lists each retain 13 IDs, preserving SPEC-077 once and appending SPEC-149 once after it. The canonical dashboard does not adopt SPEC-077.
- Current unlinked inventory is 41 items: Physics 10, Chemistry 8, Biology 23; 36 records remain without a candidate relationship in the reviewed scope. SPEC-149 was removed from both stale unlinked ledgers after it received its candidate-only SP-04 association.

### Cross-view validator and CI corrections

- Updated aggregate crosswalk (398 refs), spotting candidate summary (101 adjudication rows / 84 candidate rows / 72 unique item IDs), and stockroom metadata coverage (1,299 refs / 292 linked IDs / no dangling refs).
- Updated both unlinked reconciliation ledgers and validators to 41 current rows / 36 unresolved; SPEC-149 is no longer incorrectly listed as unlinked.
- Updated the Toothpicks legacy-order validator so SPEC-077 remains once and SPEC-149 follows once in the legacy XI traceability/six-pack views.
- Updated SPEC-147 Nerium and SPEC-148 Lotus dependent validators/tests to SP-04 canonical count 12, role-variant count 7, legacy count 13, and one SPEC-149 occurrence; their historic item-level audit counts/ledger timestamps are preserved.
- Updated SPEC-126/127 muscle/blood visual-card validator/test to the 12-ID canonical list and 13-ID legacy traceability list; the visual aids remain not-promoted and are not equated to tissue slides or a blood-smear method.
- React app and PWA acceptance remain green: React checks [#51750900817](https://github.com/snchat78-svg/LabVerse/actions/runs/51750900817) succeeded. PWA deployment [#51751476924](https://github.com/snchat78-svg/LabVerse/actions/runs/51751476924) succeeded with all 18 steps on `240ecdbe`; it verifies the current app build/bundle/PWA, while subsequent source-validator/docs changes do not alter app code. Published URL: https://snchat78-svg.github.io/LabVerse/
- Source-data CI [#51751800027](https://github.com/snchat78-svg/LabVerse/actions/runs/51751800027) on `d626b439` passed the crosswalk, candidate counts, stockroom/unlinked reconciliations, Toothpicks, muscle/blood visual cards, Nerium and Lotus checks, then failed at the SPEC-149 validator on a wording assertion: the decision note says “not mapped to SP-05 (…) or SP-07 (…)”, while the test looked for a separate “not mapped to SP-07” phrase. This was not a data mismatch. The validator now checks the combined, exact scope wording in commit `d81be7a`.
- A new exact-head source run on `d81be7a` is not yet visible; the workflow file receives a comment-only audit clarification in this checkpoint so the source-data CI trigger rechecks the fixed validator and its focused test. Do not claim SPEC-149 validation complete until that run passes.

### Exact next work

1. Verify the newest source-data CI run on current main through the SPEC-149 validator, SPEC-149 focused test and final reagent-reference audit.
2. Keep detail-page, exact item/source identity, physical stock, rights, Biology expert and lab-safety gates open.
3. Only after queue 124 is exact-head green, continue Phase 4.1 queue order **125** — `NCERT-BIO-WM-SPEC-150`, Permanent Slide - V.S. of Root Apex of a Dicot.

**Phase states unchanged:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---

## 2026-12-25 — SPEC-149 current unlinked ledgers reconciled; PWA deploy verified

**Current main:** `e137462350cf50174e9e6b3e64abae612ca21426`.

### Additional Phase 4.1 reconciliation

- SPEC-149 has a candidate-only SP-04 reference, so it no longer belongs in either current “unlinked inventory” reconciliation. Removed its stale row from:
  - `data/catalogues/unlinked_inventory_reconciliation_2026_12_08.csv`
  - `data/catalogues/stockroom_unlinked_item_reconciliation_2026_12_08.csv`
- Updated both deterministic validators to expect **41** current unlinked inventory rows, not 42; the 36 records without a task candidate in the reviewed scope remain unlinked. Live per-subject unlinked totals are Physics 10, Chemistry 8, Biology 23. The 2026-12-08 documents preserve the original 46-item baseline and now add this current snapshot.
- SPEC-149 is no longer counted as unlinked, but remains a possible role/format candidate only. It is not exact-match or physical-stock evidence.

### Deployment and CI evidence

- GitHub Pages deployment [#51750551662](https://github.com/snchat78-svg/LabVerse/actions/runs/51750551662) completed **SUCCESS** on commit `66ffa50c4f1eb6570238354728092e4508895bbe` with every deployment step passed: typecheck, generated subject data, production PWA build, unchanged bundle budget, Chromium/offline acceptance, static dashboard preservation and Pages deployment.
- Dashboard checks [#51750270400](https://github.com/snchat78-svg/LabVerse/actions/runs/51750270400) completed **SUCCESS** on the same `66ffa50` commit.
- React app checks [#51749795490](https://github.com/snchat78-svg/LabVerse/actions/runs/51749795490) completed **SUCCESS** on `207204d`; separate deployment verification above confirms the production PWA built/deployed from `66ffa50`.
- Source-data run [#51750270333](https://github.com/snchat78-svg/LabVerse/actions/runs/51750270333) passed the Biology candidate adjudication (84 relationships / 72 unique IDs) and stockroom metadata audit (1,299 task references / 292 linked IDs / zero dangling references), then exposed the stale 42-row unlinked reconciliation expectation. Both unlinked ledgers and validators were corrected in `e137462`.
- Latest exact-head source-data run [#51750794924](https://github.com/snchat78-svg/LabVerse/actions/runs/51750794924) is **QUEUED** on `e137462` at this checkpoint. The source reconciliation validators still need their exact-head pass before this unit is closed.
- Latest deployment remains the verified PWA on `66ffa50`; no later PWA deployment is claimed for `e137462` (changes there are reconciliation/docs/validator changes only).

### Exact next work

1. Verify run #51750794924 passes both current 41-row unlinked reconciliation validators and the new SPEC-149 validator/test.
2. Confirm latest dashboard checks for `e137462`; do not advance the queue while exact-head source validation is failing or pending.
3. Once queue 124 is exact-head green, continue Phase 4.1 queue order **125** — `NCERT-BIO-WM-SPEC-150`, Permanent Slide - V.S. of Root Apex of a Dicot.

**Phase states unchanged:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---

## 2026-12-25 — Queue 124 audit committed; dependent validation totals reconciled; final CI pending

**Current main at this checkpoint:** `66ffa50c4f1eb6570238354728092e4508895bbe`.

### Verified implementation and data changes

- Queue 124 `NCERT-BIO-WM-SPEC-149` is present once as a possible meristematic-tissue microscopy role/format candidate under `RBSE-XI-BIO-SP-04`; it is not an exact slide or task match.
- The official NCERT Biology Class XI Laboratory Manual, Exercise 4, lists V.S. shoot/root apex slides and identifies them for meristem observation. RBSE SP-04 does not expressly name meristem; SPEC-149 is **not** a SP-05 onion-root-tip/grasshopper mitosis slide and is **not** the SP-07 apical-bud-removal setup.
- Index row 149 (printed p.166; detail PDF p.171; index p.4) is visually confirmed for label/page. The individual page 171 remains `NOT_VISUALLY_CHECKED_THIS_PASS`. Uploaded dicot identity, slide contents/stain, material/dimensions, official-byte provenance, physical stock, expert, safety and rights are unverified.
- Canonical SP-04 candidate count: 12; decision totals: direct 5 / possible role or variant 7 / no-match 0 / requirement gaps 2. The older XI traceability lists retain SPEC-077 as a separate comparator and now include SPEC-149 once (13 legacy references). Candidate is not promoted.
- Updated the crosswalk aggregate validator from 397 to 398 total task-specific references; updated SP-04 aggregate decision validator (100 to 101 decision rows, 83 to 84 candidates, 71 to 72 unique item IDs, 26 to 27 possible-role decisions); and synchronized the stockroom coverage validator and generated CSV row for SPEC-149's single SP-04 link. The stockroom schedule remains candidate-only and does not prove school stock/procurement.
- App bundle-budget logic now treats task-calculator and analysis/Observation Notebook workspaces as separate routes, while retaining the 120 KiB threshold.

### CI results and remaining pending checks

- Dashboard checks [#51749795470](https://github.com/snchat78-svg/LabVerse/actions/runs/51749795470): **SUCCESS** on app/data commit `207204d`.
- Dashboard browser smoke [#51749795486](https://github.com/snchat78-svg/LabVerse/actions/runs/51749795486): **SUCCESS** on `207204d`.
- React app checks [#51749795490](https://github.com/snchat78-svg/LabVerse/actions/runs/51749795490): still **IN PROGRESS** on `207204d` at the browser smoke step when recorded. TypeScript, generated subject data, research/report tests, expected-range checks, production build, corrected bundle-budget check, offline shell, Pages contract, synthetic mobile checks and service-worker lifecycle step had passed; no React step failure was recorded at the last check.
- Source-data run [#51749853414](https://github.com/snchat78-svg/LabVerse/actions/runs/51749853414) first failed because the workflow YAML paths were placed outside `on.push.paths`; corrected in commit `e284bb1`.
- Source-data run [#51750032135](https://github.com/snchat78-svg/LabVerse/actions/runs/51750032135) then passed the practical-register crosswalk at the updated 398 reference count but used an older commit whose spotting summary still expected 100 rows. The downstream validators and stockroom coverage totals were synchronized in `66ffa50`.
- Latest source-data run [#51750270333](https://github.com/snchat78-svg/LabVerse/actions/runs/51750270333) and dashboard check [#51750270400](https://github.com/snchat78-svg/LabVerse/actions/runs/51750270400), both on this main HEAD, were **QUEUED** at the last check. Do not claim latest-head validation or deployment yet.
- Deployment is conditional on successful React app checks. The last known deployment on the predecessor checkpoint was skipped; no new deployment is claimed.

### Exact next work

1. Verify source-data run #51750270333 through the SPEC-149 validator/test and the stockroom coverage checks; fix only an actually reproduced failure.
2. Verify dashboard check #51750270400 and finish React run #51749795490; confirm the resulting deployment before describing the PWA as updated.
3. After queue 124's exact-head checks pass, continue Phase 4.1 queue order **125** — `NCERT-BIO-WM-SPEC-150`, Permanent Slide - V.S. of Root Apex of a Dicot. Inspect its own uploaded index/detail evidence and independent comparator before making any candidate decision.

**Phase states unchanged:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---

## 2026-12-25 — Queue 124 SPEC-149 candidate audit and app bundle-path CI correction

**Reviewed main HEAD:** `fdded17755cf1564fc1e06550628b096075a8428`.

### Phase 4.1 — Biology queue 124 / SPEC-149

- Added `NCERT-BIO-WM-SPEC-149`, Permanent Slide - V.S. of Shoot Apex of a Dicot, once as a `POSSIBLE_ROLE_OR_VARIANT` candidate for RBSE Class XI Biology SP-04 meristematic-tissue microscopy only.
- Official NCERT Laboratory Manual: Biology Class XI, Exercise 4 lists V.S. shoot/root apex slides and uses them for meristem observation: https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/biology/kelm304.pdf
- RBSE SP-04 does not explicitly name meristem/shoot apex. Do not map this slide to SP-05 onion-root-tip/grasshopper mitosis or SP-07 apical-bud-removal setup.
- Uploaded index row 149: printed p.166, detail PDF p.171, index p.4. Index label is visually confirmed, but individual detail page 171 remains `NOT_VISUALLY_CHECKED_THIS_PASS`; exact dicot identity, slide contents/stain, official-byte identity and physical stock remain unverified.
- Canonical SP-04 candidate count is now 12; possible-role/variant count 7, direct-label count 5, no-match count 0 and requirement-gap count 2. Existing SPEC-077 remains separate and preserved in legacy lists; SPEC-149 occurs once in every updated source view.
- Candidate-only stockroom metadata is associated with SP-04; no physical stock, procurement, method/action contract, 3D asset or simulation result was created.
- Report: `docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_SHOOT_APEX_2026_12_25.md`; validator/test: `scripts/validate-phase4-1-biology-shoot-apex-followup.mjs` and `scripts/tests/phase4-1-biology-shoot-apex-followup.test.mjs`.

### Phase 3 — React app bundle budget

- Exact React app CI run [#51739959087](https://github.com/snchat78-svg/LabVerse/actions/runs/51739959087) failed only at the bundle-path aggregate by 5 gzip bytes (122,885 vs 122,880). TypeScript, generated subject-data checks, source-backed expected-range audits and production build passed.
- The test incorrectly added the task-scoped calculator chunk and the analysis-only Observation Notebook chunk as if they load on the same route. App code renders the notebook only inside the separate Scientific Analysis workspace.
- Corrected the budget script to check the one-subject/one-task route and the one-subject/analysis-notebook route separately. The 120 KiB ceiling was not raised. Exact-head React CI must still pass before this is treated as verified.
- The scientific source-data workflow on reviewed HEAD passed: [run #51739959123](https://github.com/snchat78-svg/LabVerse/actions/runs/51739959123). The deployment workflow was skipped after the React checks failed; do not describe the latest HEAD as redeployed.

### Exact next work

1. Run and inspect exact-head CI for SPEC-149 source validator/test and React app bundle path; fix only reproduced failures.
2. Continue Phase 4.1 queue order **125**, `NCERT-BIO-WM-SPEC-150`, Permanent Slide - V.S. of Root Apex of a Dicot; inspect its own evidence before adjudication.
3. Keep the individual detail-page, official-byte, physical-stock, Biology expert, safety and rights gates open until evidence is actually available.

Phase states remain: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---

## 2026-12-25 — Offline Research Studio report export CI passed; latest Biology source CI queued

**Implementation head reviewed before this checkpoint update:** `9cecc487b1ef672175ddc7c1834f13cfd6e1232e`.

### Newly verified Phase 3 completion

- React app run [#51715429161](https://github.com/snchat78-svg/LabVerse/actions/runs/51715429161) **SUCCESS**, 32/32 steps, on app/test SHA `f9a292e5cb617e0f854a1bfda7f985c58a9e86f3`.
- The browser smoke explicitly switches network offline *before* first-click loading of the lazy report generator, downloads `labverse-research-analysis-report-YYYY-MM-DD.md`, restores network, reopens/reads the downloaded file, and checks raw observations, outlier status, exploratory-fit label and provenance/safety boundaries.
- This new offline report-export check passed alongside TypeScript, production build, the existing 8 KiB lazy-chunk budget, five report unit tests, offline app shell/manifest, Pages contract, synthetic mobile cold-start/resume, service-worker update/precache recovery, static dashboard parity and complete stockroom coverage.
- Earlier React implementation run [#51713639651](https://github.com/snchat78-svg/LabVerse/actions/runs/51713639651) also passed 32/32 on SHA `484ba73a5a6d5c3959c874f631e8f3645ddfa3a1`; dashboard run [#51713591003](https://github.com/snchat78-svg/LabVerse/actions/runs/51713591003) passed.
- The offline download behavior is now tested; this is not a claim that Android device acceptance has been completed.

### Biology source-data CI — test corrections and current run

- SPEC-141 focused test was corrected after the exact logs exposed two test-only mismatches: an assertion used a different sentence subject than the evidence report, and raw CSV assertions failed to account for every field being quoted. The test now matches the documented phrase and the quoted pair `"FALSE","FALSE"`. The last correction is commit `9cecc487b1ef672175ddc7c1834f13cfd6e1232e`.
- Earlier source run [#51715647622](https://github.com/snchat78-svg/LabVerse/actions/runs/51715647622) failed on the earlier SHA `52f284c...` at the unquoted CSV test assertion. It is superseded by the current corrected source run [#51716004345](https://github.com/snchat78-svg/LabVerse/actions/runs/51716004345), which is **QUEUED** on SHA `9cecc487...`; no current exact-head SPEC-141/142 source-data pass is claimed yet.
- SPEC-141's deterministic validator itself passed in the prior run; the focused test is the remaining gate before SPEC-142 steps execute.
- SPEC-141 (queue 116) and SPEC-142 (queue 117) remain candidate-only and not promoted; both individual uploaded detail pages remain uninspected and uploaded-byte hashes do not authenticate original NCERT files. SPEC-141's prior Class XII SP-Z02 candidate association is pre-existing and preserved; SPEC-142's existing SP-02 reference remains exactly once. No physical stock, procurement, method, expert, safety or rights approval is inferred.

### Deployment state

- PWA deployment [#51714613942](https://github.com/snchat78-svg/LabVerse/actions/runs/51714613942) succeeded in 18/18 steps on build SHA `dd64ade139d457f55985d36f0a7965d0843402a2`; the workflow emitted [https://snchat78-svg.github.io/LabVerse/](https://snchat78-svg.github.io/LabVerse/). This deployment includes the current app feature code; subsequent changes are test/docs/checkpoint-only.
- A newer deploy run [#51715863135](https://github.com/snchat78-svg/LabVerse/actions/runs/51715863135) on `52f284c...` was queued at last check. Do not describe the newest checkpoint commit as a newly deployed release until a matching deployment succeeds.

### Exact next work

1. Check source-data run #51716004345 (and any newer run from this documentation commit); verify SPEC-141 focused test, then SPEC-142 validator and focused test, in sequence. Fix only failures present in the current exact SHA.
2. Continue Phase 4.1 queue order **118**, `NCERT-BIO-WM-SPEC-143`, only after SPEC-142 source validation passes. It is a W.M. Spirogyra permanent-slide candidate already in SP-02 references; preserve the one existing candidate/runtime entry and do not append duplicates. Its queue index says printed page 160, indexed detail page 165, index p.4; its item-specific page is not inspected.
3. Confirm latest-source redeployment if the deployment workflow for the latest code/test checkpoint runs. Existing successful published URL is above.
4. Phase 1.1 BN-01 remains blocked on registered original Biology-with-microscope catalogue bytes; do not substitute `MSCL_copy.pdf` or retry the unchanged refused route.

Phase state remains: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---

## 2026-12-25 — Research Studio offline export test and Biology test corrections; latest CI pending

**Implementation head reviewed before this checkpoint update:** `52f284c1a5125fb2ab4994032193e92c073d08c9`.

### Phase 3 — Research Studio export

- The learner-facing Markdown report export is implemented and its earlier app CI passed on implementation SHA `484ba73a5a6d5c3959c874f631e8f3645ddfa3a1` (run [#51713639651](https://github.com/snchat78-svg/LabVerse/actions/runs/51713639651), 32/32 steps). It includes raw X–Y observations, definitions/units, data-quality flags, duplicate/outlier review, exploratory linear fit/residuals, declared instrument precision/provenance, repeatability and explicit limits.
- The browser smoke was strengthened to turn network offline before the first report-download click, then reopen/read the downloaded Markdown file after restoring connectivity. This specifically tests that the report's lazy-loaded generator chunk is available to an installed/offline PWA; the earlier successful browser smoke only tested online download.
- The offline-download test is in `app/tests/smoke.mjs`. Latest related React run [#51715429161](https://github.com/snchat78-svg/LabVerse/actions/runs/51715429161) is **IN PROGRESS** on SHA `f9a292e5cb617e0f854a1bfda7f985c58a9e86f3`; at last check it had passed offline app shell, Pages contract and mobile cold-start/offline-resume checks, with browser smoke still pending. Do not claim the new offline-report test has passed until this run completes or a newer run validates it.
- Earlier React app check [#51713639651](https://github.com/snchat78-svg/LabVerse/actions/runs/51713639651) is **SUCCESS** (32/32) on the implementation SHA noted above. Dashboard run [#51713591003](https://github.com/snchat78-svg/LabVerse/actions/runs/51713591003) is **SUCCESS**.

### Phase 4.1 — Biology SPEC-141 / SPEC-142 validation

- SPEC-141 test corrections now align the focused test with the exact report language and the official RBSE syllabus wording. The current test file was corrected in commit `52f284c1a5125fb2ab4994032193e92c073d08c9`; prior failures on runs #51714264957, #51714986168 and #51715184011 were all on earlier SHAs and should not be treated as the current test result.
- Latest source-data run [#51715647622](https://github.com/snchat78-svg/LabVerse/actions/runs/51715647622) is **QUEUED** on the corrected SHA `52f284c1a5125fb2ab4994032193e92c073d08c9`. When last checked, the run had not started; SPEC-141/142 tests are not yet CI-verified. The SPEC-141 validator did pass in the earlier run before its focused test assertion failed.
- SPEC-142 continues as the queue-117 existing-candidate audit: do not add a duplicate ID or promote. Its NCERT Category (F)/Exercise 2 and RBSE 2025–2026 spotting evidence support only the existing task-scope candidate association; its individual uploaded detail page is still `NOT_VISUALLY_CHECKED_THIS_PASS`.
- SPEC-141 and SPEC-142 both remain `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED` / `NOT_PROMOTED`. The Class XII SP-Z02 SPEC-141 association is pre-existing. Uploaded SHA fingerprints do not authenticate original NCERT bytes. Physical inventory, procurement, method, rights, expert and biosafety approvals remain open.

### PWA deployment

- A complete 18-step deploy succeeded in run [#51714613942](https://github.com/snchat78-svg/LabVerse/actions/runs/51714613942) on build SHA `dd64ade139d457f55985d36f0a7965d0843402a2`. It passed build, generated-data checks, bundle budget, Chromium acceptance, manifest/offline learner workflow, static dashboard route and GitHub Pages deploy. The published site URL emitted by the run is [https://snchat78-svg.github.io/LabVerse/](https://snchat78-svg.github.io/LabVerse/).
- Latest-source redeploy [#51715647077](https://github.com/snchat78-svg/LabVerse/actions/runs/51715647077) is **QUEUED** on `52f284c...`. It is not yet a deployment of the latest tests/docs commit.

### Exact next work

1. Check source-data run #51715647622 (and newer run created by this documentation checkpoint, if any). Confirm SPEC-141 focused test and SPEC-142 validator plus focused tests complete; inspect logs and fix only failures reproduced on the exact SHA.
2. Check React run #51715429161 for the new offline report-download smoke; also check the newer run triggered by this checkpoint if present. If offline lazy import fails, correct precache/lazy-chunk behavior without weakening the chunk budget.
3. Verify latest-source deploy run #51715647077 or its newer counterpart, then re-check GitHub Pages URL. The dd64ade deployment is verified, but the latest code/test checkpoint is not yet redeployed.
4. Only after SPEC-142 source validator/tests pass, continue Phase 4.1 queue order **118**, `NCERT-BIO-WM-SPEC-143` — W.M. Spirogyra permanent slide. It is already referenced in RBSE SP-02 candidate/runtime lists; preserve that one existing reference, do not append a duplicate. Its queue row shows printed page 160 / indexed detail PDF page 165 / index page 4; individual item page remains uninspected.
5. Phase 1.1 BN-01 remains blocked on the registered original Biology-with-microscope catalogue bytes. Do not substitute `MSCL_copy.pdf` or retry the unchanged refused route.

Phase status remains: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---

## 2026-12-25 — React app CI verified; Biology source-data re-run queued after SPEC-141 test fix

**Implementation head reviewed before this checkpoint update:** `dd64ade139d457f55985d36f0a7965d0843402a2`.

### Verified Phase 3 work

- Research Studio now has **Download analysis report (.md)**. It exports every entered X–Y observation (including incomplete rows), variable definitions/units, duplicate and IQR outlier flags, exploratory linear-fit/residuals where permitted, declared instrument precision/provenance, repeat-reading and expected-range reviews, and explicit limits on causation, validation, source authentication and safety.
- Five focused Node tests and a browser download smoke test are included. The report builder and fit view are lazy-loaded separately; the established 8 KiB per-chunk Research Studio bundle limit was retained.
- React checks [run #51713639651](https://github.com/snchat78-svg/LabVerse/actions/runs/51713639651) **SUCCESS**, 32/32 steps, on app implementation SHA `484ba73a5a6d5c3959c874f631e8f3645ddfa3a1`. This includes TypeScript, production build, bundle budget, report tests, offline app-shell/manifest, Pages contract, synthetic mobile cold-start/resume and interaction checks, React Profiler diagnostic, service-worker update/precache recovery, browser download smoke, dashboard parity and complete item-level stockroom coverage. This is automated CI, not physical Android acceptance.
- Dashboard checks [run #51713591003](https://github.com/snchat78-svg/LabVerse/actions/runs/51713591003) **SUCCESS** on `bddb045891ae884ae5969801104b07aa59471925`.

### Phase 4.1 — candidate audit checkpoint

- SPEC-141 W.M. Spirillum (queue 116) and SPEC-142 W.M. Oscillatoria (queue 117) each have dedicated candidate-only evidence report/ledger/validator/tests. Both source-item detail pages remain `NOT_VISUALLY_CHECKED_THIS_PASS`; the historic uploaded PDF SHA identifies the uploaded variant only and does not authenticate original NCERT bytes.
- SPEC-141 evidence compares NCERT Category (F)/Exercise 2 with the official RBSE Class XI 2025–2026 spotting list, which names bacteria generically, not Spirillum specifically. Its pre-existing Class XII Zoology `SP-Z02` candidate/runtime/stockroom association was discovered and preserved; it is not an expert-verified exact slide match.
- SPEC-142 evidence compares NCERT Category (F)/Exercise 2 and the official RBSE 2025–2026 spotting list, both of which name Oscillatoria. SPEC-142 already existed in the SP-02 candidate trace arrays, canonical 16-item candidate crosswalk, runtime `sourceItemIds` and stockroom record. It was not appended again. SPEC-104 Visual Card - Algae remains a different modality.
- Both remain `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED` / `NOT_PROMOTED`. No physical stock, procurement, method, rights, safety or expert approval is inferred; no simulator/3D item/slide photo/scientific result was created.
- The previous source-data runs exposed a malformed SPEC-141 test assertion (regex delimiter missing). It was corrected in `dd64ade139d457f55985d36f0a7965d0843402a2`. The new source-data run [#51714264957](https://github.com/snchat78-svg/LabVerse/actions/runs/51714264957) is **QUEUED** on that corrected SHA; do not call SPEC-141/142 source-data CI verified until it passes. Earlier failure [#51713900720](https://github.com/snchat78-svg/LabVerse/actions/runs/51713900720) was on the pre-fix `ffc4523...` SHA and must not be presented as the current test result.

### Deployment state and next exact work

- PWA deployment [run #51714613942](https://github.com/snchat78-svg/LabVerse/actions/runs/51714613942) is **QUEUED** on `dd64ade...`; the deployed live site is not yet verified.
- First check source-data run #51714264957. Read the complete failure logs and fix only defects reproduced on its exact SHA.
- After SPEC-142 validator/tests pass, continue Phase 4.1 queue order **118**, `NCERT-BIO-WM-SPEC-143` — Permanent Slide, W.M. Spirogyra. Current queue row: printed manual page 160, indexed detail PDF page 165, index page 4; individual detail page still uninspected. Official RBSE 2025–2026 spotting item 2 and NCERT 2018 Category (F) provide subject-level comparator evidence, but the existing SP-02 candidate/runtime reference must be preserved without duplicate append or exact-item promotion.
- Continue Phase 3 with report-export accessibility and offline download/reopen after the current app CI success. Keep all bundle limits intact. Verify deployment run before describing PWA as newly deployed.
- Phase 1.1 BN-01 remains blocked on registered original Biology-with-microscope PDF bytes; do not substitute `MSCL_copy.pdf` or another unrelated file, nor retry unchanged refused routes.

Phase status is unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---

## 2026-12-25 — SPEC-141/142 Biology audits + Research Studio report export; exact-head CI pending

**Current implementation/checkpoint main head before this documentation update:** `9fff7ab0b996d415f2914c46c1b227ec7001da90`.

### Phase 4.1 — SPEC-141 and SPEC-142

- SPEC-141 (`NCERT-BIO-WM-SPEC-141`, queue 116, permanent slide W.M. Spirillum) has a candidate-only audit report, ledger, validator and focused tests. Its individual detail page remains `NOT_VISUALLY_CHECKED_THIS_PASS`; uploaded-variant SHA does not authenticate the registered NCERT original.
- Evidence wording now uses the official RBSE Class XI Biology Practical syllabus for session 2025–2026: its Section B spotting list names bacteria generically, not Spirillum specifically. Official NCERT 2018 Biology kit Category (F)/Exercise 2 lists W.M. Spirillum. This supports a bacteria-identification comparator only, not a required species or exact slide. Sources: [RBSE official 2025–2026 practical syllabus](https://rajeduboard.rajasthan.gov.in/anudeshika-etc/11_2026.pdf); [NCERT Biology kit manual, Category F](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf#page=24); [NCERT Exercise 2](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf#page=33).
- Repository reconciliation discovered SPEC-141 already exists as a candidate in Class XII task `RBSE-XII-BIO-SP-Z02` (six candidates), the task's current runtime `sourceItemIds`, and stockroom class link `XII`. That is a pre-existing candidate association, not proof of exact organism/item identity. The XI SP-02 traceability candidate reference was added separately; no existing XII reference was changed. Canonical exact-item matching, expert approval, detail-page identity, stock, procurement and safety/rights gates remain open.
- SPEC-142 (`NCERT-BIO-WM-SPEC-142`, queue 117, permanent slide W.M. Oscillatoria) now has its own evidence report/ledger, deterministic validator, regression tests and CI wiring. The index row is visible on uploaded PDF p.4; printed page 159 / indexed specification PDF page 164. Its individual item page remains `NOT_VISUALLY_CHECKED_THIS_PASS`; historical SHA-256 `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb` identifies the uploaded variant only, not official NCERT bytes.
- Official NCERT 2018 Biology kit Category (F) lists W.M. Oscillatoria as a permanent slide, and Exercise 2 includes Oscillatoria. Official RBSE 2025–2026 Class XI spotting item 2 also names Oscillatoria. This supports only the already-present SP-02 candidate relationship. SPEC-142 was already in the three SP-02 candidate trace lists, canonical crosswalk (16 candidate items), runtime `sourceItemIds`, and stockroom candidate record; it was **not appended again**. It remains `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED` / `NOT_PROMOTED`.
- SPEC-104 is a separate Visual Card - Algae (Oscillatoria); it is not treated as the permanent slide or as substitute evidence. No new 3D asset, slide photograph, simulator, scientific result, physical stock, purchase or method/safety/rights/expert approval was created.

### Phase 3 — Research Studio learner export

- Added a **Download analysis report (.md)** action to the Research Studio data-quality review. The Markdown export includes all raw learner-entered X-Y rows (including incomplete entries), variable names/definitions/units, quality flags, duplicate pairs, IQR outlier warnings, exploratory linear fit/residuals when eligible, declared instrument precision/provenance status, repeated-reading summary and expected-range review.
- The report explicitly distinguishes exploratory association from causation, validation, prediction, extrapolation, source authentication and safety approval. Raw rows are not silently removed or corrected.
- Added five focused Node tests and a browser download smoke test. Added a TypeScript declaration for the report builder. Split the report generator and exploratory-fit panel into separate lazy chunks; the Research Studio bundle test now measures both as Research chunks and keeps the existing 8 KiB per-chunk cap. The latest exact app check is still pending; no bundle, smoke or offline pass is claimed yet.

### Current verification (do not overstate)

- Dashboard checks: [run #51713591003](https://github.com/snchat78-svg/LabVerse/actions/runs/51713591003) **SUCCESS** on `bddb045891ae884ae5969801104b07aa59471925`.
- Scientific source-data integrity: [run #51713735870](https://github.com/snchat78-svg/LabVerse/actions/runs/51713735870) **QUEUED** on `9fff7ab0b996d415f2914c46c1b227ec7001da90`. Earlier runs on prior SHAs exposed CSV/validator assertions; the latest validator/report corrections are included in this queued run.
- React app checks: [run #51713639651](https://github.com/snchat78-svg/LabVerse/actions/runs/51713639651) **QUEUED** on app implementation SHA `484ba73a5a6d5c3959c874f631e8f3645ddfa3a1`. It includes the separate lazy chunks and restored download handler. Do not claim build/bundle/browser smoke success before this run completes.
- PWA deployment attempts on intervening commits were skipped; current deployed PWA state is not verified.

### Exact next work

1. Check run #51713735870 and #51713639651 on their exact SHAs; read failure logs and fix only verified defects. If a later source-data run is started after this checkpoint, record that newer run and SHA.
2. Once SPEC-142 candidate audit validator/tests pass, continue Phase 4.1 queue order **118**, `NCERT-BIO-WM-SPEC-143` — Permanent Slide, W.M. Spirogyra. Re-read its queue/index row and prior reports first; do not infer individual page content from the name.
3. Continue Phase 3 with Research Studio accessibility, offline download/reopen and mobile cold-start checks after the current app CI succeeds. Keep the bundle limits intact.
4. Phase 1.1 BN-01 remains blocked on registered original Biology-with-microscope PDF bytes; do not retry unchanged refused routes or substitute unrelated files.

Phase status is unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---

## 2026-12-25 — SPEC-141 Spirillum comparator audit implemented; exact-head CI pending

- Resumed Phase 4.1 at live queue order 116: `NCERT-BIO-WM-SPEC-141`, Permanent Slide - W.M. Spirillum. Official NCERT 2018 Biology kit manual Category (F)/Exercise 2 lists W.M. Spirillum; RBSE Class XI 2026–27 spotting item 2 names bacteria generically, not Spirillum specifically. This supports only a bacteria-identification comparator candidate.
- Added evidence ledger, report, deterministic validator, focused tests and source-data CI wiring. Appended SPEC-141 once to the three SP-02 traceability mirrors; XI primary/consolidated CSVs remain byte-identical.
- No canonical crosswalk count, dashboard/runtime sourceItemIds, stockroom task link, inventory, physical stock, procurement, method, safety, rights, expert approval, simulator or 3D asset changed. Uploaded detail page remains uninspected; historical upload hash is not original NCERT authentication.
- Parallel Phase 3 verification: React app checks #824 SUCCESS and source-data checks #675 SUCCESS on exact pre-audit head `483b5ba049c31bb7059488f2bd558bcd6d339101`. PWA deploy attempts #85/#86 were cancelled; no new deployment claim.
- Exact-head source-data CI for this implementation commit is pending; do not call this unit CI-verified until it passes.
- **Next Phase 4.1 item:** queue order 117, `NCERT-BIO-WM-SPEC-142` — Permanent Slide, W.M. Oscillatoria. **Independent Phase 3 next action:** inspect current Research Studio v5 tests and bundle limits, then choose a bounded learner-facing improvement. Phase 1.1 remains blocked on registered BN-01 original PDF bytes; do not retry the unchanged refused route. Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phase 5/6 NOT STARTED.

## 2026-12-25 — Single-command parallel execution checkpoint

- Adopted `docs/SINGLE_COMMAND_EXECUTION_PROTOCOL.md` as the canonical operating contract for the user's one-command LabVerse instruction.
- Trigger: “LabVerse ka next process start kare roadmap ke according.” A new session must re-read live `main`, the protocol, Phase Workflow, Active Handoff, Phase State, Roadmap, Work Log, current queues/reports and relevant CI. Do not assume an old chat pointer is current.
- Parallel lanes authorised within the existing roadmap: (A) Phase 1.1 official source/equipment evidence; (B) Phase 4.1 sequential source/task/stockroom audit; (C) Phase 3 independent offline/PWA/performance/accessibility/Research Studio engineering; (D) shared integration, CI and checkpoint. Run independent tasks concurrently where tools allow; serialize edits to shared canonical files. If one lane is blocked, continue other eligible lanes.
- Strict gates unchanged: Phase 2 BLOCKED; Phase 5 real 3D workbench and Phase 6 scientific runtime remain NOT STARTED until dependencies/evidence/rights/hazard/expert-review gates pass. No invented physical stock, calibration, safety approval, licence or scientific validity.
- Live baseline observed before this protocol update: `main` head `fac6952bc0b3e63195ff9557cfce3ffb54a8e1ad`; scientific source-data Actions run #672 SUCCESS on that exact head. React app checks run #821 SUCCESS on app SHA `27a09b4896` (verify the full SHA and newer run before reuse). This records automated verification only, not physical Android acceptance.
- Phase snapshot from repository: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
- Queue reconciliation: the old SPEC-122 pointer is stale because later reports/validators for SPEC-122 through SPEC-140 are already on `main`. The 150-row Biology-with-microscope detail queue still marks each individual detail page `NOT_VISUALLY_CHECKED_THIS_PASS`; item-role evidence reports do not close those page inspections. At the current queue snapshot, order 116 is `NCERT-BIO-WM-SPEC-141` — Permanent Slide, W.M. Spirillum. Re-read the live queue and all reports before acting; use it as the next candidate only if no newer distinct work has superseded it.
- First resume actions: (1) recheck whether a materially new authorised BN-01 original-source retrieval route exists; do not repeat the refused GeM/browser/download route, substitute the manual or request re-upload; (2) continue the first uncompleted Phase 4.1 queue item, currently candidate queue order 116 / SPEC-141 after a fresh duplicate check; (3) in parallel, select the first unchecked Phase 3 task whose dependencies are already satisfied. Do not start Phase 5/6 early.
- No application feature, 3D asset, simulation engine, task promotion, physical-stock claim, calibration, safety approval, source-rights approval or scientific result was created by this documentation-only protocol change.
- New operating procedure is committed in the protocol and Phase Workflow. Each subsequent implementation session must update ACTIVE_HANDOFF, PHASE_STATE, ROADMAP and WORK_LOG with its actual work and exact tested/committed SHAs.

---

## 2026-12-24 — SPEC-121 mitosis visual-card support-only audit completed; permanent-slide boundary protected

- Audited `NCERT-BIO-WM-SPEC-121` — `Visual Card - Mitosis`: catalogue index no. 121; **printed manual page 131 / indexed PDF page 136**; category `VISUAL_CARD`. The index row is visually confirmed on uploaded PDF p.4. Its detail page is still `NOT_VISUALLY_CHECKED_THIS_PASS`; source material and dimensions remain `NOT_VERIFIED`.
- The historic upload fingerprint is `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb`. It identifies the uploaded variant only, not an authenticated original NCERT file.
- Investigated Library file `MSCL_copy.pdf`: 65 pages; SHA-256 `db08a381ed1d349dc6ee292c05610d74683cd65b1308223e8472cb4ca2fe5b9d`. It is a different file (hash mismatch) and has no indexed p.136; it was not used as SPEC-121 detail evidence. Do not claim the item detail was visually inspected.
- RBSE uploaded `11_2027_copy.pdf`, page 133, visually confirms spotting item 5 asks mitosis study in onion root-tip / grasshopper somatic cells from **permanent slides**. Its byte identity against the Board-hosted original remains `NOT_VERIFIED`.
- Official NCERT 2018 Biology Kit Manual separately lists VA-38 (38_a/38_b) visual cards and permanent slides for Prophase, Metaphase, Anaphase and Telophase; Exercise 6 uses cards **and** slides. This supports supplementary visual-aid context only; it does not prove uploaded SPEC-121 is the VA-38 pair.
- Decision: `MITOSIS_VISUAL_AID_SUPPORT_ONLY_NOT_PERMANENT_SLIDE`; `SUPPORTING_VISUAL_AID_ONLY_NOT_TASK_EQUIPMENT_CANDIDATE`; `NOT_PROMOTED`. Operational task link and inventory/stock changes are both `FALSE`.
- SPEC-121 was not added to RBSE SP-05 candidate IDs, canonical practical crosswalk, dashboard/runtime `sourceItemIds`, stockroom, procurement, practical method, safety approval, simulator or 3D assets. The existing six SP-05 IDs are preserved: SPEC-156, SPEC-157, SPEC-158, SPEC-159, SPEC-073 and SPEC-176.
- Added a Phase 4.1 evidence ledger, detailed audit report, deterministic validator, five regression tests and CI wiring. Exact-head source-data CI **SUCCESS**: run [#51593075106](https://github.com/snchat78-svg/LabVerse/actions/runs/51593075106), implementation head `237d0c23d8f8c9ae660f55cd4889188260737a7b`, 112/112 steps; SPEC-121 validator PASS, 5/5 tests PASS, reagent-reference final audit PASS.
- No learner-facing app feature, source artwork, model, stock, procurement record, method approval or safety approval was implemented in this audit. Overall phase statuses remain unchanged.

**Next exact Phase 4.1 queue item:** `NCERT-BIO-WM-SPEC-122` — Visual Card - Meiosis, detail-audit queue order 97 (printed page 133 / indexed PDF page 138). Start with its own source identity and page-evidence audit; do not infer an RBSE task link or promotion from the label. SPEC-121 remains open in detail-audit queue order 96 until its matching historical source variant/detail page is obtained through an authorized route. Continue BN-01 source authentication only through a materially new authorized NCERT/GeM route; do not repeat refused endpoints, use tender mirrors or request re-upload.

Resume rule: open this checkpoint and the queue row for SPEC-122 before any implementation. Do not repeat SPEC-121’s completed support-only audit; do not silently close its unresolved detail-page verification.

## 2026-12-24 — SPEC-138 Marsilea candidate-only audit complete; exact-head source-data CI SUCCESS

- **Completed Phase 4.1 unit:** `NCERT-BIO-WM-SPEC-138` — Embedded Specimen - Marsilea. The historical uploaded catalogue records item 138, PDF p.160 / printed p.155, index visually confirmed on uploaded PDF p.4; the individual detail page remains `NOT_VISUALLY_CHECKED_THIS_PASS`. Historical SHA-256 `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb` identifies only the uploaded variant, not the registered original NCERT specification.
- **Evidence and task boundary:** NCERT's 2018 Biology Kit Manual lists Marsilea under Category (E), Acrylic Embedded Specimens, and uses it in Exercise 51 for hydric/xeric plant adaptation. BSI's species datasheet identifies `Marsilea quadrifolia` (Equisetopsida / Polypodiidae / Salviniales / Marsileaceae); BSI's Pteridophytes page describes ferns and fern-allies. The RBSE 2026–27 project task record includes Fern in `RBSE-XI-BIO-SP-02`; the underlying uploaded `11_2027_copy.pdf` official-byte identity remains `NOT_VERIFIED`. This supports only a fern-allied Pteridophyte comparator, not an exact Dryopteris/RBSE specimen or approved substitute.
- **Traceability update:** SPEC-138 appended once as the 19th SP-02 candidate after the original 16 IDs, SPEC-139 and SPEC-140. The XI traceability and consolidated mirror are byte-identical; the six-pack task index matches. Candidate status remains `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED`; promotion remains `NOT_PROMOTED`.
- **Implementation:** added the structured source-evidence CSV, detailed report, deterministic validator, five focused regression tests, and push/PR source-data CI wiring. The prior Salvinia and Pistia candidate validators/tests were extended to allow the appended SPEC-138 without changing previous candidate order.
- **Exact-head CI:** [Actions #51588579086](https://github.com/snchat78-svg/LabVerse/actions/runs/51588579086) **SUCCESS** on implementation SHA `f4bed1050e99c5aee85a22cc3f6710f0c7c0c3c8`; all 111 steps passed, including Salvinia and Pistia regression pairs, Marsilea validator + all five tests, and the final reagent-reference audit. The report-closeout commit was rechecked by [Actions #51588822968](https://github.com/snchat78-svg/LabVerse/actions/runs/51588822968), also **SUCCESS** (111/111), on `1f70e87b3b44903388061ddee5bfd04a6c1cf19c`.
- **No unsafe promotion:** canonical practical crosswalk remains at 16 candidates; dashboard/runtime `sourceItemIds`, stockroom task links, item pages, physical stock, procurement, method/safety/specimen approval, simulator/results and 3D assets are unchanged. The frozen 8-Dec unlinked reconciliations remain unchanged. No NCERT artwork, specimen images or copied manual text is included.
- **Phase status unchanged:** Phase 1.1 IN PROGRESS (BN-01 original source bytes unauthenticated); Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
- **Next exact work:** resume BN-01 authentication only through a materially new authorized official NCERT/GeM source route. Do not repeat refused GeM endpoints, use tender mirrors or request a re-upload. If BN-01 remains blocked, the next distinct unlinked audit target is `NCERT-BIO-WM-SPEC-121` — Visual Card - Mitosis. First compare its visual-card modality with RBSE `RBSE-XI-BIO-SP-05`'s permanent-slide requirement; do not infer equivalence or add a task relation from name similarity. Do not repeat SPEC-033, SPEC-070, SPEC-074, SPEC-075, SPEC-077, SPEC-138, SPEC-139 or SPEC-140.

---

## 2026-12-24 — SPEC-140 complete; source-data CI and PWA deployment SUCCESS

- **Completed Phase 4.1 unit:** SPEC-140, Embedded Specimen - Pistia, independently audited as a monocot comparator candidate for `RBSE-XI-BIO-SP-02`. The SP-02 traceability candidate list now contains 18 IDs (original 16 + SPEC-139 + SPEC-140), with original order preserved. XI mirror remains byte-identical.
- **Evidence boundary:** RBSE Class XI Biology Practical syllabus 2025–26 includes one monocotyledon in its spotting set; NCERT 2018 Biology kit manual lists Pistia under Acrylic Embedded Specimens; USDA NRCS PLANTS identifies `Pistia stratiotes` as a monocot; BSI flora describes the species. These support a comparator candidate only. Historical upload row 140 (PDF p.162 / printed p.157) is index-only; its detail page remains `NOT_VISUALLY_CHECKED_THIS_PASS`; upload hash does not authenticate the registered original NCERT specification.
- **Repository changes:** evidence CSV/report, deterministic validator, five focused tests, push/PR source-data workflow wiring, and SP-02 candidate traceability updates are committed. Salvinia's existing validator/test was made additive so SPEC-140 can follow the previous 17 IDs without losing or reordering earlier candidates.
- **Exact source-data verification:** [Actions #51586653044](https://github.com/snchat78-svg/LabVerse/actions/runs/51586653044) **SUCCESS** on report/data SHA `d14be1bbd0a5f8d605e341e2991c586cb67e714e`; all 109 steps completed. SPEC-140 validator, all five focused tests, Salvinia validator/tests and final reagent-reference task-evidence audit passed.
- **App/PWA verification:** [GitHub Pages deployment #51586609238](https://github.com/snchat78-svg/LabVerse/actions/runs/51586609238) **SUCCESS** on app implementation SHA `1153464e32d0bb72df34013f7f8305489b4d73ec`. TypeScript, generated data, production build, bundle budget, Chromium/PWA manifest, English-language and offline learner workflow checks, static dashboard preservation, upload and GitHub Pages deploy passed. [React app checks #51585919111](https://github.com/snchat78-svg/LabVerse/actions/runs/51585919111) and [dashboard checks #51585857759](https://github.com/snchat78-svg/LabVerse/actions/runs/51585857759) also passed.
- **No unsafe promotion:** canonical practical crosswalk remains at 16 candidates; no dashboard/runtime `sourceItemIds`, stockroom link, physical stock, procurement, exact specimen approval, task method, safety approval, simulator, result or 3D asset changed. Candidate decision remains `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED`; promotion remains `NOT_PROMOTED`. NCERT art/text was not copied.
- **Phase status unchanged:** Phase 1.1 IN PROGRESS (BN-01 original source bytes not authenticated); Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED. This step advanced source-data traceability and CI, not a new user-facing 3D simulation.
- **Next exact work:** do not repeat refused GeM endpoints or tender mirrors for BN-01. Resume BN-01 only if a materially new authorized official NCERT/GeM source route becomes available. Otherwise proceed to the next distinct unlinked item, **SPEC-138 — Embedded Specimen: Marsilea**, beginning with its own official-source and RBSE task-substep audit. Keep it candidate-only until evidence and expert review justify more. Do not repeat SPEC-033, SPEC-070, SPEC-074, SPEC-075, SPEC-077, SPEC-139 or SPEC-140.

---

## 2026-12-24 — Phase 4.1 Biology SPEC-140 Pistia monocot comparator added; exact-head CI pending

- Audited a distinct unlinked Biology item, `NCERT-BIO-WM-SPEC-140` (Embedded Specimen - Pistia), against its uploaded catalogue row and frozen 8-Dec task/stockroom reconciliations. The historical upload index row is visually confirmed on PDF p.4; its detail page is still `NOT_VISUALLY_CHECKED_THIS_PASS`. Upload SHA-256 `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb` is not authentication against the registered original NCERT PDF.
- Independent evidence: official RBSE Class XI Biology Practical syllabus (2025–26) includes one monocotyledon in the spotting set; official NCERT 2018 Biology kit manual places Pistia in Category (E), Acrylic Embedded Specimens; USDA NRCS PLANTS classifies `Pistia stratiotes` as a monocot; BSI 2024 flora provides a species/morphology/habitat comparator. This supports a monocot comparator candidate only, not an exact kit match or RBSE-required Pistia species.
- Appended SPEC-140 once after the original 16 SP-02 candidate IDs and SPEC-139 in the XI Biology traceability, byte-identical consolidated mirror and six-pack index. Relation: `NCERT_MONOCOT_SPECIMEN_SPOTTING_COMPARATOR_CANDIDATE_ONLY`; status `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED`; promotion `NOT_PROMOTED`.
- Added a structured evidence ledger, report, deterministic validator and five focused regression tests; added the new paths and checks to source-data CI. Core implementation commit: `3c2ab3c2c81e1939cef116612363ceffb6c7d300`. Exact-head CI is pending; do not report tests green until the run finishes on the exact tested SHA.
- No canonical practical crosswalk candidate list or count, dashboard/runtime `sourceItemIds`, stockroom mapping, item page, physical stock, frozen reconciliation, procurement, specimen/method/safety approval, simulator/result or 3D asset changed. NCERT manual text/artwork/images are not copied.
- Phase states unchanged: Phase 1.1 IN PROGRESS (BN-01 original source bytes unauthenticated); Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
- **Next exact action:** verify the exact-head source-data Actions run for SPEC-140, fixing only real validator/test failures. Then resume BN-01 only through a materially new authorized official route; do not repeat refused GeM endpoints, use tender mirrors or request a re-upload. If still blocked, audit SPEC-138 only after its own official-source/task-substep review. Do not repeat SPEC-033, SPEC-070, SPEC-074, SPEC-075, SPEC-077, SPEC-139 or SPEC-140.

---

## 2026-12-24 — Salvinia Phase 4.1 gate SUCCESS; app checks and Pages deployment verified

- **Source-data integrity run #606** (`51580327830`) completed **SUCCESS** on exact main SHA `75d9d92baff65160068453e7ae974336d735ae43`. All 104 numbered steps passed. New Phase 4.1 Salvinia validator step 102, focused test step 103, and final reagent-reference audit step 104 all passed. Earlier Biology follow-up units (Boiling Tube, Toothpicks, Muslin Cloth, Cotton Roll) also passed. Run: https://github.com/snchat78-svg/LabVerse/actions/runs/51580327830
- **React App Checks #814** (`51579093628`) completed **SUCCESS** on `4bcc6ccf3e98db850080bca40eb71037d7b55cf9`. All 28 steps passed, including TypeScript, generated data, Research Studio/source-range tests, production build and unchanged bundle budget, profiling, PWA/offline, mobile diagnostics, service-worker lifecycle, browser smoke 92 groups, static↔React parity 16 groups, and stockroom coverage 515/515 IDs + 515/515 cabinet memberships. Run: https://github.com/snchat78-svg/LabVerse/actions/runs/51579093628
- **Pages deploy run #77** (`51579867474`) completed **SUCCESS**; production build, manifest/offline acceptance, static dashboard preservation, upload and Pages deployment passed. Run: https://github.com/snchat78-svg/LabVerse/actions/runs/51579867474
- Salvinia `NCERT-BIO-WM-SPEC-139` remains an evidence-backed **candidate-only** Pteridophyte/fern-group comparator for `RBSE-XI-BIO-SP-02`, not a promoted kit match. The original 16 candidate IDs and order are preserved; one item was appended as the 17th candidate in the XI traceability, byte-identical mirror and six-pack index. Canonical crosswalk count remains 16; dashboard/runtime `sourceItemIds`, inventory, stockroom and frozen 8-Dec reconciliation are unchanged. Uploaded item detail page remains uninspected and the historical upload SHA is not original-NCERT byte authentication.
- The new validator initially exposed wording mismatches between the XI traceability, six-pack index and Markdown report; assertions were aligned to the exact stored wording. Latest #606 confirms the full suite. No underlying science/source claims were broadened.
- Current phases: Phase 1.1 IN PROGRESS (BN-01 registered original source bytes unauthenticated); Phase 2 BLOCKED; Phase 3 PARTIAL (app tests pass); Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
- **Next exact action:** resume BN-01 original Biology-with-microscope specification authentication only through a materially different authorized official NCERT/GeM route. Keep the two historic upload fingerprints separate; do not retry the refused GeM runner route, use tender mirrors, or request another upload. If that source remains inaccessible, select a different unlinked Phase 4.1 unit only after its own official-source and task-substep audit. Do not repeat completed SPEC-033, SPEC-070, SPEC-074, SPEC-075, SPEC-077 or SPEC-139.

---

## 2026-12-24 — Pages deployment verified; Salvinia Phase 4.1 comparator candidate added

- GitHub Pages deployment run #73 (`51577304626`) completed SUCCESS. Logs show checkout of `08121a75882b65db64712e35f7aaebffd56b8f89`; comparison with verified React app/test SHA `5ed99ba62c817cf7328de4913e50e24c3728562c` shows only four documentation files changed, with no app-code changes. PWA build, bundle, Chromium/offline acceptance and Pages deployment steps all passed. URL: https://github.com/snchat78-svg/LabVerse/actions/runs/51577304626

- New distinct Phase 4.1 evidence unit: `NCERT-BIO-WM-SPEC-139` Embedded Specimen - Salvinia for `RBSE-XI-BIO-SP-02`. RBSE's official Class XI Biology practical syllabus lists Fern in spotting; the official NCERT Class XI Biology Reprint 2026–27 Figure 3.3 (printed p.31) places Salvinia in the Pteridophytes figure alongside a fern illustration. This supports a taxonomy/group comparator only—not exact kit identity, a requirement for Salvinia, or an approved substitution.
- SPEC-139 appended once after existing 16 IDs in XI traceability, byte-identical XI consolidated mirror and six-pack task index. Status remains `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED` / `NOT_PROMOTED`.
- Uploaded row remains index-only; its individual detail page is uninspected; historical upload hash does not authenticate against registered NCERT original; exact identity/provenance remain unknown. Canonical practical crosswalk, its candidate count (16), dashboard `sourceItemIds`, runtime, stockroom and frozen 8-Dec reconciliation were not changed.
- New candidate evidence CSV, report, validator and focused tests are prepared. Source-data workflow push/PR filters and validation steps include these files. **New source-data CI is pending exact-head verification.**
- Phase state remains Phase 1.1 IN PROGRESS (BN-01 original source unauthenticated); Phase 2 BLOCKED; Phase 3 PARTIAL (app #797 passed); Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
- Next exact work: verify the new source-data Actions run for this commit. Then continue BN-01 only through a materially different authorized official NCERT/GeM source route; if still blocked, audit another distinct unlinked item. Do not repeat SPEC-033, SPEC-070, SPEC-074, SPEC-075, SPEC-077 or SPEC-139.

---
## 2026-12-24 — React app run #797 SUCCESS; source-data run #577 SUCCESS

- **React app Actions #797 (`51575926249`) — SUCCESS** on exact app/browser-test SHA `5ed99ba62c817cf7328de4913e50e24c3728562c`. All numbered job steps 1–28 completed successfully. Verified: TypeScript, canonical subject data, Research Studio dataset-quality tests, expected-range/source audit tests, Chromium, production build, bundle budget, CPU/source-map profiling, mobile baselines and interaction measurements, PWA/offline shell, GitHub Pages deployment contract, service-worker lifecycle, browser smoke **92 groups**, static↔React parity **16 groups**, and item-level stockroom coverage **515/515 unique IDs + 515/515 cabinet route memberships**. Run: https://github.com/snchat78-svg/LabVerse/actions/runs/51575926249
- **Scientific Source-data Actions #577 (`51575570377`) — SUCCESS**, full 102-step `source-data-integrity` job. Phase 4.1 Boiling Tube, Toothpicks, Muslin Cloth and Cotton Roll candidate-only validators and focused tests all passed, including Cotton Roll's five tests. Run: https://github.com/snchat78-svg/LabVerse/actions/runs/51575570377
- Implementation guardrails: Research Studio precision/repeatability summary remains lazy; bundle limits were not increased. Notebook transfer/save remains local with updated smoke wording; no data schema or record-saving behaviour was changed by the final smoke assertions. The 18 assertions now match the concise UI status.
- Cotton Roll `NCERT-BIO-WM-SPEC-074` remains a generic cotton-placement comparator candidate only for `RBSE-XI-BIO-BM-04`, `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED` / `NOT_PROMOTED`. No exact equivalence to NCERT manual item-index no.75 is inferred; uploaded detail page still `NOT_VISUALLY_CHECKED_THIS_PASS`; historical user-upload hash is not original NCERT byte authentication. No operational task item link/stock/procurement/safety/method/expert/asset/simulator promotion.
- GitHub Pages workflow is configured to run after successful `LabVerse React app checks` on `main` and checks out the exact successful `workflow_run.head_sha`. The Pages deployment run for SHA `5ed99ba...` was not surfaced/confirmed in this verification pass. **Do not claim that this particular version has been published until a matching successful Pages deployment run is verified.** The deployment contract test passed in app run #797.
- **Resume first:** verify the automatic GitHub Pages deployment corresponding to successful app run #797 / tested SHA `5ed99ba...`. If that run is not created or fails, inspect `.github/workflows/deploy-labverse-dashboard.yml` event/branch/head-SHA/deploy gates and fix only the actual issue. Then continue BN-01 original Biology-with-microscope specification authentication via a materially different authorized official NCERT/GeM route.
- BN-01 original registered PDF remains unauthenticated: official NCERT DEK listing confirms the Grade 11–12 Biology Kit with Microscope, but no registered original PDF bytes/hash/page count were acquired in this pass. Do not repeat the refused GeM runner route, use tender mirrors, request a re-upload, or merge the two historic 59,620,970-byte/199-page upload fingerprints. Keep SPEC-007 p.16, SPEC-009 p.18 and the 10 mg vs 10 g boric-acid discrepancy blocked pending authenticated source and qualified Botany review.
- If BN-01 remains blocked, select the next distinct unlinked Phase 4.1 item only after a separate official-source/task-substep audit. Do not repeat SPEC-033, SPEC-070, SPEC-077, SPEC-075 or SPEC-074.
- Phase states unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
- Exact next work: verify Pages deployment for #797, then continue BN-01 source gate or the next distinct evidence-audited Phase 4.1 item.

---
## 2026-12-24 — React app #797 progressed to mobile interaction checks

- Current implementation/test target remains `5ed99ba62c817cf7328de4913e50e24c3728562c`; exact React app Actions run #797 (`51575926249`) is IN_PROGRESS. Steps 1–23 have passed at last check, including typecheck, source-data app checks, Research Studio unit tests, production build and unchanged bundle budget, CPU/source-map profiling, static preview/dev server, PWA/offline shell, Pages contract, synthetic mobile cold-start/offline-resume baseline and mobile catalogue/analysis interaction measurement.
- Step 24 `Attribute catalogue and Analysis render work with React Profiler` is IN_PROGRESS. Steps 25–28 (service-worker lifecycle, browser smoke, static↔React parity, complete stockroom coverage) remain pending. Do not declare app CI success until run #797 concludes. URL: https://github.com/snchat78-svg/LabVerse/actions/runs/51575926249
- Source-data run #577 (`51575570377`) is SUCCESS, 102 steps. Cotton Roll SPEC-074 plus Boiling Tube SPEC-070, Toothpicks SPEC-077 and Muslin Cloth SPEC-075 candidate-only validators and tests all passed. Cotton Roll remains not promoted, and no operational item or inventory link changed.
- Latest previous app failure (#793 `51575206037`) was solely 18 smoke assertions expecting older long Notebook transfer status copy. All 18 assertions were aligned to current concise status in `app/tests/smoke.mjs` commit `5ed99ba...`; run #797 is the exact-head verification. No transfer/save logic or storage schema changed.
- Next: poll run #797 at step 23. Once mobile interaction measurement passes, inspect steps 24–28 and fix only exact test findings. After success, resume BN-01 original registered specification authentication via a materially different authorized official route. NCERT DEK listing is confirmed, but original specification bytes/hash/page count remain unavailable. No repeat of refused GeM route; no mirrors or re-upload request.
- If BN-01 remains blocked, continue only with next distinct unlinked Phase 4.1 item after separate official-source/task-substep audit; do not repeat SPEC-033/070/077/075/074.
- Phase states: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---
## 2026-12-24 — React app #797 advanced through bundle/PWA/mobile checks; source-map attribution running

- Exact app/test SHA: `5ed99ba62c817cf7328de4913e50e24c3728562c`; React app Actions run #797 (`51575926249`) is IN_PROGRESS. Steps 1–16 have completed successfully: TypeScript, canonical subject data, Research Studio paired-dataset tests, source-range audits, Chromium, production build, bundle-budget, preview, CPU profiling, source-mapped bundle build and source-mapped preview. Step 17, “Map production CPU frames to original source locations”, is IN_PROGRESS. Steps 18–28 (static dashboard/dev server, install/offline, Pages contract, mobile tests, React Profiler, service worker, browser smoke, parity and stockroom coverage) remain pending. Run: https://github.com/snchat78-svg/LabVerse/actions/runs/51575926249
- Run #793's earlier failure was confined to smoke assertions still using the former long Observation Notebook transfer-success message. `app/tests/smoke.mjs` was updated in `5ed99ba...` across all 18 related assertions to check the concise live message (`Result and settings saved locally...`). No saved-record or transfer logic was changed. Run #797 must finish browser smoke before the app CI can be called successful.
- **Source-data is now verified:** Actions run #577 (`51575570377`) SUCCESS, 102-step job. All four relevant Biology Phase 4.1 units (Boiling Tube, Toothpicks, Muslin Cloth, Cotton Roll) validators and tests passed; Cotton Roll validator and all five focused tests passed. The SPEC-074 candidate-only and no-promotion boundary is retained.
- Current `main` code/data head before the documentation-only checkpoint is `5ed99ba62c817cf7328de4913e50e24c3728562c`; latest docs commits from this checkpoint only update continuity state.
- **Resume first:** check run #797's step 17. If successful, continue through steps 18–28 and fix any smoke/parity/stockroom failures against current copy. Don't reimplement or reopen Cotton Roll; source-data run #577 is fully green.
- After app CI succeeds, return to BN-01 source authentication via a materially different authorized NCERT/GeM route. Current NCERT listing names the Grade 11–12 Biology Kit with Microscope, but no original specification bytes/hash/page count were retrieved. Do not repeat the refused GeM runner route, use tender mirrors, request a re-upload, or merge the two historical fingerprints. If still blocked, next different Phase 4.1 item needs a fresh official-source/task-substep audit; don't repeat SPEC-033, 070, 077, 075 or 074.
- Phase states: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---
## 2026-12-24 — Current exact checkpoint: source-data SUCCESS; React app #797 pending

- Latest `main` implementation/test head: `5ed99ba62c817cf7328de4913e50e24c3728562c`.
- **Source-data integrity run #577 (`51575570377`) — SUCCESS** on source/data head `4dff42cd2459bf36e071fada5023f41196fd9abd`. Full 102-step job passed, including the Boiling Tube, Toothpicks, Muslin Cloth and Cotton Roll candidate-only validators and regression tests (Cotton Roll five tests included). URL: https://github.com/snchat78-svg/LabVerse/actions/runs/51575570377
- Cotton Roll `NCERT-BIO-WM-SPEC-074` remains only a generic cotton-placement comparator candidate for `RBSE-XI-BIO-BM-04`, `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED` / `NOT_PROMOTED`. The distinct NCERT 2018 manual item-index no.75 is not equated with uploaded SPEC-074; generic Exercise 24 cotton does not prove the exact uploaded roll. Uploaded detail page stays `NOT_VISUALLY_CHECKED_THIS_PASS`; uploaded file remains unauthenticated against registered NCERT bytes. No runtime `sourceItemIds`, exact crosswalk, inventory/stock, physical handling, procurement, method, safety, rights, expert, asset or simulator promotion.
- React app run #793 (`51575206037`) failed at the browser smoke stage only: the Observation Notebook success status was shortened earlier to `Result and settings saved locally with the practical link; not uploaded or synced.`, but 18 smoke assertions still expected the prior longer wording. No save logic or persisted-record contract change was made.
- Updated all 18 Notebook transfer status assertions in `app/tests/smoke.mjs` to match the concise current UI message. New exact-head React app run **#797 (`51575926249`)** is IN_PROGRESS for SHA `5ed99ba62c817cf7328de4913e50e24c3728562c`; at last check job setup/checkout succeeded and Node setup was running. Run URL: https://github.com/snchat78-svg/LabVerse/actions/runs/51575926249
- App build/bundle, PWA/offline, service-worker lifecycle, Pages contract and performance profiling had passed in #793 before the old-wording smoke assertion stopped parity and stockroom steps. Run #797 must verify the latest test text end-to-end; do not claim success until it completes.
- **Resume first:** poll React app Actions #797. Fix only any exact remaining failure; don't rework the already successful Research Studio bundle/offline or Cotton Roll source-data items. If #797 succeeds, next roadmap priority is BN-01 original Biology-with-microscope specification source authentication through a materially different authorized official NCERT/GeM route. Do not repeat the refused GeM runner route, use tender mirrors, request a re-upload, or merge historic fingerprints.
- BN-01 original registered PDF is still not acquired. NCERT DEK currently lists Grade 11–12 Biology Kit with Microscope, but no original attachment bytes/hash/page count were recovered. Preserve both distinct historical 59,620,970-byte/199-page fingerprints. Keep SPEC-007 p.16, SPEC-009 p.18 and the 10 mg vs 10 g boric-acid discrepancy blocked pending authenticated source and qualified Botany review.
- If BN-01 remains blocked, move to the next distinct unlinked Phase 4.1 item only after a separate official-source and task-substep audit. Do not repeat SPEC-033, SPEC-070, SPEC-077, SPEC-075 or SPEC-074.
- Phase states: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---
## 2026-12-24 — Source-data Phase 4.1 Cotton Roll verified; React app #793 still running

- Current `main` head at this entry: `4dff42cd2459bf36e071fada5023f41196fd9abd`.
- **Scientific Source-data Actions run #577 (`51575570377`) SUCCESS** on the Cotton Roll candidate/validator/test corrections. Full `source-data-integrity` job succeeded; all 102 numbered steps completed. In particular, Boiling Tube validator + tests, Toothpicks validator + tests, Muslin Cloth validator + tests, and Cotton Roll validator + five focused regression tests passed. Run: https://github.com/snchat78-svg/LabVerse/actions/runs/51575570377
- Cotton Roll `NCERT-BIO-WM-SPEC-074` is verified only as a **candidate-only cotton-placement comparator** for `RBSE-XI-BIO-BM-04`. The uploaded item index record, its OCR-only detail values, historical upload fingerprint, separate NCERT 2018 manual item-index no.75 and Exercise 24 are kept distinct. The manual item no.75 is not equated with uploaded SPEC-074; generic exercise cotton is not proof of this exact roll. Individual item detail page remains `NOT_VISUALLY_CHECKED_THIS_PASS`; original registered specification bytes remain unauthenticated; rights, physical stock, safety and expert approvals remain open.
- Cotton files on main: `data/catalogues/phase4_1_unlinked_item_followup_biology_cotton_roll_2026_12_24.csv`, `docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_COTTON_ROLL_2026_12_24.md`, `scripts/validate-phase4-1-biology-cotton-roll-followup.mjs`, `scripts/tests/phase4-1-biology-cotton-roll-followup.test.mjs`. SPEC-074 exists only in XI Biology candidate traceability, byte-identical consolidated copy and six-pack task index; no canonical exact crosswalk, dashboard `sourceItemIds`, runtime inventory or stock links changed. Status `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED` / `NOT_PROMOTED`.
- Fresh Cotton validator/test corrections all passed in #577. The final test-only identity comparison now checks that manual item-index no.75 is *the same identifier* only inside a negative assertion beginning `Does not establish that…`; this preserves the explicit no-equivalence boundary.
- React app exact-head run #793 (`51575206037`) is **IN_PROGRESS** for app/browser-test SHA `63a1b5fc109e6791bfd9b429109c8577b725da37`. Steps 1–23 passed at last check: typecheck, canonical subject data, Research Studio unit and source-range tests, Chromium, production build, unchanged bundle budgets, CPU profiling, source mapping, static dashboard preview, development server, PWA/offline app shell, Pages deployment contract, and both mobile startup/interaction baselines. Step 24 (React Profiler attribution) was running; service-worker check, browser smoke, static↔React parity and full stockroom coverage had not yet completed. Do not call React app CI successful until exact-head run #793 concludes SUCCESS. Run: https://github.com/snchat78-svg/LabVerse/actions/runs/51575206037
- The earlier smoke assertion failures were wording drift only: the Notebook boundary copy and standalone-analysis scope were shortened, while the original data/safety behaviour remained. Smoke tests now assert the concise live copy; exact-head #793 is the current verification.
- **Resume first:** poll exact-head React app run #793; resolve any remaining smoke/parity/stockroom issue. App browser code SHA is `63a1b5fc...`; later `main` changes are source-data-only Cotton test/validator corrections. After app CI is successful, return to BN-01 original official Biology-with-microscope specification byte authentication only if a materially different authorized NCERT/GeM route yields the complete registered PDF.
- BN-01 remains blocked: current NCERT DEK listing confirms Grade 11–12 Biology Kit with Microscope, but the direct original PDF has not been recovered. No same failed GeM runner route, no tender mirrors, no re-upload request; keep both historical 59,620,970-byte/199-page hashes separate. If no authorized original bytes route exists, next Phase 4.1 unit must be a different unlinked item after a standalone official-source/task-substep audit. Do not repeat SPEC-033, SPEC-070, SPEC-077, SPEC-075 or SPEC-074.
- Phase states: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
- Exact next work: finish Actions #793, then BN-01 source gate or the next distinct evidence-audited Phase 4.1 item. No further Cotton Roll implementation is needed; its validator and regression suite passed #577.

---
## 2026-12-24 — Cotton Roll Phase 4.1 evidence unit added; app/source-data CI verification pending

- Current app verification target: code/test SHA `83a498e20be0eb3a8aca5e9a3b08faa897b0932e`; React app Actions run #789 (`51574246514`) is IN_PROGRESS. Steps 1–16 have passed at last check (TypeScript, canonical data, Research Studio tests, source-range audits, Chromium, production build, bundle budget, performance profiling and source-map attribution); browser smoke, parity and stockroom checks remain pending. Do not declare final success until run #789 completes. URL: https://github.com/snchat78-svg/LabVerse/actions/runs/51574246514
- Run #788 (`51573603113`) corrected the prior schema-v4 offline assertion to schema v5, added blank instrument-field assertions, and passed PWA/offline plus service-worker checks. It later failed only because the Observation Notebook's shortened boundary copy no longer matched an old exact smoke-test phrase. Smoke assertion was updated on `83a498e...` to verify the same no-method-validation/no-approval meaning. Run #789 is the exact verification of that wording-aligned code.
- The Research Studio bundle regression is resolved in the code path measured by recent runs: Research Studio precision/repeatability summary is a separate lazy chunk; the budget checker includes it; Notebook copy was shortened without removing safety/data-retention meaning. No bundle budget was increased. Build and bundle checks passed in #787/#788/#789 through last check.
- Phase 4.1 fallback evidence unit completed candidate-only: `NCERT-BIO-WM-SPEC-074 — Cotton Roll`, target `RBSE-XI-BIO-BM-04` (flower-bud/germinating-seed respiration practical). SPEC-074 was appended once after existing candidates through SPEC-070 in the XI Biology traceability, byte-identical consolidated copy and six-pack task index. It remains `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED` / `NOT_PROMOTED`.
- Separate official NCERT 2018 Biology kit manual evidence: its own item index lists a Cotton Roll as item 75; Exercise 24 (printed p.40) lists generic cotton and describes cotton placement in the respiration setup. This supports a general cotton-placement comparator only. Manual item no.75 is NOT equated to uploaded `SPEC-074`; Exercise 24 does not expressly name the uploaded cotton-roll variant. Manual URL: https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf. Its front matter says ALL RIGHTS RESERVED and kit-only distribution; no reuse licence is established. PDF screenshots were unavailable; only extracted text was reviewed.
- Uploaded SPEC-074 catalogue fields are OCR only: PDF p.88 / printed p.83, Cotton, Weight 50 g, quantity 2; the index entry is visually confirmed in that historical user-upload variant, but the individual detail page remains `NOT_VISUALLY_CHECKED_THIS_PASS`. Historical upload hash `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb` is not an NCERT byte-authentication hash.
- No operational task `sourceItemIds`, canonical crosswalk exact item link, dashboard inventory, stockroom record, frozen 8-Dec snapshot, physical stock, procurement, method/safety/teacher/expert approval, new asset, simulator or scientific result changed. Existing crosswalk still records the earlier five candidate items and no exact link; the new SPEC-074 candidate exists only in the specified traceability files.
- New Cotton files: `data/catalogues/phase4_1_unlinked_item_followup_biology_cotton_roll_2026_12_24.csv`; `docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_COTTON_ROLL_2026_12_24.md`; `scripts/validate-phase4-1-biology-cotton-roll-followup.mjs`; `scripts/tests/phase4-1-biology-cotton-roll-followup.test.mjs`. The source-data workflow filters and job steps include the validator/test.
- Cotton implementation commits: `9ed574e2b3a42281f84db888de2fc370641e38dd` (XI traceability); `498f383f3f121a4cbc543b942da50a229d407d7b` (consolidated copy); `93caff8823f939b9213c179ec9b08c70907e6f18` (six-pack index); `d69c257fe541ab01be5444534e0e7b764150eb9d` (workflow); `e56c46149d3ed23a2fa66f6c4ac17e1e5e6b6cfd` (ledger); `1882955f1c85d22adefb32df3b0e014c6e03d683` (report); `d0fcf3de78c8301af60542a5e186333af88fcae0` (validator); `6931aa0e46fe853ce1e68671b3fbf02166f17395` (tests); `a8173061e394d1c764800bfc73ff9d27f69dbc7f` (validator wording alignment); `a52781108ead86e3f96dd0202f641a302f42ad6e` (kept canonical crosswalk count at five; no exact-link mutation).
- Source-data run #561/#564 failed before Cotton validator/test ran because the completed Boiling Tube validator asserted the older complete BM-04 candidate list. BM-04 now legitimately has SPEC-074 appended after SPEC-070. Corrected the Boiling Tube validator/test to check its original prefix and SPEC-070 uniqueness/order while tolerating later appended candidates: `6cc7a3f5b2d5578fb064fee866778593ef27bed5` and `751bf1702eec3398632e36fa2b02144246238a3d`. A new full Source-data run for this corrected validator plus Cotton validator/test is still needed; the old failed run is not evidence against the new tests.
- **Resume first:** finish exact-head React app run #789; then confirm a fresh `LabVerse scientific source-data integrity` run executes the Boiling Tube, Toothpicks, Muslin Cloth and Cotton Roll validators/tests. Fix only any exact reported failure; keep candidate-only status and all immutability/safety/rights gates.
- BN-01 remains Priority 1 if a materially different authorized official NCERT/GeM route can return the complete registered Biology-with-microscope specification. Do not repeat the refused GeM runner route, use tender mirrors, merge the two historical fingerprints or request another upload. If still blocked, continue next distinct Phase 4.1 item only after a separate official-source/task-substep audit. Do not repeat SPEC-033, SPEC-070, SPEC-077, SPEC-075 or SPEC-074.
- Phase states unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---
## 2026-12-24 — Research Studio bundle regression fixed; exact-HEAD React checks pending

- Current implementation/test SHA on `main`: `a37c47a1efff0b3fa7840d5d198229fda3e55add` (the four bundle-fix commits plus the final browser-smoke wording alignment are included); later commits only update documentation. This entry supersedes the earlier same-day note that still described the initial implementation as CI-pending.
- Earlier exact-HEAD run #773 (`f669593`) established: TypeScript, canonical subject-data validation, Research Studio dataset-quality unit tests, expected-range source audits and production build passed; bundle budget failed because the Research Studio panel was 8,350 / 8,192 gzip bytes and the worst normal task path was 122,992 / 122,880 bytes.
- Corrective implementation on `main`: moved the declared-precision/repeatability summary into new lazy component `app/src/ResearchMeasurementSummaryPanel.tsx`; classified that chunk inside the Research Studio budget family in `app/tests/bundle-budget.mjs`; shortened repeated Observation Notebook copy without removing raw-data preservation, local-only storage, import safety or scientific non-approval boundaries. No bundle limit was raised.
- Corrective commits, in order: `3aaf63c71d47674ff1e78386cbd123799a2eab49`, `c3e3f0971c8ee3b74eafe8ba0c1e7a483c4ac5d6`, `ec86729850c3c4555506145e27bf97bf7d199581`, `de184e9faf9edd7ff4f2df1a50ae122187ba1b97`.
- Exact-head React app Actions run #783 (`51540784283`) for `a37c47a...` is IN_PROGRESS at last check; job setup completed and checkout was in progress. No typecheck/build/bundle/browser result is confirmed yet for this final code SHA. Run #777 (`51540294769`) was against the earlier `de184e9...` intermediate SHA, so it is not the final-code verification. Do not claim success until run #783 completes. Run URL: https://github.com/snchat78-svg/LabVerse/actions/runs/51540784283
- New official-source recheck: NCERT DEK's current official specification page lists “Secondary Stage Biology Kit with Microscope (Grade 11 & 12)” at https://www.ncert.nic.in/division/dek/specification_documents.php?ln=en. The direct official attachment route https://ncert.nic.in/division/dek/pdf/SSBK_with_Microscope.pdf remained inaccessible in this pass. No PDF bytes, hash, file size or page count were recovered. The separate Biology kit manual is not a substitute for the registered specification binary.
- Resume first: poll run #777 for exact SHA `de184e9...`; inspect logs and fix any remaining failure without raising limits or weakening safety/tests. Once exact-head CI succeeds, return to `RBSE-XII-BIO-BN-01 — Percentage pollen-germination` and pursue only a materially different authorized official NCERT/GeM route that returns the complete original attachment.
- BN-01 guardrails remain: do not retry the previously refused GeM runner route; do not use tender mirrors or request a new upload; keep historic 59,620,970-byte/199-page hashes `c88112e9013d37028091214dc5473eb81af6bf6cc54e71b266aee779826517d2` and `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb` separate. On authentic full bytes, independently record size/SHA/page count/edition, reconcile cover and index, then visually inspect SPEC-007 PDF p.16 and SPEC-009 PDF p.18. Keep the 10 mg vs 10 g boric-acid discrepancy and any live pollen practical blocked pending authoritative correction and qualified Botany review.
- Phase states unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
- Exact next checkpoint: inspect the status/log of Actions run #777; if successful, the next roadmap unit is BN-01 official source authentication, not another Research Studio summary implementation.

---
## 2026-12-24 — Research Studio precision declarations and repeatability increment (implementation pushed; CI pending)

- Added six schema-v5 Research Studio dataset fields: X/Y instrument name, user-stated positive finite ± uncertainty, and specification/calibration reference. Schemas v1–v4 migrate with these fields blank; prior raw pairs and protocol content are retained.
- Added `summarizeResearchMeasurement()`: displays the entered uncertainty unchanged and labels it recorded/not verified; groups equal numeric X readings and reports count, mean Y, sample SD and observed range only when both axes have complete instrument metadata and a method/source reference.
- No half-least-count inference, unit conversion, external reference authentication, automatic combination of instrument uncertainty with repeatability spread, or raw data mutation.
- Added unit and browser smoke tests for the new summaries, invalid/missing metadata blockers, v5 autosave/export and v1–v4 migration. Actions verification is pending; do not call the tests passed until an exact-HEAD successful run is visible.
- Report: `docs/PHASE_3_RESEARCH_STUDIO_DECLARED_PRECISION_REPEATABILITY_2026_12_24.md`.
- BN-01 official-source recheck: NCERT's current official specification page links `https://ncert.nic.in/division/dek/pdf/SSBK_with_Microscope.pdf`, but the PDF download failed in this session during DNS resolution. No source bytes/hash/page count were obtained; SPEC-007 and SPEC-009 remain uninspected and BN-01 remains blocked. The historical SHA-256 fingerprints remain separate.
- Latest feature commits: `6075a4c` (calculation), `d2d23ee` (types), `976a3e8` (schema-v5 UI/migration), `35a8890` (panel), `5237a3e` (unit tests), `769d292` (browser smoke tests), `0efdedf` (input hardening); report commit follows these.
- **Resume:** verify React app Actions for the latest main HEAD; fix any failures without disturbing existing behavior. Keep BN-01 source authentication as the first Phase 1.1 evidence priority; do not retry the refused GeM route or replace source bytes with a mirror. If still blocked, proceed to the next distinct roadmap item only once its own source/safety/rights gates are audited.

---

## 2026-12-24 — GitHub Pages auto-deployment enabled; verified PWA publication

- `main` now auto-deploys the learner-facing React PWA and static dashboard only after the named **LabVerse React app checks** workflow completes successfully on `main`. The deployment job checks out the exact `workflow_run.head_sha`, then typechecks, verifies canonical subject data, builds, checks bundle budget, runs PWA/offline acceptance, and uploads/deploys the GitHub Pages artifact. Manual `workflow_dispatch` remains available.
- The deployment gate and exact-commit checkout are covered by `app/tests/pages-workflow-contract.mjs`; app-check run #746 includes that test.
- Successful deployment run [#51520935899 — run #7](https://github.com/snchat78-svg/LabVerse/actions/runs/51520935899) created the Pages deployment for exact verified code/test SHA `5f80534215a4bdc32ece51304300397f65daf1b7`. The Pages workflow log evaluated the environment URL as **https://snchat78-svg.github.io/LabVerse/**.
- This does not alter the offline cache already installed on a device. An installed PWA needs network access to receive the service-worker update; reload/reopen after the update is available.

---

## 2026-12-24 — Latest active handoff: Research Studio linear-fit analysis verified; BN-01 remains first priority

### Completed app work
- Research Studio now runs a generic exploratory ordinary least-squares fit on learner-entered X–Y pairs: slope/intercept, Pearson r, R², RMSE, observed-range scatter/fit plot and row-level residuals.
- Complete numeric pairs are retained—including duplicates and IQR-flagged values. Incomplete/non-finite rows are identified and excluded only from the fit, never edited/deleted. Minimum 3 complete pairs and X variation; constant Y leaves r/R² undefined.
- The UI clearly states this is descriptive mathematics only: it does not validate an experiment method, prove causality, verify a scientific law, predict/extrapolate or grant safety/scientific approval. The production expected-range registry remains empty pending full source, rights, method, exact units/definitions and qualified review gates.
- Report: `docs/PHASE_3_RESEARCH_STUDIO_EXPLORATORY_LINEAR_FIT_2026_12_24.md`.
- Exact code/test SHA `1dc91a2f213ea799b65a17ac98bcd5bfcbb8e682` passed [React app Actions #51519260546 — run #739](https://github.com/snchat78-svg/LabVerse/actions/runs/51519260546): typecheck/tests/build/bundle, PWA/offline, profiling, browser smoke, parity **16 groups**, stockroom **515/515 IDs + 515/515 routes**. No failed steps.
- Bundle at exact head: Research Studio lazy panel 6,793 B gzip / 8 KiB cap; Research Studio route 115,052/122,880 B; task path 122,810/122,880 B; CSS 11,221/11,264 B. Keep common path and CSS lean.

### Overall next exact work — BN-01 source gate
- Task: `RBSE-XII-BIO-BN-01 — Percentage pollen-germination`.
- The official NCERT DEK specification list names the Biology-with-microscope kit, but this pass did not recover the original attachment bytes. The two historic 59,620,970-byte/199-page fingerprints remain separate: `c88112e9013d37028091214dc5473eb81af6bf6cc54e71b266aee779826517d2` and `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb`.
- Do not repeat the refused GeM runner route, use tender mirrors or request another upload. Continue only with a materially new authorized official NCERT/GeM route that returns complete bytes. Record exact size/page count/SHA-256 as a separate source variant and reconcile edition/cover/index before visually inspecting SPEC-007 (PDF p.16) and SPEC-009 (PDF p.18).
- Keep the 10 mg vs 10 g boric-acid discrepancy and any live pollen practical blocked until an authoritative source/corrigendum and qualified Botany review resolve it.

### Next Phase 3 product increment
After the BN-01 source-gate attempt, continue the Research Studio toward repeatability and measurement-uncertainty summaries only when instrument precision and measurement provenance are explicit. Do not assume half-least-count, use generic acceptance bands, or prefill experimental results.

### Phase boundaries
Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED. No 3D simulator, physical sensor integration or validated domain model is claimed.

---

## 2026-12-24 — Latest active handoff: Muslin Cloth evidence added; BN-01 source gate still open

- Completed a bounded Phase 4.1 unit for `NCERT-BIO-WM-SPEC-075 — Muslin Cloth`, historically unlinked in the 8-Dec inventory snapshot.
- Official NCERT Secondary Stage Biology Kit Manual (2018), Exercise 23, printed p.38, and official Class XI Biology Laboratory Manual (2025–26), Exercise 23, support only the muslin-cloth filtration substep in plant-pigment paper chromatography. Candidate task: `RBSE-XI-BIO-BN-03`. This does not establish RBSE method equivalence or exact kit item identity.
- Candidate SPEC-075 was appended once after the six previous IDs to the XI Biology traceability, its consolidated mirror (kept byte-identical), and six-pack task index. Canonical crosswalk, runtime dashboard sourceItemIds, inventory and stock records were not changed.
- Uploaded catalogue record is OCR-only: material not specified, dimensions 150 × 150 mm, quantity one, PDF p.89 / printed p.84. Individual item detail page remains `NOT_VISUALLY_CHECKED_THIS_PASS`; historical uploaded hash is not NCERT byte authentication. No filter-grade/size-fit claim.
- Evidence/report: `docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_MUSLIN_CLOTH_2026_12_24.md`; row ledger: `data/catalogues/phase4_1_unlinked_item_followup_biology_muslin_cloth_2026_12_24.csv`; validator/test paths: `scripts/validate-phase4-1-biology-muslin-cloth-followup.mjs` and `scripts/tests/phase4-1-biology-muslin-cloth-followup.test.mjs`. Push/PR Source-data CI path filters and steps have been added. Exact code/test SHA `dd373d428e35e78a44412f40dfb2179a95d12b29` passed [Source-data Actions run #51510582957 — run #529](https://github.com/snchat78-svg/LabVerse/actions/runs/51510582957): Muslin validator PASS, focused regression tests **5/5 PASS**, full workflow **SUCCESS**, zero failed steps. Later main commits are documentation-only.
- Rights/safety: 2018 manual states ALL RIGHTS RESERVED and kit-only distribution. No reuse permission, physical stock, solvent handling approval, teacher/expert approval, asset or simulator output is claimed. Official PDF screenshot endpoint was unavailable; text-layer review only.
- **Resume:** first priority remains `RBSE-XII-BIO-BN-01` registered Biology-with-microscope source authentication. The official NCERT DEK specification list names the kit, but the actual original attachment bytes remain inaccessible in this pass. Keep both historic 59,620,970-byte/199-page hashes separate; no same runner retry, no tender mirrors, no reupload request. On a materially new authorized source yielding full bytes: verify byte count, SHA-256, page count and edition/cover/index; then inspect SPEC-007 PDF p.16 and SPEC-009 PDF p.18; keep the 10 mg/10 g boric-acid discrepancy unresolved pending authoritative corrigendum and qualified Botany review.
- If BN-01 remains blocked, continue only with the next distinct unlinked Phase 4.1 item after its official-source and task-substep audit. Do not repeat SPEC-033, SPEC-070, SPEC-077 or SPEC-075.
- Phase states: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---

## 2026-12-24 — Latest main handoff: Biology Toothpick candidate-only follow-up verified

- Completed Phase 4.1 evidence unit: `NCERT-BIO-WM-SPEC-077 — A Box of Toothpicks`, frozen unlinked-inventory row from 8-Dec. The official NCERT *Manual of Secondary Stage Biology Laboratory Kit* (2018), Exercise 5, printed p.4, names a toothpick for temporary animal-tissue slide preparation and describes cheek-cell collection for a squamous-epithelium slide. It supports only a preparation-step comparator for `RBSE-XI-BIO-SP-04`; it is not the slide/specimen or an RBSE method approval.
- SPEC-077 was appended once to the candidate-only field for SP-04 in the XI Biology traceability file, synchronized consolidated copy and six-pack task index. The original eleven IDs/order were preserved. The canonical practical-register crosswalk, dashboard `sourceItemIds`, operational inventory, stock, procurement and simulator data remain unchanged.
- Evidence/report: `docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_TOOTHPICKS_2026_12_24.md`; ledger: `data/catalogues/phase4_1_unlinked_item_followup_biology_toothpicks_2026_12_24.csv`; validator and five focused regression tests are wired into both push and pull-request Source-data CI.
- Source-data run [#51508937204 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/51508937204) verified exact code/test HEAD `c507e01f946dbb6c1f5ae565d540696ff5821260`: 101/101 job steps completed; Toothpicks validator PASS; focused tests **5/5 PASS, 0 failures**; reagent-reference audit PASS. Data implementation: [8b1844c](https://github.com/snchat78-svg/LabVerse/commit/8b1844c33c44c2ab8c9fc045a85a8b07f756f7dc); validator wording fix: [9ee345d](https://github.com/snchat78-svg/LabVerse/commit/9ee345db9fea3b1106da8c525483b3980c4f8d96); safety-test wording fix: [c507e01](https://github.com/snchat78-svg/LabVerse/commit/c507e01f946dbb6c1f5ae565d540696ff5821260).
- The registered with-microscope source is still not byte-authenticated. SPEC-077's detail page remains `NOT_VISUALLY_CHECKED_THIS_PASS`; uploaded item details are OCR-only. The official NCERT manual carries ALL RIGHTS RESERVED / kit-only distribution language; reuse permission is not established. No physical stock, learner sampling, consent/biosafety/teacher clearance, Biology-expert approval, original asset, 3D model, simulator action or scientific result is claimed.
- The latest docs-only main head when this handoff was written is `fbba74f48875e0f9268b86701cc52f8aa9f5b12e`. Its Source-data run [#51509113287](https://github.com/snchat78-svg/LabVerse/actions/runs/51509113287) and React app run [#51509113305](https://github.com/snchat78-svg/LabVerse/actions/runs/51509113305) were **IN_PROGRESS at last check**; do not treat them as passed until completed.
- **Next exact action (Priority 1):** authenticate the registered Biology-with-microscope original through a materially different authorized official NCERT/GeM route. Preserve both historical fingerprints separately, verify any new source variant's exact bytes/SHA-256 and edition, then inspect SPEC-007 (PDF p.16) and SPEC-009 (PDF p.18) for BN-01. Do not repeat the refused GeM runner route, use tender mirrors, merge historical hashes or request another upload. Keep the 10 mg vs 10 g boric-acid discrepancy and live pollen practical blocked pending authenticated source/erratum and qualified Botany review.
- If Priority 1 remains blocked, continue with the next distinct unlinked Phase 4.1 item only after a separate official-source evidence audit. Do not repeat completed SPEC-033, SPEC-070 or SPEC-077.

---

## 2026-12-23 — Phase 4.1 Biology Boiling Tube candidate-only follow-up: verified

- New evidence unit: NCERT-BIO-WM-SPEC-070 — Boiling Tube. The frozen 8-Dec stockroom reconciliation recorded no task candidate. Official NCERT Secondary Stage Biology Kit Manual (2018), Exercise 24, printed p.40, names a boiling tube in the same flower-bud/germinating-seed respiration practical; this is a task-scope comparator for RBSE-XI-BIO-BM-04 only.
- Appended SPEC-070 once to the existing candidate IDs for RBSE-XI-BIO-BM-04 in the XI Biology traceability CSV, its synchronized consolidated copy and the six-pack task index. Previous candidate IDs/order were preserved; no other task row changed.
- Source-data integrity run [#51320513977](https://github.com/snchat78-svg/LabVerse/actions/runs/51320513977) passed on exact final code/data HEAD `a6f48bcbcb9088c4675acc00f87f78b81aa51fc2`. The new validator passed and the focused Node regression suite passed **5/5 tests, 0 failures**; the existing source-data validators and final reagent-reference audit also passed.
- Evidence report: `docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_BOILING_TUBE_2026_12_23.md`; machine-readable ledger: `data/catalogues/phase4_1_unlinked_item_followup_biology_boiling_tube_2026_12_23.csv`; deterministic validator/test are wired into Source-data CI.
- No runtime `sourceItemIds`, dashboard inventory, stockroom operational links, canonical practical-register crosswalk, frozen 8-Dec snapshot, app UI, asset, method, safety, rights, physical stock or simulator state changed. SPEC-070 remains candidate-only / `NOT_PROMOTED`; its uploaded source variant is not byte-authenticated against NCERT. The NCERT manual carries ALL RIGHTS RESERVED; no reuse permission is established.
- The official manual PDF screenshot endpoint was unavailable; only its extracted text layer was reviewed. No NCERT artwork or copied source text was included.
- Phase states unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
- **Next exact action:** complete BN-01's registered Biology-with-microscope source authentication through a materially different authorized route; preserve both historic fingerprints, verify any new source variant independently, then inspect SPEC-007 (PDF p.16) and SPEC-009 (PDF p.18). Do not repeat the refused GeM runner path, use mirrors or request another upload.

---

---

## 2026-12-23 — Latest main handoff: Phase 4.1 Biology Test Tube Holder follow-up verified

- Final Source-data CI [#51314713282](https://github.com/snchat78-svg/LabVerse/actions/runs/51314713282): **SUCCESS on exact HEAD `e584aab509b3fd01472e46fb2b3fcccb7798d9e7`**, 97 steps. New Biology Test Tube Holder validator passed; focused tests **4/4 PASS, 0 failures**.
- New evidence/report: `docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_TEST_TUBE_HOLDER_2026_12_23.md`; ledger: `data/catalogues/phase4_1_unlinked_item_followup_biology_test_tube_holder_2026_12_23.csv`.
- SPEC-033 was appended as a partial, support-only candidate to four existing XI Biology tasks: ZM-01, ZM-02, ZN-01, ZN-02. Original candidate IDs/order preserved in the two synchronized XI traceability files and six-pack index. It remains **NOT_PROMOTED**.
- No inventory or runtime sourceItemIds, stockroom operational links, exact item IDs, source register, physical stock, asset or app code was changed. The 8-Dec historical unlinked snapshot remains unchanged. Dashboard integrity [#51314462734](https://github.com/snchat78-svg/LabVerse/actions/runs/51314462734) passed on the candidate-data commit.
- **Resume here:** Phase 4.1's SPEC-033 unit is complete. Phase 1.1 Biology-with-microscope source identity remains blocked; BN-01 SPEC-007 p.16 and SPEC-009 p.18 are still visually uninspected. The previous GeM runner probe refused its initial connection; do not repeat the same route.
- **Next exact action:** continue only on a materially different authorized source route that yields the complete registered with-microscope PDF, fingerprint and reconcile it, then inspect SPEC-007/009. If no such route is available, pick the next distinct unlinked inventory item with official source evidence and repeat the bounded candidate-only Phase 4.1 workflow. Do not promote SPEC-033 to a runtime item link without exact identity, method fit, physical stock, rights, safety and qualified Biology review.

## 2026-12-23 — Route-10 validation closeout and current app-check state

- The final route-ledger/validator/tests head `de9dd2b2c4170309b78c7fc2185dee0c577467e9` passed complete Source-data integrity [#51311262036](https://github.com/snchat78-svg/LabVerse/actions/runs/51311262036): **29 Biology-with-microscope source-recovery checks** and **16/16 focused Node tests**, 0 failures.
- Official GeM probe [#51310367527](https://github.com/snchat78-svg/LabVerse/actions/runs/51310367527): **5/5 Python tests passed**, but the real first GET `/all-bids` was refused with `[Errno 111] Connection refused`; no CSRF or POST, no bid ID, no attachment/PDF. Artifact 17653251069 is only a JSON failure report. Do not call this source recovery.
- Route `SSBK-2026-12-23-10` records the no-POST/no-bytes boundary; SPEC-007 p.16 and SPEC-009 p.18 stay visually unaudited. No candidate, task mapping, stock, reagent approval, app UI, 3D asset or simulator result changed.
- React app checks [#51311261442](https://github.com/snchat78-svg/LabVerse/actions/runs/51311261442) on the same tested code/data SHA `de9dd2b` were **IN_PROGRESS at last check**. Latest live `main` is documentation-only commits after that tested SHA. Do not report app CI as passed unless a completed success is visible.
- Phase states unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phase 5–6 NOT STARTED.
- **Next exact action:** do not repeat the runner route while GeM refuses connections. Continue only if a materially different authorized official GeM/NCERT route returns the complete attachment. Verify bid number and returned ID, calculate exact bytes/SHA-256 as a separate source variant, reconcile cover/index/version, then inspect SPEC-007 and SPEC-009. No mirror, guessed ID, merged historic hashes or repeat upload.
---

## 2026-12-23 — Latest main handoff: GeM request attempt completed; access still blocked

**Latest main source/code commit before this documentation update:** `8940439a4f1ba97df461bcde12096ff7de0f22a5`. See [official GeM probe workflow #51310367527](https://github.com/snchat78-svg/LabVerse/actions/runs/51310367527).

- Added `scripts/recover_official_gem_ssbk_attachment.py`, five Python provenance tests and `.github/workflows/labverse-gem-official-source-recovery.yml`.
- The workflow completed SUCCESS and its 5/5 tests passed, but actual GET `/all-bids` returned `URLError: [Errno 111] Connection refused`. No CSRF token or POST was sent, no bid response/internal ID/page/link/PDF was received. Artifact ID `17653251069` contains only a 611-byte JSON failure report. Do not interpret green CI as PDF recovery.
- Route `SSBK-2026-12-23-10` was added; the route ledger, strict validator and regression suite now protect this no-bytes/no-POST state. BN-01 remains active. SPEC-007 (PDF p.16 / printed p.11) and SPEC-009 (PDF p.18 / printed p.13) remain pending.
- Phase states do not change: 1.1 IN PROGRESS; 2 BLOCKED; 3 PARTIAL; 4 DONE; 4.1 IN PROGRESS; 5–6 NOT STARTED. No app screen, inventory, candidate link, stock, reagent, asset, simulator or scientific output changed.
- **Exact next action:** do not repeat the same runner/session request while GeM refuses the connection. Wait for a materially different authorized GeM/NCERT source route; verify full bid number and returned internal ID; capture complete bytes, exact size and SHA-256 as a separate variant; reconcile cover/index/version; only then inspect SPEC-007/009. No tender mirror, guessed ID, hash merge or repeat upload.

---

# LabVerse — Active Handoff

Repository: https://github.com/snchat78-svg/LabVerse  
Branch: main  
Live SHA is dynamic; always inspect the live main ref before resuming.

## 2026-12-23 — Biology-with-microscope source recovery recheck; BN-01 detail pages remain blocked

- Exact work remains **RBSE-XII-BIO-BN-01 — Percentage pollen-germination**. The two remaining detail checks are SPEC-007 (PDF p.16 / printed p.11) and SPEC-009 (PDF p.18 / printed p.13).
- New source-recovery report: `docs/PHASE_1_1_BIOLOGY_WITH_MICROSCOPE_SOURCE_RECOVERY_RECHECK_2026_12_23.md`; route ledger: `data/catalogues/biology_with_microscope_source_recovery_recheck_2026_12_23.csv`; strict validator and regression suite: `scripts/validate-biology-with-microscope-source-recovery-recheck.mjs` and `scripts/tests/biology-with-microscope-source-recovery-recheck.test.mjs`.
- Refreshed Library inventory has 11 PDFs but no registered SSBK source; current conversation and mounted directory expose no source binary. The two historic 59,620,970-byte/199-page uploads remain separate with SHA-256 `c88112e9013d37028091214dc5473eb81af6bf6cc54e71b266aee779826517d2` and `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb`.
- New retrieval lead only: tender indexes show a named 16.32 MB attachment `ssbk_with_microscope_2025-08-05-14-25-51_86314dd2325c4ac232b0ee8c2b920d97.pdf` on GeM bids GEM/2026/B/8080797 and GEM/2026/B/7876775. No bytes, exact file size, page count, hash or official GeM download URL were obtained. This is NOT an accepted source, not NCERT binary authentication and not a replacement for the registered file. Do not promote from tender-index metadata.
- SPEC-007 and SPEC-009 stay NOT_VISUALLY_CHECKED; the existing ten BN-01 candidate IDs and dashboard mapping are unchanged. No task candidate, asset, simulator, reagent approval or result was added.
- Base exact-head CI before this recheck: Source-data run #51271541756 SUCCESS on `00ca53f3d80cfe1028f213a7179f4a0505a660c4`; React app run #51271541803 was IN_PROGRESS at last check on that SHA. Older React run #51270978364 later completed SUCCESS on `71d1ffda1b21302ca3634358421149d1bafa8dc0`; that is not the current HEAD.
- Phase states unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
- **Next exact action:** retrieve the named attachment only from the official GeM bid page for GEM/2026/B/8080797 (or /7876775). If complete bytes are obtained, record the new candidate as a separate variant with exact byte count/SHA-256 and inspect its cover/index before any item-page review. Do not use a tender mirror as the source PDF, do not merge the two historic hashes, and do not ask for a repeat upload. Then inspect SPEC-007 p.16 and SPEC-009 p.18 only after source identity/version reconciliation.

---


## 2026-12-23 — BN-01 method-comparator exact-HEAD CI closeout

- Verified implementation/validator HEAD: `cd3826347ed1aea466bcbba4e0b2153cfc78de26`.
- Source-data integrity run [#51271080648](https://github.com/snchat78-svg/LabVerse/actions/runs/51271080648): **SUCCESS on exact HEAD**. New BN-01 method-comparator validator: **30 checks passed**; existing BN-01 candidate adjudication validator: **96 checks passed**. ZM-06/other existing source, crosswalk and inventory validations also completed within this run.
- Dashboard integrity run [#51270978228](https://github.com/snchat78-svg/LabVerse/actions/runs/51270978228): **SUCCESS** on implementation SHA `71d1ffda1b21302ca3634358421149d1bafa8dc0`. The following commit `cd382634` changed only the BN-01 validator assertions; dashboard data and app source were not changed.
- React app checks [#51270978364](https://github.com/snchat78-svg/LabVerse/actions/runs/51270978364) were **IN_PROGRESS at last check** on `71d1ffda`, with no failed steps recorded. Do not claim a React CI PASS from this run until it completes.
- All these checks establish repository/data integrity only. They do not approve an NCERT recipe, RBSE method, pollen sample, physical stock, live reagent handling, reuse rights, 3D asset or measured biological result.

---

# LabVerse — Active Handoff

Repository: https://github.com/snchat78-svg/LabVerse  
Branch: main  
Live SHA is dynamic; always inspect the live main ref before resuming.

## 2026-12-23 — Latest work and continuation point

### Baseline verified before this update
- Dashboard integrity [#51265939900](https://github.com/snchat78-svg/LabVerse/actions/runs/51265939900): SUCCESS on exact SHA `6a199e48a890d64f3885c33ac1ad599c03b9b1e8`.
- Scientific source-data [#51265940023](https://github.com/snchat78-svg/LabVerse/actions/runs/51265940023): SUCCESS on the same exact SHA. It passed ZM-06 candidate adjudication, BN-01 ten-candidate adjudication, Biology practical-register crosswalk and stockroom metadata audit.
- ZM-06 work already existed on main and is not to be repeated.

### Exact-head CI closeout
- Source-data integrity [#51271080648](https://github.com/snchat78-svg/LabVerse/actions/runs/51271080648): **SUCCESS** on exact SHA `cd3826347ed1aea466bcbba4e0b2153cfc78de26`; BN-01 method comparator passed 30 checks and existing BN-01 candidate validator passed 96 checks.
- Dashboard integrity [#51270978228](https://github.com/snchat78-svg/LabVerse/actions/runs/51270978228): SUCCESS on `71d1ffda`; subsequent `cd382634` commit changed only validator assertions, not app/dashboard payload.
- React app checks [#51270978364](https://github.com/snchat78-svg/LabVerse/actions/runs/51270978364): still IN_PROGRESS at last check on `71d1ffda`, no failed steps recorded. Recheck before claiming PASS.

### Current task
- **RBSE-XII-BIO-BN-01 — Percentage pollen-germination**, Botany Minor, register row 26, remains IN PROGRESS.
- Method comparator: [report](PHASE_4_1_BIOLOGY_BN01_POLLEN_GERMINATION_METHOD_COMPARATOR_2026_12_23.md), [CSV evidence](../data/catalogues/rbse_xii_biology_bn01_pollen_germination_method_comparator_2026_12_23.csv), [additional apparatus triage](../data/catalogues/rbse_xii_biology_bn01_additional_candidate_triage_2026_12_23.csv), [validator](../scripts/validate-rbse-xii-biology-botany-minor-bn01-method-comparator.mjs).
- The NCERT Class XII manual comparator says 10 mg boric acid/100 mL and 10 minutes; the distinct 2018 kit manual text says 10 g/100 mL and 20 minutes. Preserve the 1000x discrepancy. RBSE provides only the task title. No method is approved.
- Boric acid, calcium nitrate and sucrose reagent catalogue IDs exist, but they are recorded as not supplied with the kit, reference only and no live-use approval.
- Original ten BN-01 candidate IDs and the dashboard task read-model are unchanged. Five extra records remain in separate candidate triage; they are not linked to BN-01.
- The gap register now records the method conflict and reagent boundary. The source-data workflow has a dedicated method-comparator validator.

### Next exact work
1. Authenticate the existing Biology-with-microscope source via an already-authorised route and inspect SPEC-007 (PDF p.16) and SPEC-009 (PDF p.18); do not request a repeat upload or substitute another source.
2. Resolve 10 mg vs 10 g with authenticated source bytes/corrigendum and qualified Botany review.
3. Review SPEC-003/008/055/059/076 for detail, material fit, safety and actual stock before any task link.
4. Establish a traceable pollen species/sample, validated counting criteria and rights-approved reference observations before designing a real-result simulator.
5. After BN-01 closure, continue to **BN-02 — Pollen-tube development on flower stigma**, row 27.

### Phase states
Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

No dashboard payload or app source was changed in this documentary evidence unit; do not claim a new app build, 3D workbench, live experiment, physical stock or scientific result.

---

# LabVerse — Active Handoff

Repository: https://github.com/snchat78-svg/LabVerse  
Branch: main  
Live main SHA is dynamic; always inspect the current main ref before starting. Historical SHAs below are retained for audit trail.

## 2026-12-22 — ZM-04 exact-head verification and regression reconciliation

- Latest main evidence/reconciliation commit: `0b8833eb9e900eddaefd03393fe083a77c378f2e`.
- ZM-04 comparator work was introduced in [f31ed958](https://github.com/snchat78-svg/LabVerse/commit/f31ed95860fec32f4625f3f0d0a31b53630f3091); follow-up commits corrected the unlinked inventory set and reduced redundant task metadata: [fe0869e](https://github.com/snchat78-svg/LabVerse/commit/fe0869e300841cc03fc3f4dacea6d5c8bbd786de), [bbf222b](https://github.com/snchat78-svg/LabVerse/commit/bbf222b9773a2051c3e9a496faae31c913a1746b), [0b8833e](https://github.com/snchat78-svg/LabVerse/commit/0b8833eb9e900eddaefd03393fe083a77c378f2e).
- Source-data integrity [#447](https://github.com/snchat78-svg/LabVerse/actions/runs/50986174278): **SUCCESS on exact main SHA**. ZM-04 documentary candidate validator passed 141 checks; aggregate practical-register crosswalk passed (392 task-specific candidate references); stockroom metadata passed (515 records, 1,293 task-reference occurrences, 289 unique linked IDs, zero dangling references); unlinked reconciliation passed 44/44 (SPEC-051 now linked to ZM-04; 39 other rows remain unresolved in reviewed scope).
- Dashboard integrity [#355](https://github.com/snchat78-svg/LabVerse/actions/runs/50986174190): **SUCCESS on exact main SHA**.
- Dashboard browser smoke [#138](https://github.com/snchat78-svg/LabVerse/actions/runs/50985810863): **SUCCESS** on `fe0869e`; subsequent commits changed only validation scripts and the separate unlinked reconciliation CSV. The canonical dashboard inventory/data payload is unchanged after `fe0869e`.
- React App checks [#683](https://github.com/snchat78-svg/LabVerse/actions/runs/50985810802): **SUCCESS (31/31)** on `fe0869e`. TypeScript, production build, 120 KiB bundle budget, synthetic mobile cold-start/offline-resume, catalogue interactions, React Profiler, service-worker lifecycle, Playwright browser smoke, static dashboard parity and full stockroom coverage passed.
- The bundle budget had been 128 gzip bytes over on `f31ed958`; redundant ZM-04 explanatory fields were removed from the canonical dashboard task object (method evidence remains in the report/CSV). The four real support-only item links remain. Rebuild on `fe0869e` passed the unchanged 120 KiB budget; the budget itself was not raised.
- Current unlinked inventory reconciliation CSV now excludes SPEC-051 because it has a ZM-04 support-only task link. Both independent reconciliation validators and the metadata coverage audit now agree on 44 unlinked inventory items and 26 unlinked Biology items.

## 2026-12-22 — ZM-04 CI closeout

- Source-data integrity [#447](https://github.com/snchat78-svg/LabVerse/actions/runs/50986174278): **SUCCESS** on implementation main `0b8833eb9e900eddaefd03393fe083a77c378f2e`.
- Dashboard integrity [#355](https://github.com/snchat78-svg/LabVerse/actions/runs/50986174190): **SUCCESS** on the same exact implementation main.
- Dashboard browser smoke [#138](https://github.com/snchat78-svg/LabVerse/actions/runs/50985810863): **SUCCESS** on `fe0869e`; subsequent changes were validator/reconciliation/documentation-only; dashboard inventory payload stayed the same.
- React App checks [#683](https://github.com/snchat78-svg/LabVerse/actions/runs/50985810802): **SUCCESS (31/31)** on `fe0869e`. TypeScript, production build, 120 KiB worst-case path bundle budget, synthetic mobile cold-start/offline-resume, catalogue interactions, React Profiler diagnostics, service-worker lifecycle, Playwright app browser smoke, static dashboard parity and full item-level stockroom coverage passed.
- ZM-04 still has 14 support-only candidates, six open evidence gates and no RBSE method approval, physical stock, learner fixative handling, culture, live-observation claim, micrograph rights, asset or scientific/safety sign-off. No phase advances.
- Always inspect the live main ref before resuming.

## Latest completed work — ZM-04 comparator and biosafety boundary

- Report: [PHASE_4_1_BIOLOGY_ZM04_NCERT_METHOD_AND_BIOSAFETY_BOUNDARY_2026_12_22.md](PHASE_4_1_BIOLOGY_ZM04_NCERT_METHOD_AND_BIOSAFETY_BOUNDARY_2026_12_22.md).
- Machine-readable evidence: data/catalogues/rbse_xii_biology_zm04_water_observation_method_comparator_2026_12_22.csv.
- Compared two separate NCERT methods: Class XII Biology Manual Exercise 21 (about 1 L / one-litre cylinder) and the 2018 Secondary Stage Biology Kit Manual Exercise 56 (about 200 mL / 250 mL beaker). Both name FAA fixation before settling and slide observation. The observed material is fixed/preserved, not live/motile; a live-observation exercise needs a separate authorized method.
- RBSE uploaded register remains title-only and official-byte identity NOT_VERIFIED. Neither NCERT method is RBSE approval.
- Added four existing support-only items: SPEC-003 beaker; SPEC-008 measuring cylinder (max 100 mL; not a 1 L equivalent); SPEC-051 blotting paper; SPEC-063 watch glass. Original ten IDs preserved; total 14 support-only references. Six item details checked; eight queued.
- No FAA/formalin item exists in current reagent list; glacial acetic acid is separate and not a substitute. No culturing, unknown-sample handling, learner FAA handling, live-motility claim, micrograph asset or physical stock is approved.
- Totals expected: 515 records; 1,293 task references; 289 unique linked IDs; 392 Biology candidate references; zero dangling references. The work remains documentary; no model/3D runtime implemented.

## Historical next-task pointer (superseded 2026-12-23) — ZM-05

**RBSE-XII-BIO-ZM-05 — Turbidity of water samples**, practical-register row ordinal 24.

Read the existing ZM-05 candidate ledger, gap register and source report before making changes. Preserve its six IDs: SPEC-003, SPEC-008, SPEC-057, SPEC-063, SPEC-068 and SPEC-078. The catalogue does not establish a turbidimeter/nephelometer or certified standards. Do not treat a beaker or measuring cylinder as a turbidity instrument or invent a measurement method/standard.

## Other open blockers

- Physics ACT-B01 molten-wax cooling curve remains EXTERNAL_EVIDENCE_REQUIRED; IMPLEMENTATION_BLOCKED pending official RBSE source identity/detail, method/equipment, rights, qualified Physics and safety evidence. Do not reuse EXP-14 or invent readings.
- Physics KIT-052 remains PARTIAL_ANALOGUE, NOT_PROMOTED and zero task links; physical sample, tube fit, behaviour comparison, expert and safety evidence remain open.
- Biology ZN-01 exact microscope-kit original source remains blocked pending an authorised route. Preserve its existing relationships and do not retry failed aliases or substitute related manuals/reports.
- Do not repeat ZM-03 or ZM-04 evidence comparisons unless materially new sources arrive.

## Fixed phase states

| Phase | State |
|---|---|
| Phase 1.1 — source/equipment evidence | IN PROGRESS |
| Phase 2 — scientific source/data pipeline | BLOCKED |
| Phase 3 — app/offline/performance | PARTIAL |
| Phase 4 — bounded workspace navigation | DONE |
| Phase 4.1 — stockroom/equipment review | IN PROGRESS |
| Phase 5 — real 3D workbench | NOT STARTED |
| Phase 6 — advanced simulation/research | NOT STARTED |

## New-session resume protocol

1. Inspect live main SHA and exact-head Actions runs.
2. Read this file, PHASE_STATE.md, ROADMAP.md, NEXT_WORK_REGISTER_2026_11_10.md, WORK_LOG.md, the Android PWA field-acceptance checklist and PRODUCT_VISION_STOCKROOM_AND_3D_WORKBENCH.md.
3. Resume with the real-phone A1–A12 PWA field-acceptance checklist and five timing samples. Keep this gate open until actual Android observations are recorded; then follow the separately gated Queue126 / SPEC-151 source-recovery step.
4. Preserve candidate-only status until source/method fit, identity, rights, physical stock, expert and safety gates are supported.
5. Update roadmap, phase state, work log, next-work register and this handoff after each real work unit.

Passing code/CI does not establish physical stock, scientific approval, calibration, safety clearance or reuse permission.
