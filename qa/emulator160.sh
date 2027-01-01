#!/usr/bin/env bash
# Run on an isolated GitHub-hosted Linux runner only.
set -euo pipefail
test "${GITHUB_ACTIONS:-}" = true
PACKAGE=com.drshlemko.orthotrauma.internal
APK=candidate/OrthoTrauma-1.3.0-internal.30.apk
CERT=5de203fe3edd88344108d5889698418a588648f87bb8379c301f4c29619b4c6e
TOOLS="$ANDROID_HOME/build-tools/36.0.0"
mkdir -p screen-check
verify_apk() {
  local file="$1" code="$2" version="$3" info
  (cd "$(dirname "$file")" && sha256sum -c SHA256SUMS.txt)
  "$TOOLS/apksigner" verify --print-certs "$file" | tee "screen-check/cert-$code.txt"
  grep -Fqi "certificate SHA-256 digest: $CERT" "screen-check/cert-$code.txt"
  "$TOOLS/aapt" dump badging "$file" > "screen-check/info-$code.txt"
  info=$(head -n1 "screen-check/info-$code.txt")
  echo "$info"
  [[ "$info" == *"name='$PACKAGE' versionCode='$code' versionName='$version'"* ]]
}
if [[ "$SUITE" == fixture ]]; then
  APK=app/build/outputs/apk/debug/app-debug.apk
else
  verify_apk "$APK" 160 1.3.0-internal.30
fi
if [[ "$SUITE" == upgrade ]]; then
  verify_apk previous/OrthoTrauma-1.3.0-internal.29.apk 159 1.3.0-internal.29
fi
if [[ "$SUITE" == compat || "$SUITE" == legacy ]]; then
  curl -fsSL --retry 3 'https://github.com/famous37/orthotrauma-android/releases/download/v1.3.0/OrthoTrauma-158.apk' -o stable.apk
  echo '7e30c950b5e656e6280a8294dc7cb4076d1e0c81f8e4211e68f843a6ec787b51  stable.apk' | sha256sum -c -
  "$TOOLS/apksigner" verify --print-certs stable.apk > screen-check/cert-stable.txt
  grep -Fqi "certificate SHA-256 digest: $CERT" screen-check/cert-stable.txt
fi
echo '1f562660a20cab6e2def9162855e78bc9554172364b83121a97cd60a2011ec4a  candidate/OrthoTrauma-1.3.0-internal.30.apk' | sha256sum -c -
export BACKEND=swangle
export PATH="$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"
IMAGE="system-images;android-${API};default;x86_64"
if [[ "$SUITE" == legacy ]]; then IMAGE="system-images;android-${API};google_apis;x86_64"; fi
if ! test -w /dev/kvm; then sudo chgrp "$(id -gn)" /dev/kvm && sudo chmod g+rw /dev/kvm; fi
sdkmanager --install 'emulator' 'platform-tools' "$IMAGE" >/dev/null
export ANDROID_USER_HOME="$HOME/.android"
export ANDROID_AVD_HOME="$ANDROID_USER_HOME/avd"
mkdir -p "$ANDROID_AVD_HOME"
mkdir -p clinical-screens
if [[ "$SUITE" == compat && ( "$API" == 29 || "$API" == 30 ) ]]; then
  bash qa/webview159.sh
fi
echo no | avdmanager create avd -n reader -k "$IMAGE" --device pixel_6 --force
if ! test -e "$ANDROID_AVD_HOME/reader.ini"; then
  ini=$(find "$HOME" "$RUNNER_TEMP" -name reader.ini -print -quit)
  test -f "$ini"
  export ANDROID_AVD_HOME="$(dirname "$ini")"
