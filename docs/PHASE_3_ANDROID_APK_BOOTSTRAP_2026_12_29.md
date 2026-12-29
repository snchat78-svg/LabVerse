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

**Failed exact-head run:** [APK Actions #6](https://github.com/snchat78-svg/LabVerse/actions/runs/52460489732), app commit `c777e9f740947157e344d5026dd3f187e07519e8`.

- APK creation itself succeeded: Gradle `assembleDebug`, package ID `com.labverse.app`, ZIP integrity and SHA-256 verification all passed.
- The emulator action deliberately disabled Linux hardware acceleration and launched emulator v37 with `-accel off`. Its own log reported: `Software CPU emulation (-accel off) is not supported. A hardware CPU accelerator is required (or set ANDROID_I_WANT_MY_TCG=yes to force TCG software emulation).`
- The emulator process therefore exited before registering `emulator-5554`; every subsequent ADB poll returned `device 'emulator-5554' not found`. This is a CI emulator-host configuration failure, not an APK/Capacitor build failure, and the app was not installed/launched in that run.
- Remediation: set `ANDROID_I_WANT_MY_TCG: "yes"` on the emulator-runner step so the Linux runner explicitly permits QEMU TCG software emulation. Extended `app/tests/android-build-config.mjs` to assert that the emulator step exists and retains this required setting.
- Exact source/data integrity, React app and PWA deployment checks on parent documentation SHA `27eb2c45505a0bf93f5c6327a619437db123b29e` passed (149/149 data steps; 32/32 React steps; PWA deploy successful). Those results do not validate the emulator correction.

**Next exact work:** run the new exact-main APK pipeline. Require emulator boot, install, foreground activity, live process, screenshot/crash-buffer capture and artifact upload all to pass before recording emulator smoke success. Real-phone A1–A12 acceptance and five manual timing samples remain separate and open.

---

## 2026-12-29 — Android emulator APK install/launch smoke test added; exact-head CI running

**Implementation commit:** [c777e9f](https://github.com/snchat78-svg/LabVerse/commit/c777e9f740947157e344d5026dd3f187e07519e8) (parent: `abda609b1e38b505e2eb3662bb8f1dbd0e2bbb93`).

- Added `app/scripts/android-emulator-smoke.sh` and extended `.github/workflows/labverse-android-apk.yml`.
- The APK workflow now boots an Android API 36 Google APIs emulator, installs `com.labverse.app`, launches the launcher activity, checks that the app remains foregrounded with a live process, captures a screenshot and UI hierarchy, collects the crash buffer, and uploads these verification files alongside the APK and SHA-256 metadata.
- Exact-head APK run [#6](https://github.com/snchat78-svg/LabVerse/actions/runs/52460489732) uses commit `c777e9f740947157e344d5026dd3f187e07519e8`. The following steps are SUCCESS: SDK setup, locked dependency install, TypeScript, Vite production build, Android/PWA preflight, Capacitor Android project generation/sync, Gradle `assembleDebug`, APK package identity, ZIP integrity and SHA-256 verification. The emulator install/launch smoke step is still IN_PROGRESS at this checkpoint; artifact upload has not yet completed.
- Exact-head React app checks [#891](https://github.com/snchat78-svg/LabVerse/actions/runs/52460489735) are also IN_PROGRESS, with no failures reported at this checkpoint.
- **Phase 3 remains PARTIAL.** Emulator CI is not a physical handset test. Do not mark real-device A1–A12 or the five manual timing samples PASS without actual observations. The LabVerse test handset remains unspecified; do not infer one from unrelated device support.
- No PWA application runtime, scientific catalogue, source evidence, physical stock, 3D model or simulation method was changed by this smoke-test work.

**Next exact work:** verify the final result of APK run #6 and React run #891; fix any reproducible emulator/CI issue; record the uploaded artifact and emulator evidence after success. Then perform the existing Hindi Android field checklist on an explicitly selected LabVerse test phone, without clearing local site data or claiming cloud sync.

---

## First debug APK — completed build record (29-Dec-2026)

**Result: SUCCESS.** GitHub Actions run #4, https://github.com/snchat78-svg/LabVerse/actions/runs/52449839231, exact app commit `fa12415bbab5251334f2cdb5adf39043fdcbf6d3`; all 19/19 build steps completed.

| Field | Verified value |
|---|---|
| Download artifact | `LabVerse-Android-debug-4` (Artifact ID `18113719304`) |
| Artifact page | https://github.com/snchat78-svg/LabVerse/actions/runs/52449839231 |
| APK file | `LabVerse-debug.apk` |
| APK file size | 4,471,145 bytes |
| Package / version | `com.labverse.app` / `1.0` (version code 1) |
| Android min SDK | 24 |
| Compile / target SDK | 36 / 36 |
| APK SHA-256 | `7778d378eaa2784a40f8318d53167baea8962045571a9f5b1a2925041d254ad7` |
| Artifact ZIP size | 4,109,188 bytes |
| Artifact ZIP SHA-256 | `62405813fb3737121cb5c9c8313fd23d75e10f118cd097590dd72d0c435ee817` |
| Expiry | 28-Jan-2027 (30-day Actions retention) |

Verification included Gradle `BUILD SUCCESSFUL`, `aapt` package identity, `unzip -t` with no archive errors, SHA-256 generation, and completed artifact upload. The ZIP was downloaded and extracted in the working environment; the extracted APK SHA-256 independently matched the CI checksum.

### Release and field-test boundaries

- This is a debug/test-signed APK, not a production/Play Store release. Production signing is not configured; the debug key cannot be assumed compatible with a future production-signed update.
- No physical handset has yet been tested for this APK. Do not infer device compatibility from the min SDK alone. The handset remains to be nominated and its exact model/build, WebView version and storage recorded.
- Phase 3 remains PARTIAL. APK existence is not real-device acceptance and does not replace the PWA A1–A12 checklist or its five manual timing samples.
- Next: install on the nominated test phone, verify first launch and online/offline basics, record screenshots / defects and device details, then complete PWA A1–A12 and timings without clearing saved PWA data.

## Vite output-path correction (29-Dec-2026)

The API 36 run successfully installed Capacitor, passed TypeScript and generated the Vite PWA output. Android preflight reproduced a path mismatch: existing Vite config writes to repository-root dist/ from app/, not app/dist/. Capacitor webDir is being set to ../dist and the preflight resolves that configured path. The established PWA output/deployment location remains unchanged. Capacitor sync and Gradle are not yet verified.

## Toolchain correction — stable API 36 baseline (29-Dec-2026)

Two CI runs isolated SDK package feed issues before the application build:
- Run #1 requested the obsolete SDK package 'tools' through setup-android's default list.
- Run #2 fixed that default but the stable SDK feed could not resolve 'platforms;android-37'.

For a reproducible first debug APK, the workflow is now pinned to Capacitor 8.7.2, Android SDK Platform 36, and Build Tools 36.0.0. Capacitor's official target matrix maps 8.x to API 36 and 9.x to API 37. This intentionally avoids relying on the Android 17/API 37 preview channel. Sources: https://capacitorjs.com/docs/v8/android/setting-target-sdk ; https://developer.android.com/tools/sdkmanager ; https://capacitorjs.com/docs/android . A new successful build and artifact are still required before an APK can be shared.

## First CI attempt — SDK package-selection failure and correction (29-Dec-2026)

The first run [#1](https://github.com/snchat78-svg/LabVerse/actions/runs/52449194114) on `b5eba5b` stopped before the app build. The setup-android action's default package list requested obsolete SDK package `tools`; the current SDK repository returned “Failed to find package 'tools'”. The workflow was corrected to request `platform-tools` explicitly, then install Android platform 37 and build-tools 37.0.0. The action already accepts SDK licences, so the redundant piped licence command was removed. No app, data, manifest or lockfile change was needed. A successful retry and uploaded APK are still required before claiming build completion.

# LabVerse — Android debug APK bootstrap (2026-12-29)

## Purpose

Start an installable Android APK path early while preserving the existing PWA, offline behavior and scientific-evidence gates. This first output is an internal **debug APK** so the current learner-facing app can be installed and field-tested on an explicitly selected Android handset.

## Build architecture

- Web app: existing React 19 + Vite app in `app/`.
- Native wrapper: Capacitor 9.2.1, with the web build copied into the Android application's local assets.
- Capacitor app ID: `com.labverse.app`.
- Display name: `LabVerse`.
- Web assets: `app/dist`, generated by the existing locked production build.
- Native origin: HTTPS localhost, so the existing service-worker registration and offline shell can operate inside the app's WebView.
- CI environment: Node 24, Java 21 and Android SDK / target platform 37.
- Minimum supported Android API documented by Capacitor 9: API 26 (Android 8). This build floor must not be confused with a test result for any specific phone.

## Files added

- `app/capacitor.config.json` — app identity and local web asset configuration.
- `app/tests/android-build-config.mjs` — checks the app identity, PWA manifest, offline service worker and expected production files.
- `.github/workflows/labverse-android-apk.yml` — reproducible CI build that generates the Android platform, assembles `assembleDebug`, checks the package ID and APK archive, and uploads `LabVerse-debug.apk` plus SHA-256 metadata.
- No dependency or lockfile changes: Capacitor packages are installed at exact versions with `--no-save --no-package-lock` inside the isolated CI build.

## What this APK includes / does not include

It packages the currently implemented LabVerse React/PWA user experience and its generated static assets. It does not create a real 3D apparatus bench, validated Physics/Chemistry/Biology simulation engines, instrument sensors, cloud sync, physical stock confirmation or qualified scientific/safety approvals. Those roadmap items remain gated as before.

The first artifact is a debug-signed test package, not a production-signed Play Store release. The generated Android project currently exists only in the workflow workspace; a later native-customization phase may commit the generated `android/` project after CI verifies it.

## Verification and release gates

1. The existing app check / PWA workflows must continue passing.
2. The Android workflow must succeed on the exact main SHA and upload the APK artifact. Do not claim success from a queued or cancelled run.
3. Check the APK package ID, non-zero file size, archive integrity and SHA-256.
4. Install and test on a LabVerse-designated physical Android phone.
5. Complete the existing Hindi A1–A12 checklist and the five manual timing samples. Device and browser details must be observed and recorded; do not infer them from separate troubleshooting conversations.
6. Only after field evidence, decide the production signing, store compliance and release build steps.

## External technical references

- [Capacitor Android documentation](https://capacitorjs.com/docs/android) — native Android wrapper and platform setup.
- [Capacitor 9 support policy](https://capacitorjs.com/docs/main/reference/support-policy) — Android API 26 minimum and supported toolchain.
- [Capacitor Android target SDK guidance](https://next.capacitorjs.com/docs/android/setting-target-sdk) — Capacitor 9 target SDK 37 mapping.

## Checkpoint status

**Implemented:** initial Capacitor config, build validation and GitHub Actions debug-APK workflow.  
**Pending until Actions completes:** actual APK bytes, artifact ID, file size and SHA-256.  
**Still open:** physical handset acceptance, production signing and remaining product roadmap phases.
