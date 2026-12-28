#!/usr/bin/env bash
# Makes the smaller copies of each photo that phones download (see src/lib/images.ts).
# Run after adding or replacing a photo: bun run image-sizes
# Only missing or outdated copies are made, and the originals are never touched.
# A photo without copies still works: every screen then downloads the original.
set -euo pipefail
cd "$(dirname "$0")/.."

OUT=src/image-sizes

resize() { # <width> <source> <name inside the width folder>
  local width=$1 source=$2 target="$OUT/$1/${3%.*}.webp"
  # A copy nearly as wide as the original saves nothing.
  [ "$(magick identify -format '%w' "$source")" -gt $((width * 115 / 100)) ] || return 0
  [ "$target" -nt "$source" ] && return 0
  mkdir -p "$(dirname "$target")"
  magick "$source" -resize "${width}x" -quality 80 -define webp:method=6 "$target"
  echo "  $target"
}
export -f resize
export OUT

{
  find src/content/products -name 'dish.webp' | while read -r f; do echo "400 $f ${f#src/}"; done
  find src/content/products -name '*.webp' ! -name 'dish*' | while read -r f; do echo "480 $f ${f#src/}"; done
  find src/content/blog -regex '.*/inline-.*\.\(webp\|jpe?g\|png\)' | while read -r f; do echo "800 $f ${f#src/}"; done
  {
    find src/content/services -name '*.webp'
    # Only the public photos that pages show; the rest are social-sharing images.
    grep -rhv 'ogImage' src --include='*.tsx' | grep -oE '/images/[A-Za-z0-9_-]+\.webp' | sort -u | sed 's#^#public#'
  } | while read -r f; do for w in 480 800 1200; do echo "$w $f ${f#src/}"; done; done
} | xargs -P 4 -L 1 bash -c 'resize "$@"' _