fi
emulator -list-avds | grep -Fx reader
mkdir -p clinical-screens
# Use the emulator's supported GLES translation path. Legacy
# swiftshader_indirect crashes the host process on headless Linux.
emulator -help-gpu >clinical-screens/gpu.txt 2>&1 || true
xvfb-run -a emulator -avd reader -no-window -no-snapshot -no-audio -no-boot-anim -gpu "$BACKEND" -feature -Vulkan -cores 2 -memory 3072 -camera-back none -camera-front none >clinical-screens/boot.log 2>&1 &
finish() {
  adb logcat -b crash -d > screen-check/crash.log || true
  adb shell dumpsys activity exit-info "$PACKAGE" > screen-check/exits.txt || true
  adb exec-out screencap -p > screen-check/end.png || true
  adb emu kill || true
}
trap finish EXIT
pid=$!
for _ in {1..60}; do
  if ! kill -0 "$pid" 2>/dev/null; then tail -30 clinical-screens/boot.log; exit 1; fi
  if adb devices | grep -q 'emulator-.*device$'; then break; fi
  sleep 2
done
timeout 90 adb wait-for-device
timeout 300 bash -c 'until adb shell getprop sys.boot_completed | grep -q 1; do sleep 2; done'
adb shell input keyevent KEYCODE_WAKEUP
adb shell wm dismiss-keyguard
# Keep the display profile stable through the first hardware-accelerated frame.
sleep 5
if [[ "$BACKEND" == "swangle" ]]; then
  if [[ "$SUITE" != "clinical" && "$SUITE" != "upgrade" ]]; then
    adb shell wm size reset
  else
    adb shell wm size 1080x2404
  fi
  adb shell wm density 432
  gestures=com.android.internal.systemui.navbar.gestural
  if adb shell cmd overlay list | grep -F "$gestures"; then
    adb shell cmd overlay enable-exclusive --category "$gestures"
  fi
else
  adb shell wm size 810x1800
  adb shell wm density 324
fi

echo "Device: $(adb shell getprop ro.build.version.release), API $(adb shell getprop ro.build.version.sdk)"
test "$(adb shell getprop ro.build.version.sdk)" = "${API%%.*}"
adb shell settings put system screen_off_timeout 1200000
adb shell settings put global window_animation_scale 0
adb shell settings put global transition_animation_scale 0
adb shell settings put global animator_duration_scale 1
if [[ "$SUITE" == site ]]; then
  adb shell cmd connectivity airplane-mode disable
elif [[ "$API" == 29 || "$API" == 30 ]]; then
  adb shell svc wifi disable
  adb shell svc data disable
  adb shell settings put global airplane_mode_on 1
else
  adb shell cmd connectivity airplane-mode enable
fi
adb shell dumpsys webviewupdate | tee screen-check/webview-original.txt
if [[ "$SUITE" == compat && ( "$API" == 29 || "$API" == 30 ) ]]; then
  adb install -r "$RUNNER_TEMP/aosp-webview.apk"
  sleep 2
  adb shell dumpsys webviewupdate | tee screen-check/webview-updated.txt
fi
adb logcat -c
if [[ "$SUITE" == upgrade ]]; then
  python3 -u qa/upgrade160.py
else
  [[ -z "$(adb shell pm list packages "$PACKAGE")" ]]
  if [[ "$SUITE" == compat || "$SUITE" == legacy ]]; then adb install stable.apk; fi
  adb install "$APK"
  adb shell dumpsys package "$PACKAGE" | grep 'versionCode=160 '
  echo "PASS clean install 160"
  if [[ "$SUITE" == site || "$SUITE" == fixture ]]; then
    python3 -u qa/site160.py
  elif [[ "$SUITE" == clinical ]]; then
    python3 -u qa/clinical_device.py
  elif [[ "$SUITE" == compat || "$SUITE" == legacy ]]; then
    python3 -u qa/compat159.py
  elif [[ "$SUITE" == quick ]]; then
    python3 -u qa/quick159.py
  else
    python3 qa/reader_display.py
    if [[ "$SUITE" == articles ]]; then
      python3 -u qa/article_device.py
    else
      python3 -u qa/reader_stress.py "$PACKAGE" "$SUITE"
    fi
  fi
fi
adb shell pidof "$PACKAGE"
if [[ "$SUITE" != site ]]; then test "$(adb shell settings get global airplane_mode_on)" = 1; fi
adb logcat -b crash -d > screen-check/crash.log
if grep -Fq "$PACKAGE" screen-check/crash.log; then
  cat screen-check/crash.log
  exit 1
fi
echo "PASS $SUITE API $API, process alive, no app crash"
