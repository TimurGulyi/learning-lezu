#!/bin/bash
#
# Build eSpeak-NG 1.52.0 (same version Homebrew ships on the Mac) into
# /tmp/espeak on a Linux sandbox where apt install is impossible (no root)
# and ports.ubuntu.com is off the egress allowlist. Idempotent: exits fast
# if a working espeak-ng with the Eastern Armenian voice is already around.
# Cold build takes ~2-3 minutes. Needs: gcc, make, pip (for cmake), github.com.
set -euo pipefail
PREFIX=/tmp/espeak
have_hy() { "$1" --voices=hy 2>/dev/null | grep -qiE "East[ _]Armenia"; }
if [ -x "$PREFIX/bin/espeak-ng" ] && have_hy "$PREFIX/bin/espeak-ng"; then
  echo "espeak-ng already built at $PREFIX"; exit 0
fi
if command -v espeak-ng >/dev/null 2>&1 && have_hy espeak-ng; then
  echo "system espeak-ng already present"; exit 0
fi
export PATH="$HOME/.local/bin:$PATH"
command -v cmake >/dev/null 2>&1 || pip3 install --quiet cmake
SRC="$(mktemp -d)/espeak-ng"
git clone --quiet --depth 1 --branch 1.52.0 https://github.com/espeak-ng/espeak-ng.git "$SRC"
cmake -S "$SRC" -B "$SRC/build" -DCMAKE_BUILD_TYPE=Release \
  -DCMAKE_INSTALL_PREFIX="$PREFIX" \
  -DUSE_MBROLA=OFF -DUSE_SPEECHPLAYER=OFF -DUSE_ASYNC=OFF >/dev/null
cmake --build "$SRC/build" -j4 >/dev/null 2>&1
cmake --install "$SRC/build" >/dev/null
rm -rf "$(dirname "$SRC")"
"$PREFIX/bin/espeak-ng" --version
