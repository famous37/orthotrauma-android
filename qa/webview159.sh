#!/usr/bin/env bash
# Run only on an ephemeral CI runner. Get the standalone AOSP WebView
# from the same official Android SDK image used in the Android 15 tests.
set -euo pipefail
test "${GITHUB_ACTIONS:-}" = true
IMAGE35='system-images;android-35;default;x86_64'
sdkmanager --install "$IMAGE35" >/dev/null
echo no | avdmanager create avd -n provider35 -k "$IMAGE35" --device pixel_6 --force
xvfb-run -a emulator -avd provider35 -port 5560 -no-window -no-snapshot -no-audio -no-boot-anim -gpu swangle -feature -Vulkan -cores 2 -memory 3072 -camera-back none -camera-front none >clinical-screens/provider35.log 2>&1 &
provider_pid=$!
trap 'adb -s emulator-5560 emu kill || true' EXIT
timeout 140 adb -s emulator-5560 wait-for-device
timeout 300 bash -c 'until adb -s emulator-5560 shell getprop sys.boot_completed | grep -q 1; do sleep 2; done'
path=$(adb -s emulator-5560 shell pm path com.android.webview | tr -d '\r')
[[ "$path" == package:/*.apk && "$path" != *$'\n'* ]]
adb -s emulator-5560 pull "${path#package:}" "$RUNNER_TEMP/aosp-webview.apk"
adb -s emulator-5560 emu kill
trap - EXIT
wait "$provider_pid" || true
"$ANDROID_HOME/build-tools/36.0.0/apksigner" verify --print-certs "$RUNNER_TEMP/aosp-webview.apk"
