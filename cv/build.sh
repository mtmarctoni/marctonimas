#!/usr/bin/env bash
# Writes the two CV PDFs in public/transcripts/ from cv.en.html and cv.es.html
# with headless Chrome. Set CHROME to use another Chrome or Chromium binary.
set -euo pipefail

cd "$(dirname "$0")"
out_dir="../public/transcripts"

find_chrome() {
  local candidates=(
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    "$HOME"/Library/Caches/ms-playwright/chromium_headless_shell-*/chrome-*/headless_shell
  )
  local c
  for c in "${candidates[@]}"; do
    if [[ -x "$c" ]]; then
      printf '%s\n' "$c"
      return 0
    fi
  done
  return 1
}

chrome="${CHROME:-$(find_chrome || true)}"
if [[ -z "$chrome" ]]; then
  echo "No Chrome found. Set CHROME to a Chrome or Chromium binary." >&2
  exit 1
fi

# A throwaway profile, so an open Chrome window is never touched.
profile="$(mktemp -d)"
trap 'rm -rf "$profile"' EXIT

print_pdf() {
  local source="$1" target="$2"
  "$chrome" \
    --headless \
    --disable-gpu \
    --no-first-run \
    --no-default-browser-check \
    --disable-extensions \
    --user-data-dir="$profile" \
    --no-pdf-header-footer \
    --print-to-pdf="$target" \
    "file://$PWD/$source" 2>/dev/null
  echo "Wrote $target"
}

print_pdf cv.en.html "$out_dir/CV_MarcToniMas.pdf"
print_pdf cv.es.html "$out_dir/CV_MarcToniMas_ES.pdf"
