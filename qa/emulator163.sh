#!/usr/bin/env bash
# Run on an isolated GitHub-hosted Linux runner only.
set -euo pipefail
test "${GITHUB_ACTIONS:-}" = true
PACKAGE=com.drshlemko.orthotrauma.internal
APK=candidate/OrthoTrauma-1.3.0-internal.33.apk
CERT=5de203fe3edd88344108d5889698418a588648f87bb8379c301f4c29619b4c6e
TOOLS="$ANDROID_HOME/build-tools/36.0.0"
mkdir -p screen-check
verify_apk() {
  local file="$1" code="$2" version="$3" info
  "$TOOLS/apksigner" verify --print-certs "$file" | tee "screen-check/cert-$code.txt"
  grep -Fqi "certificate SHA-256 digest: $CERT" "screen-check/cert-$code.txt"
  "$TOOLS/aapt" dump badging "$file" > "screen-check/info-$code.txt"
  info=$(head -n1 "screen-check/info-$code.txt")
  echo "$info"
  [[ "$info" == *"name='$PACKAGE' versionCode='$code' versionName='$version'"* ]]
}
case "$SUITE" in
  site|upgrade)
    (cd candidate && sha256sum "$(basename "$APK")" | cmp - SHA256SUMS.txt)
    verify_apk "$APK" 163 1.3.0-internal.33
    if [[ "$SUITE" == upgrade ]]; then
      mkdir -p previous
      old=OrthoTrauma-1.3.0-internal.32.apk
      curl -fsSL --retry 3 "https://github.com/famous37/orthotrauma-android/releases/download/test-1.3.0-internal.32/$old" -o "previous/$old"
      echo "e67f07677f94cf24251d2a86b2f22169e36a3e62837f20f37876f28134520aae  previous/$old" | sha256sum -c -
      verify_apk "previous/$old" 162 1.3.0-internal.32
    fi ;;
  fixture) APK=app/build/outputs/apk/debug/app-debug.apk ;;
  *) echo "Unexpected suite $SUITE" >&2; exit 2 ;;
esac
test -f "$APK"
export PATH="$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"
IMAGE="system-images;android-${API};default;x86_64"
if ! test -w /dev/kvm; then sudo chgrp "$(id -gn)" /dev/kvm && sudo chmod g+rw /dev/kvm; fi
# The SDK mirror can interrupt the system image download before the emulator starts.
for attempt in 1 2 3; do
  if sdkmanager --install 'emulator' 'platform-tools' "$IMAGE" >/dev/null; then break; fi
  if [[ "$attempt" == 3 ]]; then exit 1; fi
  sleep "$((attempt * 5))"
done
export ANDROID_USER_HOME="$HOME/.android"
export ANDROID_AVD_HOME="$ANDROID_USER_HOME/avd"
mkdir -p "$ANDROID_AVD_HOME"
echo no | avdmanager create avd -n reader -k "$IMAGE" --device pixel_6 --force
if ! test -e "$ANDROID_AVD_HOME/reader.ini"; then
  ini=$(find "$HOME" "$RUNNER_TEMP" -name reader.ini -print -quit)
  test -f "$ini"
  export ANDROID_AVD_HOME="$(dirname "$ini")"
fi
emulator -list-avds | grep -Fx reader
xvfb-run -a emulator -avd reader -no-window -no-snapshot -no-audio -no-boot-anim -gpu swangle -feature -Vulkan -cores 2 -memory 3072 -camera-back none -camera-front none >screen-check/boot.log 2>&1 &
finish() {
  adb logcat -b crash -d > screen-check/crash.log || true
  adb shell dumpsys activity exit-info "$PACKAGE" > screen-check/exits.txt || true
  adb exec-out screencap -p > screen-check/end.png || true
  adb emu kill || true
}
trap finish EXIT
pid=$!
for _ in {1..60}; do
  if ! kill -0 "$pid" 2>/dev/null; then tail -30 screen-check/boot.log; exit 1; fi
  if adb devices | grep -q 'emulator-.*device$'; then break; fi
  sleep 2
done
timeout 90 adb wait-for-device
timeout 300 bash -c 'until adb shell getprop sys.boot_completed | grep -q 1; do sleep 2; done'
adb shell input keyevent KEYCODE_WAKEUP
adb shell wm dismiss-keyguard
# Keep the display profile stable through the first hardware-accelerated frame.
sleep 5
# Exercise a compact 320dp phone and a 400dp phone.
if [[ "$SUITE" == fixture && "$API" == 35 ]]; then adb shell wm size 864x1920; fi
adb shell wm density 432
# Validate the dark app treatment against the independently light website.
if [[ "$API" == 37.0 && "$SUITE" != upgrade ]]; then adb shell cmd uimode night yes; fi
gestures=com.android.internal.systemui.navbar.gestural
if adb shell cmd overlay list | grep -F "$gestures"; then
  adb shell cmd overlay enable-exclusive --category "$gestures"
fi
echo "Device: $(adb shell getprop ro.build.version.release), API $(adb shell getprop ro.build.version.sdk)"
test "$(adb shell getprop ro.build.version.sdk)" = "${API%%.*}"
adb shell settings put system screen_off_timeout 1200000
adb shell settings put global window_animation_scale 0
adb shell settings put global transition_animation_scale 0
adb shell settings put global animator_duration_scale 1
if [[ "$SUITE" == site ]]; then
  adb shell cmd connectivity airplane-mode disable
else
  adb shell cmd connectivity airplane-mode enable
fi
adb shell dumpsys webviewupdate | tee screen-check/webview.txt
adb logcat -c
if [[ "$SUITE" != upgrade ]]; then
  [[ -z "$(adb shell pm list packages "$PACKAGE")" ]]
  adb install "$APK"
  adb shell dumpsys package "$PACKAGE" | grep 'versionCode=163 '
fi
CANDIDATE=163 python3 -u qa/edge161.py
adb shell pidof "$PACKAGE"
if [[ "$SUITE" != site ]]; then test "$(adb shell settings get global airplane_mode_on)" = 1; fi
adb logcat -b crash -d > screen-check/crash.log
if grep -Fq "$PACKAGE" screen-check/crash.log; then
  cat screen-check/crash.log
  exit 1
fi
echo "PASS $SUITE API $API, process alive, no app crash"
