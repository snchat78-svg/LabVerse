#!/usr/bin/env bash
set -euo pipefail

workspace="${GITHUB_WORKSPACE:?GITHUB_WORKSPACE is required}"
app_dir="${workspace}/app"
apk="${app_dir}/artifacts/LabVerse-debug.apk"
artifacts="${app_dir}/artifacts"
package_id="com.labverse.app"
ui_dump_remote="/data/local/tmp/labverse-emulator-window.xml"
ui_dump_local="${artifacts}/android-emulator-window.xml"

mkdir -p "$artifacts"
test -s "$apk"

echo "Waiting for Android emulator boot..."
adb wait-for-device
booted=""
for attempt in $(seq 1 60); do
  booted="$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')"
  if [[ "$booted" == "1" ]]; then
    break
  fi
  sleep 2
done
if [[ "$booted" != "1" ]]; then
  echo "Android emulator did not finish booting." >&2
  exit 1
fi

echo "Installing $package_id..."
adb install -r "$apk"
package_path="$(adb shell pm path "$package_id" 2>/dev/null | tr -d '\r')"
if ! grep -q '^package:' <<< "$package_path"; then
  echo "Package manager cannot locate $package_id after install." >&2
  exit 1
fi
printf '%s\n' "$package_path" > "$artifacts/android-emulator-package-path.txt"

adb logcat -c
echo "Launching LabVerse launcher activity..."
adb shell monkey -p "$package_id" -c android.intent.category.LAUNCHER 1

resumed=""
pid=""
for attempt in $(seq 1 30); do
  activity_state="$(adb shell dumpsys activity activities 2>/dev/null | tr -d '\r')"
  resumed="$(grep -E 'mResumedActivity|topResumedActivity' <<< "$activity_state" | grep -F "$package_id/" || true)"
  pid="$(adb shell pidof "$package_id" 2>/dev/null | tr -d '\r' || true)"
  if [[ -n "$resumed" && -n "$pid" ]]; then
    break
  fi
  sleep 2
done

if [[ -z "$resumed" || -z "$pid" ]]; then
  echo "LabVerse did not remain in the foreground after launch." >&2
  adb logcat -d -v threadtime > "$artifacts/android-emulator-logcat.txt" || true
  adb logcat -d -b crash -v threadtime > "$artifacts/android-emulator-crash-buffer.txt" || true
  exit 1
fi
printf '%s\n' "$resumed" > "$artifacts/android-emulator-foreground-activity.txt"
printf '%s\n' "$pid" > "$artifacts/android-emulator-process-id.txt"

# A foreground Activity/PID can appear before Capacitor's WebView has rendered.
# Allow the software-rendered API 36 emulator a settling window before capture.
echo "Waiting 30 seconds for the local WebView dashboard to render..."
sleep 30

# Capture runtime diagnostics before UI automation so a failed dump cannot hide them.
adb shell dumpsys webviewupdate > "$artifacts/android-emulator-webview-status.txt" 2>&1 || true
adb shell dumpsys activity top > "$artifacts/android-emulator-activity-top.txt" 2>&1 || true
adb shell dumpsys activity exit-info "$package_id" > "$artifacts/android-emulator-exit-info.txt" 2>&1 || true
adb shell dumpsys dropbox --print data_app_native_crash > "$artifacts/android-emulator-native-crash.txt" 2>&1 || true
adb shell dumpsys dropbox --print SYSTEM_TOMBSTONE >> "$artifacts/android-emulator-native-crash.txt" 2>&1 || true
adb shell ls -la /data/tombstones > "$artifacts/android-emulator-tombstone-list.txt" 2>&1 || true
adb logcat -d -v threadtime > "$artifacts/android-emulator-logcat.txt" || true
adb logcat -d -b crash -v threadtime > "$artifacts/android-emulator-crash-buffer.txt" || true

echo "Capturing Android screen..."
if ! adb exec-out screencap -p > "$artifacts/android-emulator-smoke.png"; then
  echo "Could not capture Android emulator screenshot." >&2
  exit 1
fi
test -s "$artifacts/android-emulator-smoke.png"

echo "Capturing Android accessibility hierarchy..."
ui_dump_output=""
if timeout 30s adb shell uiautomator dump "$ui_dump_remote" > "$artifacts/android-emulator-ui-dump-command.txt" 2>&1; then
  if adb pull "$ui_dump_remote" "$ui_dump_local" >> "$artifacts/android-emulator-ui-dump-command.txt" 2>&1       && test -s "$ui_dump_local"; then
    ui_dump_output="captured"
  fi
fi

# WebView accessibility exposure differs by emulator image; retain the tree when available.
if [[ "$ui_dump_output" == "captured" ]]; then
  if grep -qiE 'Physics|Chemistry|Biology|Explore|Scientific Workspace' "$ui_dump_local"; then
    echo "LabVerse subject/dashboard text is exposed in the Android UI hierarchy."
    printf '%s\n' "DASHBOARD_TEXT_EXPOSED" > "$artifacts/android-emulator-ui-status.txt"
  else
    echo "Android UI hierarchy did not expose LabVerse subject navigation; screenshot retained for visual review." >&2
    printf '%s\n' "TREE_CAPTURED_TEXT_NOT_EXPOSED" > "$artifacts/android-emulator-ui-status.txt"
    exit 1
  fi
else
  echo "Android UI hierarchy capture failed; see command output, logcat and WebView diagnostics." >&2
  printf '%s\n' "TREE_CAPTURE_FAILED" > "$artifacts/android-emulator-ui-status.txt"
fi

if grep -Eiq 'Fatal signal.*\((com\.labverse\.app|om\.labverse\.app)\)' \
  "$artifacts/android-emulator-logcat.txt" "$artifacts/android-emulator-crash-buffer.txt"; then
  echo "LabVerse main process emitted a native crash signal during launch." >&2
  grep -Ei 'Fatal signal.*\((com\.labverse\.app|om\.labverse\.app)\)' \
    "$artifacts/android-emulator-logcat.txt" "$artifacts/android-emulator-crash-buffer.txt" >&2 || true
  echo "Native crash and Android exit/tombstone diagnostics were saved with the emulator evidence." >&2
  exit 1
fi

if [[ "$ui_dump_output" != "captured" ]]; then
  echo "Android emulator smoke incomplete: Activity is foregrounded, but the UI hierarchy could not be captured." >&2
  exit 1
fi

test -s "$artifacts/android-emulator-smoke.png"
echo "Android emulator smoke passed: APK installed, Activity foregrounded, process alive, screenshot and UI hierarchy captured, crash buffer checked."
