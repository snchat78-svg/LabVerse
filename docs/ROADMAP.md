## 2027-01-02 — Reduce initial and Research bundle impact of the shared workbench

- Removed the remaining synchronous App-side imports of the full scene geometry module. Physics saved-scene validation and inventory-drop projection now load the placement helper on demand; v1/v2 draft restoration awaits the helper only when the saved draft actually contains a registered Vernier instance.
- The shared 3D panel now loads its CSS presentation string as an independent lazy support module with the scene geometry rather than embedding that CSS in the task component bundle.
- Bundle accounting explicitly classifies `workbenchSceneGeometry` and `vernierWorkbenchStyles` as on-demand workbench support. Each support chunk has its own gzip ceiling and their combined size is charged to the one-task 3D route, not to the initial or Research Studio route where the shared scene is not loaded. The one-task path still includes the support total and largest ordinary shared chunk.
- Fixed two placement edge cases: adding mapped task items advances default positions only for actual registered models, and a dropped Vernier persists its final desk-clamped centre. Schema restore now explicitly rejects a missing geometry module before dereferencing it.
- **Current status:** the previous exact-head React build passed TypeScript but failed the original bundle ceilings (entry +89 bytes, Vernier task chunk +682 bytes, CSS +63 bytes; Research core path +2,653 bytes). These changes address those measured overages without raising limits. The new exact-head React build, geometry unit tests, 3D browser smoke, schema-v1 migration, mobile selection, parity and 515-row stockroom gate are pending.
- **Next exact work:** inspect the current PR CI. If any bundle or type gate remains red, fix the actual emitted path/chunk sizes; then require the entire React pipeline to pass before considering merge. Android native SIGTRAP evidence remains a separate gate.
## 2027-01-02 — Split on-demand 3D support from the app and Research load paths

- Moved App-side geometry validation to a lazy import used only when a saved modelled workbench is restored or an inventory item is dropped. The candidate draft migration now awaits its optional geometry dependency.
- Split the shared workbench presentation CSS into its own lazy JavaScript module, loaded with the scene-geometry chunk only when the Physics shared 3D scene mounts.
- Reworked `bundle-budget.mjs` so these explicitly named on-demand workbench support chunks are not charged to the initial or Research Studio route, but their complete combined gzip size is charged to the one-task 3D workbench path and each support chunk has an independent ceiling. No bundle limit was raised and no emitted chunk was omitted from the route that needs it.
- Corrected two instance-placement edge cases: task setup allocates a new default slot only for modelled objects, and an inventory drop persists the final clamped desk coordinate rather than its unclamped pointer coordinate.
- **Next exact work:** run the latest PR checks. Require the initial, Research Studio and one-task route budgets all to pass; then verify v1 migration, two-instance selection/jaw independence, drop projection, overlap rejection, real drag/rotation/reset, parity and 515/515 stockroom coverage. Do not merge while any critical gate remains red.
## 2027-01-02 — Fix first shared-scene TypeScript gate

