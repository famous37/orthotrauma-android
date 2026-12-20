#!/usr/bin/env bash
# Export screenshots to opaque 24-bit PNG. Keep every original pixel and the full display.
set -euo pipefail
for lang in uk en; do
  folder="${lang}157/store/$lang"
  mkdir -p "screens/$lang"
  i=0
  for shot in 01-home 12-digit 02-duty 05-calculators 08-diabetes 06-medicines 11-protocols 03-atlas; do
    i=$((i+1))
    src="$folder/$shot.png"
    name=$(printf "%02d-%s" "$i" "${shot#*-}")
    dst="screens/$lang/$name.png"
    test "$(identify -format '%wx%h' "$src")" = 1080x1920
    convert "$src" -alpha off -strip "PNG24:$dst"
    cmp <(convert "$src" -alpha off -depth 8 rgb:-) <(convert "$dst" -depth 8 rgb:-)
  done
done
