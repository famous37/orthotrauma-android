# OrthoTrauma 1.4.0 · Android 165

[APK](https://github.com/famous37/orthotrauma-android/releases/download/v1.4.0/OrthoTrauma-165.apk) · [Play Console package](https://github.com/famous37/orthotrauma-android/releases/download/v1.4.0/OrthoTrauma-Play-165.zip) · [Build and device tests](https://github.com/famous37/orthotrauma-android/actions/runs/53176789674)

The Android application ID is `com.drshlemko.orthotrauma`. Test 164 uses a separate application ID. Update an existing installation through its original channel.

## Live browser checks

On 1 January 2027 [the mobile Chromium test](../../qa/live165.py) loaded the current library and five articles from www.drshlemko.com. Each page passed at 400 and 320 CSS pixels in Ukrainian and 360 in English. It ran the app's own inset script, measured the toolbar edge, checked for shadows and hit-tested the toolbar in six states, then returned to the top. The article on acute compartment syndrome also passed the bottom dock checks. Native Android controls were represented by their layout offsets in this test.

- [Library](https://www.drshlemko.com/p/blog-page.html)
- [Acute compartment syndrome](https://www.drshlemko.com/2026/12/blog-post_31.html)
- [Thromboprophylaxis](https://www.drshlemko.com/2026/12/blog-post_30.html)
- [Limb amputations](https://www.drshlemko.com/2026/12/blog-post_29.html)
- [Diabetic foot](https://www.drshlemko.com/2026/12/diabetic-foot-limb-salvage-and-amputation.html)
- [Nonunion](https://www.drshlemko.com/2026/12/fracture-nonunion-and-pseudarthrosis.html)

## Signature

Run `apksigner verify --print-certs OrthoTrauma-165.apk` on the GitHub download. The expected SHA-256 certificate digest is `5de203fe3edd88344108d5889698418a588648f87bb8379c301f4c29619b4c6e`. Check the release files against SHA256SUMS.txt. Play may use its own app signing certificate.