- Exact PR merge-check run [#53300220283](https://github.com/snchat78-svg/LabVerse/actions/runs/53300220283) checked out the draft PR merge candidate and stopped at TypeScript before build/browser tests. The errors were missing declarations for the pure JavaScript geometry module, two obsolete single-object movement-bound constants, and nullable native DragEvent `dataTransfer` access.
- Added a same-basename `workbenchSceneGeometry.d.ts` with strict transform, desk, viewport, camera and ray-projection types; removed the unused old X/Z constants; guarded drag/drop transfer access before reading or setting its payload.
- No test was weakened and no scene behavior was removed. The exact new head must pass TypeScript first; production, geometry, browser, migration, parity and 515-row checks remain pending.
- **Next exact work:** inspect the new PR CI run. Fix any type/build/geometry issue, then execute one shared-canvas browser regression including two modelled instances, independent jaw/rotation, drop position, save/reload and legacy-v1 migration before marking this phase done.
## 2027-01-02 — Integrate one shared 3D desk with per-instance state

- Based on exact main checkpoint `a143eabd5d52e55251dd647fc97c667b02db60d2`. Shared scene work is isolated on `feat/shared-3d-workbench-scene-20270102` together with the Android native-crash evidence capture branch.
- Replaced per-instance Vernier canvases with one WebGL scene: one desk/grid is rendered once, each registered instrument contributes its own transformed geometry, jaw/sample dimension, selector, simulated reading and Notebook transfer.
- Inventory drops onto the scene use a screen-ray/desk-plane projection. The visible desk reserves an additional complete instrument slot and expands as instance rows grow; drop centres are clamped to the desk and rejected if rotated model footprints overlap.
- Candidate workbench draft schema is now v2. Each modelled instance stores its source ID, stable instance ID, illustrative X/Z/rotation and independent simulated jaw dimension. Existing v1 drafts are migrated on read to a safe default position and the old storage key remains readable. Unmodelled catalogue records retain null scene transforms and placeholder status.
- Added single-canvas mobile/desktop selection, independent jaw/readout checks, v1-to-v2 migration checks and a geometry unit-test gate. Geometry coordinates are illustrative and are not physical calibration dimensions; connectors and all 514 unmodelled catalogue items remain unsupported placeholders.
- **Current validation state:** feature-branch source and browser checks are pending in the pull-request CI. Do not merge to main until TypeScript, production build, scene-geometry test, real drag/rotate/reset smoke, persistence/migration, parity, and complete 515-row stockroom checks pass. Android emulator UI acceptance remains a separate gate.
- **Next exact work:** fix any exact-head type/build/test failures; inspect the shared canvas at mobile viewport; verify two/three instances fit on the same desk without overlap; then review API 36 tombstone evidence and merge only after all critical gates pass.
## 2027-01-02 — Add shared-scene placement geometry foundation

- Based on exact main checkpoint `0fe5c275931a7b02fef29ec73d32d7ded524c3f2` and the separate Android crash-evidence branch. Work is isolated on `feat/shared-3d-workbench-scene-20270102` while the exact-main Android emulator run completes.
- Added pure scene geometry for per-instance placement, rotated Vernier footprints, dynamic desk dimensions, overlap rejection and a camera-ray intersection from actual screen drop coordinates onto the illustrative bench plane.
- Added deterministic geometry tests and made them part of the React CI pipeline. Coordinates are explicitly illustrative scene units, not physical dimensions; this is a foundation, not yet the integrated single-canvas experience.
- **Next exact work:** connect the geometry contract to versioned per-instance bench save/restore and selection, then refactor the Vernier renderer to draw all registered instances on one desk and accept inventory drops at ray-projected coordinates. Keep all unmodelled catalogue items as placeholders.
## 2027-01-02 — Capture Android native crash and tombstone evidence

- Parent main SHA: `a143eabd5d52e55251dd647fc97c667b02db60d2`; diagnostic work is isolated on branch `fix/android-native-crash-evidence-20270102` so the in-flight main React browser-smoke and APK emulator runs are not cancelled.
- Prior API 36 emulator evidence showed a foreground LabVerse process ending with `Fatal signal 5 (SIGTRAP)`; the line used Android's shortened process name `om.labverse.app`, so the existing literal full-package crash-buffer check could miss it.
- Added DropBox native-crash and `SYSTEM_TOMBSTONE` capture, Android `ApplicationExitInfo`, a tombstone-directory listing, and a process-name-aware SIGTRAP detector. The Android workflow uploads all new evidence; packaging preflight tests require the paths and detector.
- This improves evidence collection and crash reporting only; it does not claim to fix the emulator renderer or establish a successful Android UI launch.
- **Next exact work:** validate shell syntax and Android packaging preflight on the next main integration; inspect the native trace/exit reason from the next API 36 emulator run, then isolate any WebView/graphics/native startup cause with evidence.
## 2027-01-02 — Re-measure the scene after browser auto-scroll

- Parent exact main SHA: `b7b817904ad5e8ccb5fd533abfe8beb0eace0aef`.
- React run [#53297099392](https://github.com/snchat78-svg/LabVerse/actions/runs/53297099392) passed TypeScript, production build, bundle, mobile diagnostics and the reusable asset contract. Browser smoke confirmed the intended DOM hit target was the Vernier scene wrapper, then timed out waiting for the pointer-down counter at `app/tests/smoke.mjs:134`.
- The smoke had measured the scene wrapper before clicking the Move object control located below the canvas. Playwright can scroll that control into view, making the saved viewport coordinates stale. Re-measure the wrapper after the mode click and again after the Rotate view click before issuing real mouse events. Keep both pointer-down/move and object/camera transform assertions strict.
- This is a browser-test coordinate correction; it does not claim that object dragging has passed. The next exact-head smoke must pass drag, bounded movement, rotation, camera independence and reset before the shared scene-instance persistence work is accepted.
## 2027-01-02 — Diagnose the exact 3D pointer hit path

- Parent exact main SHA: `0be5ee186c8ebbde9121d0d438a4f45f657ab37b`.
- The previous native window-listener revision still timed out on the object-X browser assertion in React run [#53246693121](https://github.com/snchat78-svg/LabVerse/actions/runs/53246693121), while its TypeScript, production build, bundle and source-data checks passed.
- Moved initial pointer recognition to the window capture phase and added per-instance pointer-down/move diagnostics to the Vernier scene. The listener first verifies that the event target is inside the intended scene wrapper, then tracks the same pointer through window capture; mode and movement bounds are unchanged.
- Strengthened the browser smoke to inspect the real DOM hit target at the exact drag coordinate and separately require pointer-down and pointer-move events before requiring the rendered object transform to change. This is diagnostic evidence, not a relaxed assertion.
- Android run [#53246693113](https://github.com/snchat78-svg/LabVerse/actions/runs/53246693113) still fails the emulator UI smoke after building and uploading the debug APK; fix that separately after the React interaction path is understood.
- **Next exact work:** inspect the specific failed hit-target/down/move assertion on this revision. Once real drag, rotation, camera independence and reset pass, implement scene v2 per-instance position/rotation persistence and placement selection.
## 2027-01-02 — Route Vernier gestures through a dedicated scene input surface

- Parent exact main SHA: `a9111837ff146082f55247d562f14cbf7850481a`.
- The previous scene-wrapper handler revision passed TypeScript and the production build, but exact-head browser smoke [#53235844344](https://github.com/snchat78-svg/LabVerse/actions/runs/53235844344) still timed out at `app/tests/smoke.mjs:129`: a real Playwright mouse drag did not change `data-object-x`. The 3D drag interaction therefore remains unaccepted.
- Replaced React-bubbled wrapper gestures and pointer capture with a dedicated wrapper input surface: the WebGL canvas remains rendered but does not intercept hit testing; pointer-down begins on the wrapper; window-level pointer-move/up/cancel tracking keeps an active drag alive outside the viewport. Wheel zoom remains non-passive and cancellable. Camera orbit and object movement continue to use the same independent modes and existing model bounds.
- No browser assertion was weakened. Exact-head React smoke must prove the real mouse drag changes object position, rotation remains independent from camera orbit, and reset restores the object.
- Android run [#53235844321](https://github.com/snchat78-svg/LabVerse/actions/runs/53235844321) built and verified the debug APK identity, archive and SHA-256, but emulator UI hierarchy capture failed despite foreground activity; the installable APK artifact exists, but emulator screen acceptance remains blocked.
- **Next exact work:** validate this input-surface revision first. If real drag passes, proceed to the roadmap's reusable scene-instance layer with stable source/instance identity, placement coordinates, per-instance transforms, model bounds/pivots and selection. Keep the 514 unmodelled catalogue rows as placeholders; do not infer connectors or physical behaviours.
## 2027-01-02 — Type pointer and wheel handlers to the scene wrapper

- Parent commit: `62a7fe4f5e58d002fea97af2eb814bdd9ed04ba3`.
- Exact-head TypeScript check for the single-wrapper pointer-capture revision reported two handler target mismatches: the pointer-move and wheel callbacks were still typed for `HTMLCanvasElement` after event ownership moved to `HTMLDivElement`.
- Updated the two callback generic targets to `HTMLDivElement`. No pointer math, movement bounds, render logic or tests were weakened.
- **Next exact work:** rerun TypeScript, production build and real browser drag smoke before marking object movement as accepted.

## 2027-01-02 — Keep one scene wrapper as the pointer-capture surface

- Parent commit: `9ca10ea2306dbf9d8e2d700cd2d5202795c379a1`.
- Final JSX review caught an unintended nested `.vernier-3d-canvas-wrap` left by moving event ownership from the canvas. Consolidated the pointer handlers onto the original scene wrapper so the canvas, loading/error overlay and full rendered viewport share one pointer-capture surface without nested duplicate layout containers.
- **Next exact work:** verify JSX/typecheck/build and re-run the pointer movement regression; don't advance shared-scene placement until the Vernier move gesture passes.

## 2027-01-02 — Fix pointer capture for Vernier object dragging

- Parent exact main SHA: `e87da347eb47159760bac7266ac410f67d822c3f`.
- Exact-head React run [#53234760535](https://github.com/snchat78-svg/LabVerse/actions/runs/53234760535) passed TypeScript, production build and bundle gates, PWA/offline checks, the 515-row asset contract and preceding checks; the newly added object-move browser assertion timed out at `app/tests/smoke.mjs:129`. This is a real unverified interaction; do not mark object dragging as accepted from the prior unit contract alone.
- Reworked pointer ownership so the full 3D scene wrapper (not the nested WebGL canvas) captures the pointer. The wrapper now owns down/move/up/cancel/wheel events, preserving the existing camera-vs-object mode logic. The interactive region explicitly uses `touch-action:none` so mobile browser panning does not cancel a deliberate apparatus drag; the surrounding page remains scrollable.
- The same browser smoke still drives a real Playwright mouse drag across the canvas and requires the object position to change inside X/Z bounds before it checks rotation, camera independence and reset. No feature test has been weakened or replaced with a synthetic DOM event.
- **Next exact work:** rerun React smoke and parity on this fix. If the drag now passes, proceed to the shared scene-instance layer: tap/drop placement coordinates, stable source/instance IDs, per-model bounds/pivots and selection. Keep unsupported catalogue rows as placeholders and do not infer connections. Android emulator UI evidence remains a separate gate.

## 2027-01-02 — Constrain the rotated model to a larger square workbench

- Parent commit: `e1ee00620ca71559531798d62264bfeacd17a8dc`.
- Expanded the procedural Vernier scene's tabletop/grid to a square 6.8 × 6.8 illustrative workbench so the complete model can be rotated on its vertical axis without the tabletop ending at the previous narrow depth.
- Centralised X/Z object movement limits at ±0.30 and ±0.20 illustrative model units. Browser smoke now asserts that pointer movement changes object coordinates and remains inside both bounds. These are scene-placement limits, not calibrated physical dimensions.
- Kept transform controls limited to the one registered Vernier asset; the other 514 catalogue records remain placeholders and apparatus connectors remain unsupported.
- **Next exact work:** validate the updated tabletop, object move/rotate controls and bundle budget on the exact new main SHA; then proceed to the reusable multi-asset scene-instance layer.

## 2027-01-02 — Use native keyboard input for the 3D rotation regression

- Parent commit: `5b428b1e3a74ff50a4d81d02b87e355e37d633f6`.
- Corrected the browser smoke test for the 3D object-rotation range control to use nine real `ArrowRight` key presses from its initial zero-degree position, rather than assigning a DOM value and manually dispatching events. This exercises the same accessible keyboard path a learner can use and keeps the `.mjs` test file valid JavaScript.
- The underlying 3D transform implementation, descriptor permissions, camera/object separation and reset behavior are unchanged.
- **Next exact work:** run the complete exact-head React pipeline; inspect the WebGL transform smoke, static↔React parity and 515-row stockroom coverage, then separately inspect Android APK/emulator evidence.

## 2027-01-02 — Phase 5.1: independent Vernier object movement and rotation

- Parent exact main SHA: `b978c0f30f97a4aec0ff776a72e6060efea08293`; the preceding mobile parity selector fix is committed and exact-head verification was triggered.
- Implemented object-space transforms in the original WebGL Vernier scene. The workbench table stays fixed while the instrument and sample vertices translate together on a bounded X/Z plane and rotate around the model pivot. Surface normals rotate with the model; the live jaw/readout calculation remains driven by the existing sample-dimension state.
- Added separate `Rotate view` and `Move object` pointer modes, an explicit object-rotation slider and a Reset object control. Camera orbit is independent of instrument movement/rotation.
- Updated the asset descriptor for only `NCERT-PHY-KIT-003`: transforms declare `move` and `rotate`; scale and connectors remain unsupported. Other 514 catalogue entries stay placeholders. No inferred connectors, new apparatus models, scientific actions, calibration claims or physical results were added.
- Extended asset-contract and browser smoke tests for transform permission, object-plane movement, object rotation, camera/object separation and reset.
- **Scope boundary:** this is a single-model object-manipulation slice, not yet the shared stockroom-to-scene workspace. Inventory drop still creates bench entries; generic 3D placement and apparatus connectors are not implemented.
- **Next exact work:** run exact-head TypeScript/build/bundle/3D-contract/browser-smoke/parity/515-row stockroom checks. Then implement a reusable scene-instance layer so supported stockroom assets can be placed at tap/drop coordinates with stable instance IDs and per-asset placement bounds. Add connector snapping only after two independently modelled assets define reciprocal, source-supported ports. Keep the Android emulator UI-render gate separate.

## 2027-01-02 — Align mobile parity with the registered Vernier 3D Add action

- Baseline `main` SHA: `0ec363dfef0d40e5bd8c0296b07e81a11365cc1d`. Reviewed the actual current implementation, not only the older handoff note.
- The reusable asset contract and its 515-row catalogue audit are present. Exactly one row is registered as an original procedural 3D model (`NCERT-PHY-KIT-003`, Vernier caliper); the other 514 rows remain explicit placeholders. The Vernier descriptor has no object transforms or connectors yet, so camera orbit is not represented as object movement and no apparatus connection is inferred.
- Exact-head React workflow [#53096185197](https://github.com/snchat78-svg/LabVerse/actions/runs/53096185197): TypeScript, generated subject data, Research Studio and expected-range audits, production build, existing bundle ceilings, offline/PWA and other pre-browser checks passed. The 3D asset-contract check passed; React browser smoke passed 100 groups. Static-to-React parity then failed at `app/tests/parity.mjs:339` because its Android-sized touch path still required the retired generic button label instead of the supported Vernier-specific `Add Vernier Caliper 3D model to workbench` action. Complete stockroom coverage was skipped by workflow dependency and is not marked PASS.
- Updated only that stale touch-path locator to accept the generic candidate action or the registered Vernier-specific 3D action, matching the existing keyboard/browser smoke contract. No app behaviour, catalogue data, scientific calculation, model geometry or safety status changed.
- Exact-head Android workflow [#53096185179](https://github.com/snchat78-svg/LabVerse/actions/runs/53096185179): the debug APK assembled; package identity, archive integrity and SHA-256 verification passed; artifact upload succeeded. The emulator booted and the launcher activity was started, but Android UI hierarchy capture failed. Diagnostics also show repeated ADB connection failures and Android system-service/meminfo timeouts. This is **not** a verified successful LabVerse UI render and is not treated as a clean emulator pass.
- Phase gates remain unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phase 5 STARTED with one illustrative procedural Vernier model only; multi-subject 3D workbench acceptance NOT MET; Phase 6 NOT STARTED.
- **Next exact work:** rerun exact-head React checks; require parity and all 515 stockroom entries/cabinet memberships to pass. Inspect the uploaded Android emulator evidence (screenshot, UI dump command/status, WebView status, activity, crash buffer and logcat) before changing emulator configuration. Only after the verification baseline is green, implement the Phase 5 scene interaction in dependency order: stockroom tap/drag placement into a scene, stable per-instance transforms constrained by model metadata, selected-object controls distinct from camera controls, then reciprocal connector-port compatibility. Register new Physics/Chemistry/Biology models only when model provenance, scale, anchors and compatibility are supported; do not infer a connection or scientific result from a catalogue row.

---

## 2027-01-01 — Schema-v6 migration smoke now checks durable state and fixture identity

- Main before this work: `5b8147631decba3b6fa15d6596d74ed14c395451`. Test-only implementation chain: [`a0ac2b2`](https://github.com/snchat78-svg/LabVerse/commit/a0ac2b23edcf16dc70a47b9e188fb7da1633ec0d), tightened by [`3607aac`](https://github.com/snchat78-svg/LabVerse/commit/3607aac0af3e71bc0976b6de76355767fe03812e); current code/test HEAD is `3607aac0af3e71bc0976b6de76355767fe03812e`.
- Reproduced React failure: exact prior-main run [#949](https://github.com/snchat78-svg/LabVerse/actions/runs/53087788931) passed typecheck, canonical subject data, Research Studio quality/report and expected-range audits, production build/bundle budget, and preceding PWA/profile checks; browser smoke failed waiting 30 seconds for the transient text “Older Research Studio draft restored” at `app/tests/smoke.mjs:2781`. Static↔React parity and complete stockroom coverage were skipped.
- Cause verified in `app/src/App.tsx`: successful import sets the migration status, then the dirty-draft effect immediately autosaves the migrated schema-v7 envelope and changes the visible status to “saved”. The smoke test was waiting for a transient banner rather than the durable result.
- Updated only `app/tests/smoke.mjs`: schema-v6 fixture now uses a unique synthetic source-reference marker; the smoke waits for the persisted schema-v7 envelope with that marker or an explicit rejection, then asserts both schema version and marker so a previous v5 draft cannot create a false pass. Existing assertions continue checking blank validation workspace, candidate reset, and exact preservation of original raw paired observations. No app parser/runtime, scientific dataset, methods, formula, evidence or safety state changed.
- Current exact-code-head React run [#951](https://github.com/snchat78-svg/LabVerse/actions/runs/53088810557), `head_sha=3607aac0af3e71bc0976b6de76355767fe03812e`: IN PROGRESS when recorded. Steps 1–10 passed (including TypeScript, canonical subject data, Research Studio paired-data/report checks and expected-range source audits); Chromium installation was in progress. Browser smoke, parity and complete stockroom coverage have not yet run and are NOT PASS.
- Current exact-code-head Android run [#43](https://github.com/snchat78-svg/LabVerse/actions/runs/53088810544), the same `head_sha`: IN PROGRESS at Android SDK setup; APK build, checksum and emulator evidence are not yet verified.
- Superseded Android run [#41](https://github.com/snchat78-svg/LabVerse/actions/runs/53087651791) was cancelled before emulator smoke, but its APK artifact `LabVerse-Android-debug-41` (artifact ID `18381065969`) had uploaded. The archive was downloaded and checked: ZIP integrity passed; archive SHA-256 `09fbafba9c9d6b428c17c7a486dca7dc2cbb4dd24a2373223ab73454bfd1b0b2`; APK SHA-256 `3e6b7a4a8d56e2143e94c7a454d83327f72dc7a980be4a52cf93634800361aea`; metadata confirms package `com.labverse.app`, version `1.0`, target SDK 36. This is a verified debug APK artifact, not a successful emulator launch.
- Latest source-data workflow [#870](https://github.com/snchat78-svg/LabVerse/actions/runs/53087788946) SUCCESS on its exact prior documentation HEAD `5b8147631decba3b6fa15d6596d74ed14c395451`; no source-data run was produced for test-only HEAD `3607aac`, so do not present #870 as exact-head verification for the current code commit.
- Phase state unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phase 5 STARTED (single illustrative procedural Vernier 3D slice only; general multi-subject workbench acceptance NOT MET); Phase 6 NOT STARTED.
- Open gates: complete current-head React smoke, static dashboard parity and 515-item stockroom coverage; Android emulator must render LabVerse with stable process, subject-bearing UI hierarchy and clean crash evidence; real-phone Hindi PWA A1–A12 plus five manual timings; Phase 1.1 source/method provenance, rights and hazard review. Phase 2 remains BLOCKED.
- **Next exact work:** finish and inspect React run #951 on its exact SHA; if smoke passes, require static↔React parity and all-item stockroom coverage. Separately inspect run #43's uploaded APK and emulator evidence, comparing screenshot/UI tree/crash buffer with run #40 before making any emulator-profile change. Keep physical-device acceptance separate.
## 2026-12-31 — Mobile touch and keyboard smoke recognize the Vernier 3D launch action

- Parent exact main SHA: `4ea7f3edce5ae3b852a7e88dd087106ee6bbabf8`.
- React run [#52970015604](https://github.com/snchat78-svg/LabVerse/actions/runs/52970015604) passed all pre-browser gates and advanced through mapped WebGL mount, workbench clear, stopwatch drag/copy/remove, saved-workbench persistence and the standalone simulated Vernier-to-Notebook path. It then timed out in the Android-sized touch test at `app/tests/smoke.mjs:2887`, because the touch selector and keyboard assertion still expected the old generic `Add selected item as candidate placeholder` label.
- Updated both touch and keyboard smoke locators to accept the existing generic candidate action or the supported Vernier-specific `Add Vernier Caliper 3D model to workbench` action. The touch assertions remain: one selected source item, stable source ID, local save, mobile analysis sheet closes and add-copy generates unique instance IDs. Keyboard focus and Enter activation remain asserted.
- No application behaviour, notebook persistence, formulas, source evidence or bundle budgets changed.
- **Next exact work:** rerun the complete React browser smoke through touch and keyboard cases, then require dashboard parity and full stockroom tests. Verify the Android `swangle` / Vulkan-off run's actual app screenshot, subject-bearing UI hierarchy and crash buffer before Phase 3 changes.

---

## 2026-12-31 — Browser smoke treats Clear workbench as optional when already empty

- Parent exact main SHA: `fb9e79623f56fde4957d0ddfe817b32d305e031d`.
- React run [#52969123332](https://github.com/snchat78-svg/LabVerse/actions/runs/52969123332) passed bundle budgets, PWA offline, service-worker lifecycle, mobile cold-start, mobile interactions and render diagnostics. Browser smoke then failed at `app/tests/smoke.mjs:148`: after the now-correct empty-bench drag/copy/remove sequence, the test unconditionally clicked `.clear-bench`, which is not rendered when there are zero items.
- Updated the local-save smoke path to click Clear only if the control exists. The save action remains the same, and subsequent localStorage assertions still require schema v1, Physics subject, exactly one Vernier source item, the stable source ID, and offline-draft recovery.
- No app behavior, save semantics, 3D functionality or scientific values changed.
- **Next exact work:** rerun browser smoke through WebGL renderer readiness, jaw slider calculation, SIMULATED notebook transfer and local reload; then require parity and stockroom coverage. Confirm the new Android swangle/Vulkan-off run before changing Phase 3 status.

---

## 2026-12-31 — Browser smoke count baselines corrected after separating WebGL and drag tests

- Parent exact main SHA: `8a5969fec0fdf7a2cfd6efa68f78a36d9199d54b`.
- Final test-file review found two count assertions that were accidentally shifted when the generic drag fixture was changed to start from an empty bench. Corrected the mapped-task initial state back to **2** linked catalogue objects (Vernier + Beam balance), and the final remove assertion to **0** objects after the stopwatch instances are removed.
- The mapped scene readiness check, explicit clear/unmount, empty-bench drag sequence and standalone jaw/Notebook transfer test remain unchanged. Expected generic drag/copy counts are now **1 → 2 → 1 → 0**.
- Android workflow on this parent changes the emulator to `-gpu swangle -feature -Vulkan` and uploads the WebView/activity/UI diagnostic files; source-data/React/Android exact-head checks must be read from the next push before marking a gate complete.
- **Next exact work:** run React browser smoke and all later parity/stockroom steps; verify Android WebView no longer SIGTRAPs and that the screenshot/UI tree actually show LabVerse subject navigation.

---

## 2026-12-31 — Vernier browser fixture baseline corrected; Android WebView renderer investigated

- Baseline exact `main` SHA: `d3e4d1943df14c20f50fedff33b9f5e4e89485eb`.
- React browser smoke [#52967003638](https://github.com/snchat78-svg/LabVerse/actions/runs/52967003638) still failed the legacy stopwatch count after the new WebGL mapped model was added. The mapped workbench initially contains two task-linked records; the smoke now explicitly verifies the mapped Vernier WebGL renderer reaches `ready`, clears the bench, and then tests generic drag/drop from the **empty** bench. Expected item counts are now correctly `1 → 2 → 1 → 0`; duplicate prevention and unique instance IDs remain asserted. The saved-Vernier locator accepts the new supported 3D action label while retaining the same saved-draft assertions.
- Android run [#52966091404](https://github.com/snchat78-svg/LabVerse/actions/runs/52966091404), APK artifact `LabVerse-Android-debug-36` (ID `18329924528`), built and uploaded the package, installed `com.labverse.app`, and foregrounded `MainActivity` with PID 2445. It did **not** render LabVerse. Screenshot shows Android splash only. Crash buffer and logcat identify native `SIGTRAP` in Google WebView's `AwContents.<init>` during `CapacitorWebView` construction; this occurs before the React/PWA application renders. It is not a source-data, Vernier formula or React browser failure.
- Switched CI emulator graphics from deprecated `swiftshader_indirect` to currently supported `swangle` (SwiftShader + ANGLE) and added `-feature -Vulkan` for the Chromium/WebView smoke profile. The API 36 emulator remains on TCG with the 1200-second boot timeout. Updated the Android packaging regression test to retain these settings and to require WebView, Activity-top, UI status and UI-dump-command diagnostics in the uploaded artifact.
- Strengthened `app/scripts/android-emulator-smoke.sh`: if a UI hierarchy is captured but does not expose LabVerse subject navigation, the run now fails instead of treating an unrelated/splash screen as a successful app render.
- No app WebView code, Android manifest, scientific content or 3D logic changed in this checkpoint. This is an evidence-led CI graphics/verification adjustment; the new rendering backend must still prove successful launch.
- **Phase state:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phase 5 STARTED (single Vernier procedural 3D instrument; general workbench acceptance NOT MET); Phase 6 NOT STARTED.
- **Next exact work:** rerun React browser smoke on the corrected empty-bench baseline and prove WebGL readiness, jaw movement, calculated reading and SIMULATED Notebook transfer; complete parity and stockroom coverage. Rerun Android on the new GPU profile and require a real LabVerse subject screen, stable foreground process, screenshot, subject-bearing UI hierarchy and clean crash buffer. Keep physical-device acceptance separate.

---

## 2026-12-31 — Browser smoke separates mapped WebGL mount from drag/drop regression

- Parent exact main SHA: `85e9512226811dc43eb5a33873fd96e796869860`.
- React run [#52967003638](https://github.com/snchat78-svg/LabVerse/actions/runs/52967003638) passed unchanged bundle ceilings, PWA offline, service-worker lifecycle and synthetic mobile/profile diagnostics, then the browser smoke failed on the legacy stopwatch drag count at `app/tests/smoke.mjs:114` (actual 2, expected 3).
- The task-mapped Physics workbench now automatically mounts the Vernier WebGL canvas. The existing drag test then targets the parent bench; WebGL canvas pointer capture can intercept the test's synthetic drag. The smoke sequence now first waits for the mapped Vernier renderer's explicit `ready` state, clears the bench (and asserts it is empty), then runs the original stopwatch drag/duplicate/copy/remove tests on an unoccupied bench. The separate standalone WebGL jaw/readout/Notebook transfer test remains intact later in the smoke suite.
- No application runtime, pointer handler, drag/drop semantics, item records, formulas, source evidence or bundle ceilings changed.
- **Next exact work:** rerun React browser smoke and verify the mapped-model render, standalone jaw movement, direct reading calculation and explicitly SIMULATED local notebook record. Then require static↔React parity and 515/515 item/cabinet checks; reverify source-data and Android separately.

---

## 2026-12-31 — Browser drag regression targets the explicit bench drop strip

- Parent exact main SHA: `3965f353b63f030459c87a869415359f41ef42db`.
- React run [#52966091511](https://github.com/snchat78-svg/LabVerse/actions/runs/52966091511) passed bundle, PWA offline, service-worker lifecycle and performance diagnostics, then failed the smoke assertion after the stopwatch drag did not add a third bench item. The test dropped at the geometric centre of the entire `.bench-panel`; that panel now contains an interactive WebGL canvas.
- Updated `app/tests/smoke.mjs` to drop the same inventory item onto the explicit `.bench-drop-hint` strip inside the panel. The application still handles the drop at its existing parent `onDrop`; expected item count, source identity, and duplicate-prevention assertions remain unchanged.
- This isolates the drag/drop test from pointer interaction with the embedded 3D canvas without disabling canvas rotation or changing the supported 3D scene.
- **Next exact work:** rerun browser smoke; verify WebGL readiness, jaw live-readout and simulated notebook transfer, then static↔React parity and full stockroom coverage. Confirm source-data and Android exact-head results separately.

---

## 2026-12-31 — Offline workbench regression selector updated for the real Vernier launch action

- Parent exact main SHA: `e38d0a0d57cb77fe83428ae098035ecab8959450`.
- React run [#52965546005](https://github.com/snchat78-svg/LabVerse/actions/runs/52965546005) passed TypeScript, subject data, Research Studio gates, production build and the unchanged bundle budget. Its offline PWA regression check failed because it still required the old generic button text `Add selected item as candidate placeholder`. The test selects the Physics Vernier Caliper stockroom item (NCERT-PHY-KIT-003), whose new correct action is `Add Vernier Caliper 3D model to workbench`.
- Updated `app/tests/pwa-offline.mjs` to accept either the generic placeholder action or the new Vernier-specific 3D action. All following persistence assertions remain strict: the same subject, source item ID, single entry, stable instance ID and offline restoration must still pass.
- No application functionality, data, scientific formula, source evidence or bundle limits changed in this test-only correction.
- **Next exact work:** run PWA offline, then browser smoke, static dashboard parity and complete stockroom coverage on the exact new SHA. Android emulator run remains separate and must finish install/foreground/screenshot/UI hierarchy/crash checks before Phase 3 changes.

---

## 2026-12-31 — Vernier math core moved into task/calculator chunk family

- Parent exact main SHA: `ffdaaada28ae4456c6fa3bc428488ff17c94958b`.
- React run [#52965195825](https://github.com/snchat78-svg/LabVerse/actions/runs/52965195825) cleared the CSS ceiling (11,221/11,264 gzip) and moved the 3D Activity under the existing task/activity chunk cap (6,653/8,192 gzip). The common task and Analysis/Notebook route ceilings passed. The single remaining budget failure was Research Studio core path at 123,057 / 122,880 gzip bytes because the pre-existing Vernier math module was now a shared chunk (809 gzip bytes).
- Moved the existing formula module unchanged from `app/src/vernierCaliper.ts` to `app/src/VernierCaliperCoreCalculator.ts`, and updated both the existing manual-input Vernier calculator and the new 3D activity to import that same core. The generated chunk name now belongs to the already-budgeted Calculator family. No formulas were copied, removed, or altered; no bundle ceilings were raised.
- **Next exact work:** rerun bundle budget and all React smoke tests on the next exact main SHA. Confirm the 3D model's WebGL renderer, jaw movement and explicitly simulated Notebook record; confirm 149 source-data checks. Keep Android/WebView field proof open.

---

## 2026-12-31 — Vernier 3D activity isolated to a task-scoped bundle

- Parent exact main SHA: 627ebb56146ab02ec2f4605dea2469b00fe9fdd2.
- React run [#52964718124](https://github.com/snchat78-svg/LabVerse/actions/runs/52964718124) failed at the existing production bundle-budget gate before browser smoke. The new 3D chunk was classified as shared because its generated filename did not match the budget's existing task Activity/Calculator pattern: 5,272 gzip bytes vs the existing 4,096-byte shared cap. The new global CSS also increased aggregate stylesheet gzip to 12,195 bytes vs the unchanged 11 KiB cap. Worst-case route ceilings were exceeded. These were real regressions; do not raise the limits.
- Moving the model module to \`VernierCaliperWorkbenchActivity.tsx\` makes Vite's lazy chunk match the existing Activity classification and the 8 KiB task/activity ceiling. Its styles are moved into the lazy component's own scoped style element so the main global CSS budget remains unchanged and Physics-only styling is fetched with the component.
- The existing 4 KiB shared cap, 120 KiB common route cap, and 11 KiB CSS cap remain unchanged.
- Shader newline correction from the previous checkpoint remains in place. No catalogue evidence, instrument dimensions, source permissions, calibration assumptions or safety gates changed.
- **Next exact work:** verify the renamed Activity chunk classification, all unchanged bundle ceilings, WebGL shader readiness and jaw-to-reading-to-SIMULATED-notebook browser path. Then verify source-data/Android on exact main SHA and handset WebView performance.
 
---

## 2026-12-31 — WebGL shader source separators corrected before full smoke completion

- Parent exact main SHA: `98ae11d417a0fc6b259d595acfa832098e08cc6f`; React run [#52964718124](https://github.com/snchat78-svg/LabVerse/actions/runs/52964718124), Source-data run [#52964718058](https://github.com/snchat78-svg/LabVerse/actions/runs/52964718058), and Android run [#52964718098](https://github.com/snchat78-svg/LabVerse/actions/runs/52964718098) were triggered on that exact SHA.
- During source read-back, the two procedural WebGL shader source arrays were found using a literal backslash-n separator. Corrected both to actual newline separators so GLSL receives normal line breaks. This is a renderer-compile fix; no apparatus geometry, reading formula, model scope or notebook evidence wording changed.
- The React workflow was still in Chromium setup and had not reported a failure at the time this correction was made. The initial run is superseded by the new exact-head workflow after this small fix.
- **Next exact work:** verify shader compilation and 3D renderer readiness in the browser smoke, then verify 3D jaw movement, direct-Vernier live reading and SIMULATED notebook transfer; inspect downstream parity, stockroom, bundle and source-data results. Android 3D/WebView smoke and device performance remain open.

---

## 2026-12-31 — First real interactive 3D apparatus slice: Vernier caliper

- Baseline exact main SHA: 38cb5777d6d5dcb40f190615456067b7f9bb6ef0.
- User screenshots confirmed the current notebook stores calculator-entered Vernier readings while the Virtual Experiment Lab still explicitly labels all bench items as candidate placeholders. The prior calculator was intentionally data-entry/calculation-only; the general 3D workbench had not started.
- Added app/src/VernierCaliperWorkbench.tsx: an original, dependency-free WebGL model linked to inventory item NCERT-PHY-KIT-003. The scene includes a beam, fixed and sliding jaws, main and vernier marks, carriage/lock, depth-rod representation, a virtual cylindrical sample and workbench surface. Camera drag/zoom/reset and a touch-friendly jaw slider are provided.
- The live jaw setting is converted to MSR and coincident-division values, then passed through the existing calculateVernierReading() logic (1 mm / 10 divisions / 0.1 mm example). Recording sends an explicitly labelled SIMULATED OBSERVATION to the existing Physics Observation Notebook practical link RBSE-XI-PHY-EXP-01; transfer navigates to Scientific Analysis so the local save can be seen.
- Integrated the model into the Physics Virtual Experiment Lab. A new Physics workbench can start empty and offers a Vernier 3D launch action; selecting the existing Vernier stockroom item also adds its original 3D model. Other items retain candidate-placeholder status.
- Added docs/PHASE_5_VERNIER_CALIPER_PROCEDURAL_3D_STARTER_2026_12_31.md to record asset identity, implementation scope and uncompleted acceptance.
- Evidence boundaries: the model is original procedural geometry and illustrative, not a dimensionally verified drawing or third-party asset. The 0–40 mm control span is a demo interval, not a claimed real-device range; 1 mm/10 divisions is the existing calculation example; zero error is assumed zero. No physical measurement/calibration, current stock, approved method, scientific validation or Physics/Chemistry/Biology full 3D workbench is claimed.
- Phase state: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phase 5 STARTED (Vernier single-instrument 3D starter only; general acceptance NOT MET); Phase 6 NOT STARTED.
- Next exact work: run exact-head React browser smoke, static↔React parity, 515-item stockroom coverage, bundle budget and 149-step source-data gate; fix any reproduced issues. Then verify actual WebGL and jaw interaction on Android Chrome/WebView, test the notebook SIMULATED label, collect A1–A12 and five manual timings, and implement the reusable asset/action contract before adding the next instrument. Keep source, rights, hazard and expert-review gates unchanged.

---

## 2026-12-31 — Android TCG emulator boot window extended with a regression guard

- Baseline exact `main` SHA: `4e51521f747d95bd0c1ecfd042d272d91ec788c8`.
- Exact-head React run [#52958944374](https://github.com/snchat78-svg/LabVerse/actions/runs/52958944374): **SUCCESS, 32/32 steps**.
- Exact-head source-data run [#52958944331](https://github.com/snchat78-svg/LabVerse/actions/runs/52958944331): **SUCCESS, 149/149 steps**.
- Exact-head PWA deployment [#52959610930](https://github.com/snchat78-svg/LabVerse/actions/runs/52959610930): **SUCCESS, 18/18 steps**.
- Exact-head Android run [#52958944375](https://github.com/snchat78-svg/LabVerse/actions/runs/52958944375): TypeScript, production web assets, Capacitor sync, Gradle APK assembly, identity/archive/SHA verification and pre-emulator artifact upload passed. Artifact `LabVerse-Android-debug-30` (ID `18327082854`) contains package `com.labverse.app`, version `1.0`, target SDK 36; APK SHA-256 `a3f448202f86ba626c231dc03830b12170099b531a2fc82926214b3a4e241ee8`. At last inspection the emulator action had remained in its boot step for approximately 600 seconds; no emulator install/render/screenshot/hierarchy/crash-buffer result is claimed.
- Official `reactivecircus/android-emulator-runner@v2` declares a default emulator boot timeout of **600 seconds** and supports `emulator-boot-timeout` in seconds. An earlier LabVerse run (#9, recorded in this roadmap) reached emulator boot in approximately **772 seconds**. The current TCG path therefore had a demonstrated risk of timing out before the same runner could become ready.
- Changed `.github/workflows/labverse-android-apk.yml` to set `emulator-boot-timeout: 1200` (20 minutes), leaving the job timeout at 45 minutes and preserving `ANDROID_I_WANT_MY_TCG: "yes"`. Added an assertion in `app/tests/android-build-config.mjs` so the longer timeout cannot silently disappear. No APK contents, learner app logic, PWA, scientific data, source classifications, methods, hazards, rights, or 3D/runtime behavior changed.
- **Phase state:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phase 5 real 3D scene/assets NOT STARTED; Phase 6 scientific simulation runtime NOT STARTED. Keep physical-device A1–A12 and five manual timing samples open.
- **Next exact work:** run the corrected Android workflow on the new exact SHA; require emulator boot, APK install, foreground activity/PID, screenshot, UI hierarchy and crash-buffer check. Preserve emulator smoke as PARTIAL if any of those fail. Source recovery remains gated on a materially new authorized route delivering complete Biology-with-microscope bytes; do not repeat the refused GeM route or substitute a mirror.

---

## 2026-12-31 — Schema-v4 test fixture isolation corrected after exact failure diagnosis

- Baseline exact `main` SHA: `3a9f8289150be052a54e85669f173ff4d1d25cb6`.
- Source-data run [#52958290406](https://github.com/snchat78-svg/LabVerse/actions/runs/52958290406): exact-head SUCCESS, **149/149 steps PASS**.
- React run [#52958290482](https://github.com/snchat78-svg/LabVerse/actions/runs/52958290482): failed at `app/tests/smoke.mjs:2682`. The import rejection reason was `schema-v4 discovery dataset has invalid fields, provenance, units, or X–Y pairs`.
- Root cause confirmed in test code: `legacyV3Draft` was a shallow spread of `storedDraft.draft`; deleting the v3-missing X/Y definition fields mutated the shared nested `storedDraft.draft.dataset`. The subsequent v4 fixture therefore lacked definitions that are required by schema v4. The parser correctly permits those missing definition fields only for schema v3.
- Corrected `app/tests/smoke.mjs`: v3 fixture now clones its nested dataset independently before deleting the v3-only missing fields. Added explicit schema-v4 assertions that both historical X/Y definitions survive import. The schema parser and scientific validation rules were not loosened or changed.
- Android run [#52958290384](https://github.com/snchat78-svg/LabVerse/actions/runs/52958290384) still requires final exact-head verification; do not infer emulator success from APK build steps.
- **Phase state:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phase 5 real 3D scene/assets NOT STARTED; Phase 6 scientific runtime NOT STARTED.
- **Next exact work:** rerun React browser smoke, dashboard parity and complete stockroom coverage on the corrected fixture. Reverify source-data and Android on the new exact main SHA; Android remains separate until a full emulator evidence pass. Preserve source, rights, hazard and expert-review gates.

---

## 2026-12-31 — Research Studio schema-v4 import rejection now reports the failing validation stage

- Baseline exact `main` SHA: `93c58af5069a8c144626ec2b08fddbde6aa93c88`.
- Exact-head Source-data run [#52955171740](https://github.com/snchat78-svg/LabVerse/actions/runs/52955171740): **149/149 steps PASS**.
- Exact-head React run [#52955171663](https://github.com/snchat78-svg/LabVerse/actions/runs/52955171663): typecheck, data integrity, Research Studio quality/report gates, production build/bundle budget, mobile diagnostics, service-worker lifecycle and earlier steps passed; browser smoke failed at `app/tests/smoke.mjs:2682`. The new UI diagnostic confirmed schema-v4 was actually rejected, not merely delayed in local persistence. Static-dashboard parity and full item-level stockroom checks were skipped downstream.
- Exact-head Android run [#52955171695](https://github.com/snchat78-svg/LabVerse/actions/runs/52955171695): TypeScript, production web build, wrapper/PWA preflight, Capacitor sync, Gradle APK assembly, APK identity/archive/SHA checks and artifact upload passed. The API 36 emulator smoke gate failed because `sys.boot_completed` did not become `1` during the script's boot poll. No Android app-render or emulator-smoke PASS is claimed.
- Updated `app/src/App.tsx`: envelope import validation now reports which validation stage rejects a file (envelope, required protocol fields, safety/repeats, discovery dataset, or independent-validation section); the import status displays that reason. This is diagnostic/error-feedback work only: schema rules, imported data, scientific catalogues, methods, hazard gates and 3D/runtime behavior are unchanged.
- **Phase state:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phase 5 real 3D scene/assets NOT STARTED; Phase 6 scientific simulation runtime NOT STARTED. Preserve all source, rights, hazard and expert-review gates.
- **Next exact work:** rerun React smoke on this checkpoint and read the schema-v4 validation reason. Fix only the demonstrated compatibility defect while keeping strict v4 migration assertions; then require browser smoke, static-dashboard parity and complete item-level stockroom coverage. Separately investigate the API 36 emulator boot failure from its uploaded evidence before advancing Phase 3. Reverify source-data on the new exact `main` SHA.

---

## 2026-12-31 — Schema-v4 import smoke failure narrowed to UI restore vs local persistence

- Source-data run [#52911123093](https://github.com/snchat78-svg/LabVerse/actions/runs/52911123093), exact `main` SHA `8fd3052c87349f81829def97ec5a8fec8d00c959`, completed SUCCESS; all **143 Validate/Test steps** passed.
- React run [#52911123097](https://github.com/snchat78-svg/LabVerse/actions/runs/52911123097), same exact SHA, passed mobile diagnostic/Profiler, service-worker lifecycle and preceding checks, then timed out in the schema-v4 Research Studio migration assertion at `app/tests/smoke.mjs:2672`. The v3 import had passed immediately before it. Added a direct UI-state diagnostic before the persisted-storage wait: the test now distinguishes an import rejection from a state-restoration/persistence delay and asserts the visible imported source reference. No application behavior or migration rules changed in this diagnostic step.
- Android run [#52910303276](https://github.com/snchat78-svg/LabVerse/actions/runs/52910303276) on code/test SHA `abd69f0048e998540c5b5434ec5e2fce0adad4c7` failed the API 36 emulator boot gate: ADB repeatedly reported `device offline`, then the emulator boot timed out. APK build, package, archive and SHA checks had passed and the emulator evidence artifact uploaded. This is an emulator infrastructure/boot failure; it does not validate an app launch. Keep Phase 3 PARTIAL.
- No scientific source data, equipment mappings, method records, rights, hazard decisions, 3D assets or simulation code changed.

**Phase state:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phase 5 real 3D scene/assets NOT STARTED; Phase 6 scientific runtime NOT STARTED. Preserve existing source/rights/hazard and expert-review gates.

**Next exact work:** run the updated React browser smoke at the new exact main SHA. Use its UI-state diagnostic to determine whether schema-v4 is rejected or merely not persisted, then fix only the demonstrated cause and require all downstream parity/stockroom checks. Source-data remains passing at the prior SHA but must be reverified after any new main update. Android needs a separate emulator boot/runtime investigation before Phase 3 advances.

---

## 2026-12-31 — Source recovery evidence references

CI run [#52910919905](https://github.com/snchat78-svg/LabVerse/actions/runs/52910919905) passed 28 checks and failed only because the five pre-existing recovery references below were not present in both roadmap documents. No source bytes were recovered and no route or source status was changed. The next valid step remains a materially new authorized source route, not a repeated refused request or a secondary mirror.

**Phase state:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---

## 2026-12-31 — BN-02 to BN-05 Botany minor traceability paths checked and linked

- Source-data run [#52910810673](https://github.com/snchat78-svg/LabVerse/actions/runs/52910810673), exact head `aa9ecc88d902d79333e9a4d4717ed7f31049e994`, cleared the earlier ZM-04, ZM-05, ZM-06, BN-01 candidate and BN-01 method-comparator stages, then failed the BN-02 candidate validator only because its ledger and validator were absent from both Phase State and Roadmap. This checkpoint adds the exact BN-02 links.
- To avoid repeating the same sequential documentation-only failure at the next Botany-minor tasks, inspected the existing BN-03, BN-04 and BN-05 validators. Each has the same explicit predicate: both docs must include its own existing candidate ledger CSV and validator script. Those six exact paths are linked together below. No CSV rows or candidate status/role were edited.
- BN-02 source/task gate remains documentary; the validator records ten existing possible-role candidates and two uninspected detail pages. This does not approve a pollen-tube method, sample, reagent or live practical.
- React run [#52910810675](https://github.com/snchat78-svg/LabVerse/actions/runs/52910810675), exact head `aa9ecc88d902d79333e9a4d4717ed7f31049e994`, was in progress at last inspection; no final smoke/parity/stockroom result is yet claimed.
- Android APK validation remains PARTIAL. The older exact code/test-head run [#52910303276](https://github.com/snchat78-svg/LabVerse/actions/runs/52910303276) was still on emulator smoke at the last check; the inspected earlier artifact screenshot showed the Android splash/logo rather than LabVerse UI, and logs recorded a native SIGTRAP in the app process with system-service ANRs. Do not claim rendered-app or emulator-smoke success.

**Phase state:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED by source/method provenance, rights and hazard/expert review; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; real Phase 5 3D scene/assets NOT STARTED; Phase 6 scientific runtime NOT STARTED. Real-phone A1–A12 and five manual timing samples remain open.

**Next exact work:** verify source-data and React CI on the newest exact main SHA. Continue from the first remaining source-data validator failure; retain uninspected Botany detail pages and open source, rights and expert-review gates. Complete React browser smoke, parity and full stockroom coverage. For Android, resolve why the API 36 WebView launch remains at splash/ends in SIGTRAP and capture a valid hierarchy or documented platform-supported alternative before advancing Phase 3.

---

## 2026-12-31 — BN-01 method-comparator handoff links added

- Source-data run [#52910680984](https://github.com/snchat78-svg/LabVerse/actions/runs/52910680984), exact head `0074184aca00f4ac9525b145f2ca68078c663c77`, passed the ZM-04, ZM-05, ZM-06 and BN-01 main candidate-adjudication stages, then reached the separate BN-01 method-comparator validator. That validator passed 29 checks and failed only its traceability predicate requiring three handoff paths in both PHASE_STATE and ROADMAP. This checkpoint links those existing paths; no candidate decisions, reagent records, task IDs, quantities or method approvals are changed.
- **Source-recovery references:** `data/catalogues/biology_with_microscope_source_recovery_recheck_2026_12_23.csv`; `scripts/validate-biology-with-microscope-source-recovery-recheck.mjs`; `scripts/recover_official_gem_ssbk_attachment.py`; `scripts/tests/test_recover_official_gem_ssbk_attachment.py`; `.github/workflows/labverse-gem-official-source-recovery.yml`.

**Botany minor follow-on candidate ledgers (BN-02 to BN-05):** 
- [BN-02 ledger](../data/catalogues/rbse_xii_biology_botany_minor_bn02_candidate_adjudication_2026_12_03.csv) · [validator](../scripts/validate-rbse-xii-biology-botany-minor-bn02-candidate-adjudication.mjs)
- [BN-03 ledger](../data/catalogues/rbse_xii_biology_botany_minor_bn03_candidate_adjudication_2026_12_03.csv) · [validator](../scripts/validate-rbse-xii-biology-botany-minor-bn03-candidate-adjudication.mjs)
- [BN-04 ledger](../data/catalogues/rbse_xii_biology_botany_minor_bn04_candidate_adjudication_2026_12_03.csv) · [validator](../scripts/validate-rbse-xii-biology-botany-minor-bn04-candidate-adjudication.mjs)
- [BN-05 ledger](../data/catalogues/rbse_xii_biology_botany_minor_bn05_candidate_adjudication_2026_12_03.csv) · [validator](../scripts/validate-rbse-xii-biology-botany-minor-bn05-candidate-adjudication.mjs).

**BN-01 method-comparator handoff:** [method-comparator CSV](../data/catalogues/rbse_xii_biology_bn01_pollen_germination_method_comparator_2026_12_23.csv), [additional-candidate triage CSV](../data/catalogues/rbse_xii_biology_bn01_additional_candidate_triage_2026_12_23.csv), and [documentary validator](../scripts/validate-rbse-xii-biology-botany-minor-bn01-method-comparator.mjs). Reagents in the evidence register remain references only and not approved live-use supplies; candidate additions remain unpromoted and unlinked.
- React run [#52910680924](https://github.com/snchat78-svg/LabVerse/actions/runs/52910680924), exact head `0074184aca00f4ac9525b145f2ca68078c663c77`, remained in progress at last inspection, before browser smoke, parity and stockroom coverage. Android build was not re-triggered by this documentation-only commit; the exact code/test-head run [#52910303276](https://github.com/snchat78-svg/LabVerse/actions/runs/52910303276) was still running emulator smoke at last inspection. Do not treat either run as PASS.

**Phase state:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED by source/method provenance, rights and hazard/expert review; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; actual Phase 5 3D scene/assets NOT STARTED; Phase 6 scientific runtime NOT STARTED. Real-phone A1–A12 and five manual timing samples remain unverified.

**Next exact work:** verify the source-data workflow after these three BN-01 handoff links, and complete the exact-head React smoke/parity/stockroom gates. Continue only from the first remaining failed validator step; preserve BN-01's uninspected evidence pages, rights and expert-review blockers. Android remains open until a full LabVerse screen renders and stable process, hierarchy and crash evidence are available. Do not imply reagent availability, safe live-use approval, RBSE method approval or actual 3D simulation.

---

## 2026-12-31 — BN-01 candidate adjudication traceability link added

- The latest source-data run [#52910534661](https://github.com/snchat78-svg/LabVerse/actions/runs/52910534661), exact head `3aff05992e552e26d4cc200a940344a315215861`, passed the corrected ZM-04 links, the ZM-05 comparator gate, and the ZM-06 SPM documentary validation (**105 checks PASS**). It next failed only the BN-01 predicate requiring both PHASE_STATE and ROADMAP to name the existing BN-01 candidate ledger and validator. This checkpoint adds those exact evidence links; no candidate IDs, task relationships, source/method classifications, detail-audit states or approval fields are changed.
- BN-01 source scope remains documentary only: ten existing candidate rows, two item detail pages still uninspected, source identity/rights not cleared, and subject-expert review still required. No pollen-germination procedure or result is implied.
- React run [#52910534679](https://github.com/snchat78-svg/LabVerse/actions/runs/52910534679), exact head `3aff05992e552e26d4cc200a940344a315215861`, remained in progress at last inspection; browser smoke, parity and full stockroom coverage are not yet reported.
- The earlier code/test-head React run [#52910303312](https://github.com/snchat78-svg/LabVerse/actions/runs/52910303312) and Android APK run [#52910303276](https://github.com/snchat78-svg/LabVerse/actions/runs/52910303276) target `abd69f0048e998540c5b5434ec5e2fce0adad4c7`; both remained in progress during the last inspection. The Android build had passed TypeScript, web build, wrapper/PWA checks, Capacitor sync, APK assembly, package/archive/SHA verification and artifact upload before emulator smoke. Do not treat this older SHA as current-main validation.
- **BN-01 traceability:** [candidate adjudication ledger](../data/catalogues/rbse_xii_biology_botany_minor_bn01_candidate_adjudication_2026_12_03.csv) · [documentary validator](../scripts/validate-rbse-xii-biology-botany-minor-bn01-candidate-adjudication.mjs).

**Phase state:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED by unresolved source/method provenance, resource-specific rights and hazard/expert-review gates; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; actual Phase 5 3D scene/assets NOT STARTED; Phase 6 scientific runtime NOT STARTED. Real-phone A1–A12 and five manual timing samples remain open.

**Next exact work:** verify source-data and React runs on the newest exact main SHA. Continue from the first remaining failed source-data validator step only; preserve the two uninspected BN-01 detail pages and all rights/expert-review blockers. React must finish the unique legacy import smoke tests, browser smoke, static-dashboard parity and item-level stockroom checks. Android remains PARTIAL until a real LabVerse screen renders, the foreground process remains stable and hierarchy/crash evidence is valid. Do not skip gates to begin Phase 2 or claim actual 3D runtime.

---

## 2026-12-31 — ZM-04 traceability gate cleared; ZM-05 comparator link and new verification evidence

- New exact-main checkpoint [`abd69f0`](https://github.com/snchat78-svg/LabVerse/commit/abd69f0048e998540c5b5434ec5e2fce0adad4c7) includes the corrected schema-v3/v4/v5 smoke-test import sentinels and ZM-04 ledger/validator references.
- On this SHA, source-data run [#52910303321](https://github.com/snchat78-svg/LabVerse/actions/runs/52910303321) passed the previously missing ZM-04 link check and proceeded to ZM-05. It now fails only the next ZM-05 predicate, which requires the method-comparator CSV to be named in both PHASE_STATE and ROADMAP. The source-backed comparator already exists at [`data/catalogues/rbse_xii_biology_zm05_water_turbidity_method_comparator_2026_12_23.csv`](../data/catalogues/rbse_xii_biology_zm05_water_turbidity_method_comparator_2026_12_23.csv); this follow-up adds its explicit traceability links. The comparator distinguishes the two NCERT source editions and each method alternative; it does not establish RBSE approval, NTU instrumentation, a learner procedure or an experimental result.
- React run [#52910303312](https://github.com/snchat78-svg/LabVerse/actions/runs/52910303312) remained in progress at last inspection, before the browser smoke, parity and complete stockroom steps. Its final result is not yet claimed.
- Android run [#52910303276](https://github.com/snchat78-svg/LabVerse/actions/runs/52910303276) remained in Gradle APK assembly at last inspection; no APK or emulator pass is claimed for this SHA.
- Separately inspected the emulator evidence artifact from [Android run #52901802433](https://github.com/snchat78-svg/LabVerse/actions/runs/52901802433), application/test SHA `fdcaa0082849f969f408d8341bd35a7c1c694d9d`: the screenshot shows only the Android splash/logo, although `MainActivity` is top-resumed (PID 3044). Captured crash buffer/logcat record a native `SIGTRAP` in the LabVerse process plus system/keyboard/Google Play Services ANRs; UI hierarchy was not captured. This is evidence of an incomplete app startup on the CI emulator, not proof that the web UI rendered or that the installed APK is healthy. Preserve Phase 3 as PARTIAL; investigate the WebView/main-process crash and instrumentation capture on a later bounded task.
- No Biology candidate data or method records were edited in this link-only repair.

**Phase state:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED pending source/method provenance, resource rights and hazard gates; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; actual Phase 5 3D scene/assets NOT STARTED; Phase 6 scientific runtime NOT STARTED. Physical-device A1–A12 and five manual timing samples remain open.

**Next exact work:** re-run React and Android verification on the newest main SHA after this documentation-only ZM-05 traceability repair. React must pass the distinct v3/v4/v5 import waits and all downstream browser/parity/stockroom checks. Source-data must progress beyond ZM-05 after this explicit CSV link, with each newly exposed traceability predicate repaired only from files that already exist. Android requires a rendered app screen, stable foreground process, usable UI hierarchy or a justified alternative, and clean crash evidence before Phase 3 can advance. Do not promote ZM-05 candidate roles or start Phase 2/3D execution without the documented source and safety gates.

---

## 2026-12-31 — Legacy Research Studio import waits and ZM-04 traceability links corrected

**Baseline:** live `main` before this change was `7e2127a828e03446ac68371e388136e7b09e3578`.

- Exact-head React run [#52901802380](https://github.com/snchat78-svg/LabVerse/actions/runs/52901802380) on `fdcaa0082849f969f408d8341bd35a7c1c694d9d` passed all React checks. On the next main checkpoint, [#52901851100](https://github.com/snchat78-svg/LabVerse/actions/runs/52901851100) failed at `app/tests/smoke.mjs:2651`: the schema-v3 import wait predicate accepted any schema-v7 draft with the same question. The preceding schema-v2 import had already stored that question as schema v7, so the wait could finish before the v3 import replaced it. The v3/v4/v5 waits now require distinct source-reference sentinels, and assertions explicitly verify imported references and unverified provenance. No application migration logic or scientific validation rule changed.
- Exact-head source-data run [#52901851115](https://github.com/snchat78-svg/LabVerse/actions/runs/52901851115) failed only the ZM-04 predicate `Phase State and Roadmap link ledger and validator`; 140 other checks in that validator passed. Its predicate requires both `docs/PHASE_STATE.md` and `docs/ROADMAP.md` to name the canonical ledger and validator script. Those four references were absent. Both documents now link the ledger and documentary validator. No Biology candidate rows, item relationships, task mappings, methods, or approvals changed.
- Android run [#52901802433](https://github.com/snchat78-svg/LabVerse/actions/runs/52901802433) on `fdcaa0082849f969f408d8341bd35a7c1c694d9d` built the debug APK and passed package/ZIP/SHA checks. The API 36 emulator eventually reported `sys.boot_completed=1`; the app was foregrounded and a screenshot was captured, but accessibility hierarchy capture failed. The log also records startup ANRs for the emulator input method and Google Play Services and meminfo dump timeouts. Emulator smoke remains PARTIAL; artifact presence is not a smoke PASS.
- **ZM-04 traceability:** [candidate adjudication ledger](../data/catalogues/rbse_xii_biology_zoology_major_zm04_candidate_adjudication_2026_12_03.csv) and [documentary validator](../scripts/validate-rbse-xii-biology-zoology-major4-candidate-adjudication.mjs).

**ZM-05 method-comparator evidence:** [source-version and method-variant CSV](../data/catalogues/rbse_xii_biology_zm05_water_turbidity_method_comparator_2026_12_23.csv) · [method boundary note](PHASE_4_1_BIOLOGY_ZM05_TURBIDITY_METHOD_COMPARATOR_2026_12_23.md) · [candidate adjudication validator](../scripts/validate-rbse-xii-biology-zoology-major5-candidate-adjudication.mjs).

**BN-01 method-comparator handoff:** [comparator CSV](../data/catalogues/rbse_xii_biology_bn01_pollen_germination_method_comparator_2026_12_23.csv) · [additional-candidate triage CSV](../data/catalogues/rbse_xii_biology_bn01_additional_candidate_triage_2026_12_23.csv) · [validator](../scripts/validate-rbse-xii-biology-botany-minor-bn01-method-comparator.mjs).

**BN-01 candidate adjudication:** [existing candidate ledger](../data/catalogues/rbse_xii_biology_botany_minor_bn01_candidate_adjudication_2026_12_03.csv) · [documentary validator](../scripts/validate-rbse-xii-biology-botany-minor-bn01-candidate-adjudication.mjs).

**ZM-04 traceability references:** [candidate adjudication ledger](../data/catalogues/rbse_xii_biology_zoology_major_zm04_candidate_adjudication_2026_12_03.csv) · [documentary validator](../scripts/validate-rbse-xii-biology-zoology-major4-candidate-adjudication.mjs).

**Phase state:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED by method/source provenance, rights and hazard gates; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; real Phase 5 3D scene/assets NOT STARTED; Phase 6 scientific runtime NOT STARTED. Real-phone A1–A12 and five manual timing samples remain unrecorded.

**Next exact work:** verify React, source-data and Android workflows on the new exact `main` SHA. Require schema-v3/v4/v5 import assertions and downstream React parity/stockroom checks to pass; require the ZM-04 ledger/validator link predicate and all subsequent source-data validators to pass; inspect the new emulator artifact and preserve the hierarchy failure as open unless reproducible evidence supports a safe remedy. Do not start Phase 2 execution or declare Phase 5 3D complete by bypassing gates.

---

## 2026-12-31 — Research Studio schema-v6 smoke assertion corrected; exact-head rerun pending

**Implementation/test commit:** [fdcaa00](https://github.com/snchat78-svg/LabVerse/commit/fdcaa0082849f969f408d8341bd35a7c1c694d9d) (parent: `d850fa6b901464de089c806b4d9b292bf41f9a4c`).

- Rechecked live `main`, all four continuity documents and canonical `docs/PRODUCT_VISION_STOCKROOM_AND_3D_WORKBENCH.md`. The previous authoritative task was exact-head React/APK verification and inspection of reproduced CI failures before any Phase 1.1 source recovery or Phase 5 3D work.
- Exact-main React run [#52718897466](https://github.com/snchat78-svg/LabVerse/actions/runs/52718897466), head `d850fa6b901464de089c806b4d9b292bf41f9a4c`, passed through service-worker lifecycle and failed in `app/tests/smoke.mjs:2708`. The assertion searched for “Older research draft restored”, but the actual UI copy is “Older Research Studio draft restored.” The schema-v6 import parser already accepts v6 and migrates it to v7; the smoke test's text locator omitted the word “Studio”. Corrected the exact locator to match the existing user-visible copy. No migration implementation, stored data or assertion coverage was removed.
- Exact-main source-data run [#52718897400](https://github.com/snchat78-svg/LabVerse/actions/runs/52718897400), same head, failed only the Class XII Biology Zoology Major ZM-04 check “Phase State and Roadmap link ledger and validator”; 140 other ZM-04 integrity assertions passed and all preceding candidate adjudication validators shown in the log passed. This is a documentation/ledger consistency gate; no item mapping or candidate promotion was made. It remains open for targeted inspection and repair against the validator's exact required ledger entries.
- Android run [#52718762758](https://github.com/snchat78-svg/LabVerse/actions/runs/52718762758), application/test head `039d2d89e35e32f4847ba7892f19dfbf3cd7057e`, built and installed `com.labverse.app`, confirmed foreground Activity/process and captured a screenshot. It failed only because `uiautomator dump` did not produce a pullable accessibility hierarchy. The uploaded APK artifact is `LabVerse-Android-debug-25` (ID `18227556717`, archive SHA-256 `e532b77574c088dc0cf7d1b33bb09a005ae38c92314894cad8d1ec62500e98e2`); emulator evidence artifact is `LabVerse-Android-emulator-smoke-25` (ID `18227454079`, archive SHA-256 `796c61c483752694f1b7fe5683e414e6b7321e4fc54eaee68495bc27c44c0d9a`). Artifact presence is not a full emulator smoke PASS. Inspect the uploaded UI-dump command output, screenshot, WebView diagnostics and crash buffer before choosing a safe fallback or deciding the UI tree is unsupported by this image.
- Source-data failure is not evidence that scientific source records changed. Preserve exact/possible/no-equivalent decisions, one-to-many links, Chemistry alternatives and Biology spotting groups. No item IDs, methods, quantities, concentrations, hazards, approvals, physical stock, source evidence, scientific results or 3D assets were invented or altered.

**Phase state:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phase 5 real 3D scene/assets NOT STARTED; Phase 6 scientific runtime NOT STARTED. Real-phone A1–A12 and five manual timing samples remain unrecorded. Phase 2 remains blocked by method/source provenance, rights and hazard gates.

**Next exact work:** verify the new React, source-data and Android workflows against exact `head_sha=fdcaa0082849f969f408d8341bd35a7c1c694d9d`. React: require the corrected schema-v6 import migration test and all downstream browser/parity/stockroom checks. Source data: inspect the ZM-04 validator's exact ledger predicate and add only the missing, evidence-backed PHASE_STATE/ROADMAP link/validator reference without changing candidate data. Android: inspect both artifacts and the exact UI hierarchy dump failure; keep emulator smoke incomplete until install, foreground PID, screenshot, hierarchy (or an explicitly accepted, evidence-backed platform limitation), and crash-buffer checks are all accounted for. Do not start 3D or Phase 2 execution by bypassing gates.

---

## 2026-12-30 — Browser smoke test now opens the lazy validation disclosure; user screenshot review recorded

**Implementation/test commit:** [039d2d8](https://github.com/snchat78-svg/LabVerse/commit/039d2d89e35e32f4847ba7892f19dfbf3cd7057e) (parent: `44033ceef5ffc0af9c1b4060899e8a8f83e57a54`).

- Rechecked live `main`, the latest continuity documents and the canonical `PRODUCT_VISION_STOCKROOM_AND_3D_WORKBENCH.md` brief. The active next task was exact-head React/APK CI verification and fixing only reproduced failures.
- React run [#52679540148](https://github.com/snchat78-svg/LabVerse/actions/runs/52679540148), exact SHA `44033ceef5ffc0af9c1b4060899e8a8f83e57a54`, passed the install-manifest/offline-shell and service-worker lifecycle checks, then failed in `app/tests/smoke.mjs:2355`. The test clicked to load the lazy independent-validation panel but read text inside a native, initially collapsed `<details>`; Playwright returned an empty `innerText`, so the expected `NO FROZEN CANDIDATE` assertion failed. The component `ResearchIndependentValidationPanel.tsx` deliberately uses `<details id="research-independent-validation">` with a `<summary>`. Fixed the smoke test to click that summary before reading the result text. No application behaviour or scientific validation logic changed; no assertion was removed or weakened.
- Exact-head Android run [#52679424576](https://github.com/snchat78-svg/LabVerse/actions/runs/52679424576), application/test SHA `cd9b5b4f56b83cb7d03b585d970bcc9ef3fc300a`, built the APK and passed package identity, ZIP integrity, SHA-256 and pre-emulator artifact upload. Emulator API 36 did not reach `sys.boot_completed=1` before the workflow's boot timeout; therefore install/launch, screenshot, UI hierarchy and crash evidence did not complete. This is an emulator-host boot timeout, not an APK build/hash failure. The separate APK artifact was downloaded and inspected: package `com.labverse.app`, version `1.0`, min SDK 24, target SDK 36, ZIP integrity and embedded APK SHA-256 match. Do not claim emulator smoke PASS.
- Source-data run [#52679540244](https://github.com/snchat78-svg/LabVerse/actions/runs/52679540244), exact documentation SHA `44033ceef5ffc0af9c1b4060899e8a8f83e57a54`, completed **149/149 steps PASS**, including the current Biology SPEC-150 and SPEC-151 source-audit validators.
- Reviewed the user's two Chemistry screenshots. The Virtual Experiment Lab shows a **placeholder workspace with 0 objects**, catalogue/inventory tray labelled 124/177, and an explicit prototype boundary; it is not a 3D scene. The Observation Notebook shows 1/1000 locally stored entries, a selected Class XII RBSE inorganic-preparation task, a manually entered `20 G` reading, local-only storage, and JSON/CSV export/import controls. This confirms the notebook capture UI exists, not cloud sync, validated experimental results or 3D runtime. Treat the entered value as user-recorded raw data, not a verified method/result.
- No item IDs, methods, quantities, concentrations, hazards, approvals, physical stock, source evidence, scientific results or 3D assets were invented or changed.

**User-visible 3D clarification:** the canonical goal remains an initially empty real 3D workbench; actual assets must be manipulable, source/licence tracked and linked to stable stockroom item IDs. Future implementation sequence: reusable asset contract and small original/permissively licensed 3D starter set; 3D scene/camera/empty bench; tap/drag placement and move/rotate/remove/reset; then supported action contracts and deterministic state-driven models. Chemistry mixing/heating/colour changes must wait for a reviewed, source-backed model and hazard gate. Until that exists, keep the visible placeholder label and do not call it a virtual simulation.

**Phase state:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phase 5 (real 3D scene/assets) NOT STARTED; Phase 6 (scientific runtime) NOT STARTED. No physical-phone A1–A12 or five manual timing samples are claimed complete. Phase 2 remains blocked by method provenance, rights and hazard approval.

**Next exact work:** verify the new React run triggered by commit `039d2d89e35e32f4847ba7892f19dfbf3cd7057e` on that exact `head_sha`, including the independent-validation disclosure assertion and all downstream browser/parity/stockroom tests. In parallel inspect the API 36 emulator boot log/configuration for the reproducible `sys.boot_completed` timeout; change emulator settings only if the log supports a specific safe adjustment, then rerun APK smoke and require install, foreground process, screenshot, UI hierarchy and crash-buffer evidence. Do not start Phase 5 by adding a decorative image/card; real 3D work requires an actual licensed model and the canonical asset/action contract.

---

## 2026-12-30 — Offline PWA regression aligned with Research Studio draft schema v7; exact-head CI pending

**Implementation/test commit:** [cd9b5b4](https://github.com/snchat78-svg/LabVerse/commit/cd9b5b4f56b83cb7d03b585d970bcc9ef3fc300a) (parent: `1be2b69c185c991c67a4eea95625924416632657`).

- Rechecked the live `main` pointer and canonical product brief before this work. The authoritative prior next task was to close the React and Android verification gates before resuming Phase 1.1 source recovery.
- Previous exact-main React run [#52678423045](https://github.com/snchat78-svg/LabVerse/actions/runs/52678423045), head `1be2b69c185c991c67a4eea95625924416632657`, failed at `app/tests/pwa-offline.mjs:152`: the test expected Research Studio draft `schemaVersion=6`, while the saved draft was version 7. TypeScript, 171-task/515-item subject-data integrity, Research Studio quality/report tests, expected-range audits, production build and bundle-budget checks passed before that failure. This was a stale regression assertion, not a precache-count or app runtime failure.
- Read `app/src/App.tsx` at the same source head: `RESEARCH_DRAFT_SCHEMA_VERSION` is 7. Version 7 adds the saved validation-dataset identity/independence fields, validation dataset and frozen candidate boundary. Updated the offline PWA test's schema expectation/comment and added checks for the version-7 default state: empty validation dataset ID, independence confirmation false, frozen candidate null, learner-entered origin and no validation pairs. Existing offline persistence/reload/navigation checks remain intact.
- No application runtime, canonical subject catalogue, source/task identity, experimental method, quantity, concentration, hazard, rights, approval, physical stock, 3D asset or scientific result was changed.
- New exact-head React run [#52679424516](https://github.com/snchat78-svg/LabVerse/actions/runs/52679424516) and Android APK run [#52679424576](https://github.com/snchat78-svg/LabVerse/actions/runs/52679424576) were created for code/test SHA `cd9b5b4f56b83cb7d03b585d970bcc9ef3fc300a`; both were IN_PROGRESS at this documentation checkpoint. No PASS is claimed for either.
- Prior Android run [#52678423171](https://github.com/snchat78-svg/LabVerse/actions/runs/52678423171), exact head `1be2b69`, was cancelled after the new push. Steps through Gradle build, APK identity/archive/SHA check and initial artifact upload passed; emulator smoke did not complete. Its artifact `LabVerse-Android-debug-23` (ID `18211430476`, archive digest `sha256:4e4d21305bafb40caef72530be2ea4a98e9c4227bf8858d2d671691b36b51ba6`) is not treated as final emulator evidence.
 
**Phase state:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED. Real-phone A1–A12 and five manual timing samples remain unrecorded. Actual 3D workbench and validated scientific runtime remain undelivered. Phase 2 remains blocked by source/method provenance, rights and hazard gates.

**Next exact work:** verify React run #52679424516 and APK run #52679424576 against exact `head_sha=cd9b5b4f56b83cb7d03b585d970bcc9ef3fc300a`. For React, require the PWA schema-v7 offline test and all remaining browser/parity/stockroom checks to finish; inspect all failures. For Android, require APK identity/hash, emulator boot/install/foreground process, screenshot/UI hierarchy/crash evidence and uploaded artifact to complete; inspect the artifact before claiming an APK smoke pass. Only then resume the registered Biology-with-microscope source-recovery task if a materially new authorized official route yields the complete original bytes. Do not repeat the refused GeM route or substitute a manual/mirror.

---

## 2026-12-30 — Research Studio optional validation bundle budget corrected; exact-head CI pending

**Implementation commit:** [b0e6397](https://github.com/snchat78-svg/LabVerse/commit/b0e63979bef109db0eabfb6f622ba6ef13651aa3)  
**Parent diagnostic commit:** [08d212e](https://github.com/snchat78-svg/LabVerse/commit/08d212ed740d80fe09ec9065d5f5ceec2d78ac47)

- The independent-validation UI and evaluator are imported only after the learner opens the validation panel. The bundle-budget test had incorrectly counted the lazy ResearchIndependentValidationPanel and its shared researchModelValidation evaluator as always-loaded shared core.
- The exact-head React run [#52678134922](https://github.com/snchat78-svg/LabVerse/actions/runs/52678134922), SHA 08d212ed740d80fe09ec9065d5fceec2d78ac47, reproduced the accounting error: core path 123,598 / 122,880 gzip bytes and extended path 132,027 / 131,072. TypeScript, source-data checks, Research Studio quality/report tests, expected-range checks and production build passed before the bundle-budget step failed.
- Corrected app/tests/bundle-budget.mjs to classify both validation modules as on-demand extensions and assert exactly one panel and one evaluator chunk. Preserved the 120 KiB Research Studio core cap and the existing 4 KiB per-extension-chunk cap. The combined optional-extension allowance is now 11 KiB and the full optional Research Studio path cap 130 KiB, accounting for the two newly added validation chunks without weakening the core-route limit.
- Exact new main SHA:  b0e63979bef109db0eabfb6f622ba6ef13651aa3. React app run [#52678259977](https://github.com/snchat78-svg/LabVerse/actions/runs/52678259977) is IN_PROGRESS; Android APK run [#52678260020](https://github.com/snchat78-svg/LabVerse/actions/runs/52678260020) is PENDING. No PASS, APK artifact, emulator smoke result or deployment is claimed for this SHA yet.
- No scientific catalogue, source/task identity, method, quantity, concentration, hazard, rights, approval, stock, 3D asset, simulator or experimental result was changed. The independent validation UI remains a learner-entered dataset check, not authenticated external validation or scientific recognition.

**Phase state:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED. Real-phone A1–A12 and five timing samples remain unrecorded; actual 3D workbench and validated domain runtime remain undelivered. Phase 2 stays blocked by source/method provenance, rights and hazard gates.

**Next exact work:** finish React run #52678259977 and APK run #52678260020 on the exact SHA above. Inspect the bundle-budget step, all failed logs, APK identity/hash, artifact contents and emulator evidence before recording any success. Then resume the registered Phase 1.1 Biology-with-microscope source-recovery pointer only if a materially new authorized official source route yields the complete original bytes; do not repeat the refused route or substitute a manual/mirror.

---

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

## 2026-12-29 — QEMU TCG emulator fix committed; exact-head APK run #7 in progress

**Android build configuration + regression-test commit:** [b6afa9b](https://github.com/snchat78-svg/LabVerse/commit/b6afa9b38a75504ba6106ab0c1a577dff19487bc).
**APK workflow:** [run #7](https://github.com/snchat78-svg/LabVerse/actions/runs/52464173961), exact head `b6afa9b38a75504ba6106ab0c1a577dff19487bc`.

- Added `ANDROID_I_WANT_MY_TCG: "yes"` to the Android API 36 emulator step. The prior run #6 log proved that GitHub's Linux runner disables hardware acceleration and Android Emulator 37 rejects `-accel off` unless TCG software emulation is explicitly enabled.
- Hardened `app/tests/android-build-config.mjs` to check for the actual emulator workflow step and assert that the required TCG flag remains present. The exact-head run #7 has passed TypeScript, production web build, Android/PWA preflight and Capacitor project sync; Gradle `assembleDebug` is still IN_PROGRESS at this checkpoint. APK identity/hash verification, emulator install/launch, screenshot/crash evidence and artifact upload are still pending.
- Exact-head React app checks [run #7 / check run](https://github.com/snchat78-svg/LabVerse/actions/runs/52464174830), same SHA, are still IN_PROGRESS with no failed steps reported so far.
- Keep Phase 3 PARTIAL. No actual emulator pass or physical-phone A1–A12 pass is claimed. The real LabVerse test handset and all five manual timing samples remain unrecorded.

**Next exact work:** recheck APK run #7 after Gradle completes; if it reaches the emulator step, confirm the TCG flag prevents the earlier boot failure, then verify install/foreground activity/process/screenshot/crash buffer and artifact upload. Fix only a newly reproduced failure. Keep real-phone field acceptance separate.

---

## 2026-12-29 — Android emulator boot failure diagnosed; TCG software-emulation fix added

## 2027-01-01 — Research Studio schema-v6 smoke fixture isolated; exact-head verification pending

- Implementation/test commit: [dce7420](https://github.com/snchat78-svg/LabVerse/commit/dce742027bdf4b8b59ebc35bfa5bee6ddf61f313), parent main 489cf35efdd1a4aef7f84ee5729d802013f3c836.
- The exact-parent React workflow [#52971003561](https://github.com/snchat78-svg/LabVerse/actions/runs/52971003561) passed TypeScript, canonical subject-data checks, Research Studio quality/report/expected-range tests, production build, unchanged bundle budgets, PWA/offline and service-worker lifecycle checks. Browser smoke then timed out at app/tests/smoke.mjs:2778 waiting for the schema-v6 migration status after importing a legacy fixture. Static↔React parity and complete stockroom coverage were skipped because smoke failed.
- Isolated the schema-v6 browser fixture from the exported-envelope object by cloning the persisted draft and its paired observations before removing only v7-only validation fields. The schema-v6 fixture retains the fields that the current v6 parser requires; no parser, application runtime, data, scientific method, formula, evidence, safety state or product behaviour was changed.
- Exact-parent source-data workflow [#52971003543](https://github.com/snchat78-svg/LabVerse/actions/runs/52971003543) completed SUCCESS. Exact-parent Android workflow [#52971003548](https://github.com/snchat78-svg/LabVerse/actions/runs/52971003548) built and hash-verified the debug APK and uploaded the emulator evidence artifact, but emulator smoke FAILED: install and launcher invocation succeeded; UI hierarchy capture failed and the crash buffer recorded a native app crash. The artifact is LabVerse-Android-emulator-smoke-40 (ID 18332707760). No successful LabVerse screen render or Android smoke pass is claimed.
- **Phase state unchanged:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phase 5 STARTED (procedural Vernier 3D slice only; general workbench acceptance NOT MET); Phase 6 NOT STARTED.
- **Open gates:** exact-head React browser smoke, static↔React parity, complete 515-item stockroom coverage, Android WebView native crash/UI hierarchy, real-phone A1–A12 and five manual timing samples, and Phase 1.1 source/method/rights/hazard provenance. Phase 2 remains blocked; no new scientific or physical validation is inferred.
- **Next exact work:** verify the complete React workflow on the latest main SHA, especially schema-v6 migration, then require parity and full stockroom checks. Separately inspect the uploaded Android emulator artifact (screenshot, UI hierarchy, WebView diagnostics and crash buffer) to identify the reproducible native launch failure before changing Android settings or Phase 3 status. Resume the authorised Phase 1.1 source-recovery pointer only after these current verification gates are resolved.

### 2027-01-01 verification follow-up — Android artifact inspected; current code checks running

- Downloaded and inspected Android emulator artifact `LabVerse-Android-emulator-smoke-40` (run #40, ID `18332707760`). Its PNG is an Android **“Process system isn’t responding”** dialog on a black screen, not LabVerse. UI status is `TREE_CAPTURE_FAILED`; the UI-dump command file is empty. The crash buffer records `Fatal signal 5 (SIGTRAP)` in `com.labverse.app` PID 2268. `MainActivity` remains listed as top resumed, and the captured WebView provider is `com.google.android.webview 133.0.6943.137`. This confirms emulator launch failure; it does not establish a React or 3D-model defect.
- New exact code/test commit [dce7420](https://github.com/snchat78-svg/LabVerse/commit/dce742027bdf4b8b59ebc35bfa5bee6ddf61f313) has React workflow [#53087651827](https://github.com/snchat78-svg/LabVerse/actions/runs/53087651827) and Android workflow [#53087651791](https://github.com/snchat78-svg/LabVerse/actions/runs/53087651791) associated with that SHA; both were still IN_PROGRESS at the latest check. Do not report either as passed, and do not equate these code/test-head runs with the later documentation-only main HEAD.
- Next: wait for both exact-code-head workflows; if React smoke still fails, use its new log to diagnose the schema-v6 fixture rather than changing parser behaviour without evidence. If Android fails again, compare the new artifact's screenshot, UI hierarchy and crash buffer against run #40 before changing the emulator profile.
