import assert from "node:assert/strict";
import {existsSync, readFileSync, statSync} from "node:fs";
import {resolve, dirname} from "node:path";
import {fileURLToPath} from "node:url";

const appRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(readFileSync(resolve(appRoot, "capacitor.config.json"), "utf8"));

assert.equal(config.appId, "com.labverse.app", "Capacitor application ID must remain stable");
assert.equal(config.appName, "LabVerse", "Android launcher display name must remain LabVerse");
assert.equal(config.webDir, "../dist", "Capacitor must follow the repository-root production Vite output");
assert.equal(config.server?.androidScheme, "https", "Android local origin must use HTTPS");
assert.match(config.appId, /^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$/, "Application ID must be a valid reverse-domain identifier");

const dist = resolve(appRoot, config.webDir);
for (const name of ["index.html", "manifest.webmanifest", "sw.js", "icon.svg"]) {
  const path = resolve(dist, name);
  assert.ok(existsSync(path), `Production Android web asset is missing: ${name}`);
  assert.ok(statSync(path).size > 0, `Production Android web asset is empty: ${name}`);
}

const manifest = JSON.parse(readFileSync(resolve(dist, "manifest.webmanifest"), "utf8"));
assert.equal(manifest.display, "standalone", "Packaged PWA manifest must remain standalone");
assert.equal(manifest.scope, "./", "Packaged PWA scope must remain relative to the local origin");
assert.equal(manifest.lang, "en", "Existing learner-facing app language must be preserved");

const androidWorkflow = readFileSync(resolve(appRoot, "../.github/workflows/labverse-android-apk.yml"), "utf8");
const emulatorStepStart = androidWorkflow.indexOf("- name: Boot Android API 36 emulator and smoke-test APK");
assert.notEqual(emulatorStepStart, -1, "Android APK CI must keep its emulator install/launch smoke-test step");
const nextStepStart = androidWorkflow.indexOf("\n      - name:", emulatorStepStart + 1);
const emulatorStep = androidWorkflow.slice(emulatorStepStart, nextStepStart < 0 ? undefined : nextStepStart);
assert.ok(emulatorStep.includes('ANDROID_I_WANT_MY_TCG: "yes"'),
  "GitHub Linux runners need explicit QEMU TCG software emulation when hardware acceleration is disabled");
assert.ok(emulatorStep.includes("emulator-boot-timeout: 1200"),
  "Hosted Linux TCG emulator startup needs a 20-minute boot window; keep this timeout explicit and regression-tested");
assert.ok(emulatorStep.includes("-gpu swangle") && emulatorStep.includes("-feature -Vulkan")
  && !emulatorStep.includes("swiftshader_indirect"),
  "API 36 Chromium/WebView smoke must use the supported ANGLE+SwiftShader backend with Vulkan disabled");
assert.ok(!/^\\s*disable-animations:\\s*true\\s*$/m.test(emulatorStep),
  "Keep runner-managed animation toggling disabled until the API 36 TCG Settings-service Broken pipe is resolved");

const apkUploadStart = androidWorkflow.indexOf("- name: Upload installable debug APK before emulator smoke test");
const evidenceUploadStart = androidWorkflow.indexOf("- name: Upload emulator smoke evidence");
assert.ok(apkUploadStart !== -1 && apkUploadStart < emulatorStepStart,
  "The verified APK and SHA metadata must be uploaded before emulator boot can fail");
assert.ok(evidenceUploadStart > nextStepStart,
  "Emulator evidence upload must run after the smoke-test step");
const apkUploadBlock = androidWorkflow.slice(apkUploadStart, emulatorStepStart);
assert.ok(apkUploadBlock.includes("app/artifacts/LabVerse-debug.apk")
  && apkUploadBlock.includes("app/artifacts/SHA256SUMS.txt")
  && apkUploadBlock.includes("if-no-files-found: error"),
  "The pre-emulator artifact must require the APK and SHA-256 metadata");
const evidenceUploadBlock = androidWorkflow.slice(evidenceUploadStart);
assert.ok(evidenceUploadBlock.includes("if: always()")
  && evidenceUploadBlock.includes("if-no-files-found: warn"),
  "Emulator diagnostics must be attempted even after a boot/smoke failure");
for (const diagnostic of [
  "app/artifacts/android-emulator-webview-status.txt",
  "app/artifacts/android-emulator-activity-top.txt",
  "app/artifacts/android-emulator-exit-info.txt",
  "app/artifacts/android-emulator-native-crash.txt",
  "app/artifacts/android-emulator-tombstone-list.txt",
  "app/artifacts/android-emulator-ui-status.txt",
  "app/artifacts/android-emulator-ui-dump-command.txt"
]) {
  assert.ok(evidenceUploadBlock.includes(diagnostic),
    `Emulator evidence upload must retain diagnostic file: ${diagnostic}`);
}


const smokeScript = readFileSync(resolve(appRoot, "scripts/android-emulator-smoke.sh"), "utf8");
assert.ok(smokeScript.includes('adb exec-out screencap -p > "$artifacts/android-emulator-smoke.png"'),
  "Emulator screenshots must stream to the runner workspace instead of shared storage");
assert.ok(smokeScript.includes('ui_dump_remote="/data/local/tmp/labverse-emulator-window.xml"')
  && smokeScript.includes('adb shell uiautomator dump "$ui_dump_remote"'),
  "UI hierarchy must use the emulator-writable temporary path variable");
assert.ok(!smokeScript.includes("screencap -p /sdcard/"),
  "Do not regress to the permission-restricted shared-storage screenshot target");
assert.ok(smokeScript.includes("sleep 30"),
  "The emulator smoke test must allow the software-rendered WebView a post-launch render window");
assert.ok(smokeScript.includes("android-emulator-webview-status.txt")
  && smokeScript.includes("android-emulator-logcat.txt")
  && smokeScript.includes("android-emulator-crash-buffer.txt"),
  "WebView, logcat and crash diagnostics must be collected before UI automation can fail");
assert.ok(smokeScript.includes("timeout 30s adb shell uiautomator dump"),
  "UI hierarchy capture must have a bounded timeout and retained command diagnostics");
assert.ok(smokeScript.includes("android-emulator-ui-status.txt"),
  "The smoke artifact must explain whether the UI hierarchy was captured");
assert.ok(smokeScript.includes('dumpsys dropbox --print data_app_native_crash')
  && smokeScript.includes('dumpsys dropbox --print SYSTEM_TOMBSTONE')
  && smokeScript.includes('dumpsys activity exit-info "$package_id"'),
  "Android startup diagnostics must retain native tombstone/DropBox details and process exit reason");
assert.ok(smokeScript.includes("Fatal signal.*\\((com\\.labverse\\.app|om\\.labverse\\.app)\\)"),
  "Native crash detection must recognise Android's shortened process name as well as the full package ID");

const html = readFileSync(resolve(dist, "index.html"), "utf8");
assert.match(html, /manifest\.webmanifest/, "Production app shell must link the PWA manifest");
const source = readFileSync(resolve(appRoot, "src/main.tsx"), "utf8");
assert.match(source, /serviceWorker\.register\("\.\/sw\.js"\)/, "App must retain local service-worker registration");

console.log("Android packaging preflight passed: stable app ID, HTTPS local origin, PWA shell and offline assets are present.");
