#!/usr/bin/env bash
# Contact sheet: lays images out in a numbered grid so you can choose by eye.
#
#   FFMPEG=/path/to/ffmpeg bash sheet.sh <out.png> <columns> <image> [<image> ...]
#
# Prints "index filename" for each cell. Works in Git Bash on Windows (it
# converts paths with cygpath when that exists) and on macOS/Linux.
set -e
FF="${FFMPEG:-ffmpeg}"
out="$1"
cols="$2"
shift 2
w() { if command -v cygpath >/dev/null 2>&1; then cygpath -w "$1"; else printf '%s' "$1"; fi; }
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
i=0
for f in "$@"; do
  cell="$tmp/$(printf %03d $i).png"
  "$FF" -hide_banner -loglevel error -y -i "$(w "$f")" \
    -vf "scale=220:220:force_original_aspect_ratio=decrease,pad=230:230:(ow-iw)/2:(oh-ih)/2:color=0x202020,format=rgb24" \
    -update 1 "$(w "$cell")"
  echo "$i $(basename "$f")"
  i=$((i + 1))
done
rows=$(((i + cols - 1) / cols))
"$FF" -hide_banner -loglevel error -y -framerate 1 -i "$(w "$tmp")/%03d.png" \
  -vf "tile=${cols}x${rows}:padding=4:color=white" -frames:v 1 -update 1 "$(w "$out")"
