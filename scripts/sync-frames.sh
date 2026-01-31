#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

SRC_DIR="$ROOT_DIR/figma_exports/overview_ui_s1/FRAME"
DST_DIR="$ROOT_DIR/public/assets/frames"

mkdir -p "$DST_DIR"

if [[ ! -d "$SRC_DIR" ]]; then
  echo "Missing source directory: $SRC_DIR" >&2
  echo "Run the Figma export step to generate it." >&2
  exit 1
fi

cp -f "$SRC_DIR"/*.png "$DST_DIR"/
echo "Synced frames to $DST_DIR"

