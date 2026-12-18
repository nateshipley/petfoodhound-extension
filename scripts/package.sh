#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
EXT_DIR="$ROOT_DIR/extension"
DIST_DIR="$ROOT_DIR/dist"
VERSION="$(python3 -c "import json; print(json.load(open('$EXT_DIR/manifest.json'))['version'])")"

mkdir -p "$DIST_DIR"
OUT_ZIP="$DIST_DIR/petfoodhound-extension-v${VERSION}.zip"
rm -f "$OUT_ZIP"

(
  cd "$EXT_DIR"
  zip -r "$OUT_ZIP" manifest.json popup.html popup.css popup.js icons/ -x "*.DS_Store"
)

echo "Built $OUT_ZIP"
