#!/usr/bin/env bash
set -euo pipefail

workspace="${GITHUB_WORKSPACE:?GITHUB_WORKSPACE is required}"
app_dir="${workspace}/app"
apk="${app_dir}/artifacts/LabVerse-debug.apk"
artifacts="${app_dir}/artifacts"
package_id="com.labverse.app"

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
  adb logcat -d -v brief > "$artifacts/android-emulator-logcat.txt" || true
  exit 1
fi
printf '%s\n' "$resumed" > "$artifacts/android-emulator-foreground-activity.txt"
printf '%s\n' "$pid" > "$artifacts/android-emulator-process-id.txt"

# Keep a visual and accessibility-tree snapshot with the build artifact for review.
adb shell screencap -p /sdcard/labverse-emulator-smoke.png
adb pull /sdcard/labverse-emulator-smoke.png "$artifacts/android-emulator-smoke.png"
adb shell uiautomator dump /sdcard/labverse-emulator-window.xml >/dev/null
adb pull /sdcard/labverse-emulator-window.xml "$artifacts/android-emulator-window.xml"

# WebView accessibility exposure differs by emulator image; retain the tree either way.
if grep -qiE 'Physics|Chemistry|Biology|Explore' "$artifacts/android-emulator-window.xml"; then
  echo "LabVerse subject/dashboard text is exposed in the Android UI hierarchy."
else
  echo "Android UI hierarchy did not expose WebView text; screenshot retained for manual visual review."
fi

adb logcat -d -b crash -v brief > "$artifacts/android-emulator-crash-buffer.txt"
if grep -Fq "$package_id" "$artifacts/android-emulator-crash-buffer.txt"; then
  echo "LabVerse emitted a native crash record during launch." >&2
  cat "$artifacts/android-emulator-crash-buffer.txt" >&2
  exit 1
fi

test -s "$artifacts/android-emulator-smoke.png"
echo "Android emulator smoke passed: APK installed, launcher activity foregrounded, process alive, screenshot captured, no app crash record."
