#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
MANIFEST="$ROOT_DIR/manifest.json"
DIST_DIR="$ROOT_DIR/dist"

if [ ! -f "$MANIFEST" ]; then
  echo "Error: manifest.json not found at $MANIFEST" >&2
  exit 1
fi

VERSION="$(sed -n 's/.*"version"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' "$MANIFEST" | head -n 1)"
if [ -z "$VERSION" ]; then
  echo "Error: failed to read version from manifest.json" >&2
  exit 1
fi

ZIP_NAME="instagram-media-plus-v${VERSION}.zip"
ZIP_PATH="$DIST_DIR/$ZIP_NAME"

mkdir -p "$DIST_DIR"
rm -f "$ZIP_PATH"

(
  cd "$ROOT_DIR"
  zip -r "$ZIP_PATH" \
    manifest.json \
    background.js \
    content.js \
    README.md
)

echo "Created: $ZIP_PATH"
