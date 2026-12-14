#!/usr/bin/env bash
# Zeta IME Nightly One-Line Installer for Linux Wayland
# https://zetatype.com  |  https://github.com/lxbme/Zeta
#
# Usage:
#   curl -fsSL https://zetatype.com/install-nightly.sh | bash
#   curl -fsSL https://zetatype.com/install-nightly.sh | bash -s -- [OPTIONS]

set -euo pipefail

ZETA_INSTALL_SCRIPT_URL="${ZETA_INSTALL_SCRIPT_URL:-https://zetatype.com/install.sh}"
TMP_SCRIPT="$(mktemp "${TMPDIR:-/tmp}/zeta-install.XXXXXX.sh")"
trap 'rm -f "${TMP_SCRIPT}"' EXIT

if command -v curl >/dev/null 2>&1; then
  curl -fsSL --retry 3 --retry-delay 1 -o "${TMP_SCRIPT}" "${ZETA_INSTALL_SCRIPT_URL}"
elif command -v wget >/dev/null 2>&1; then
  wget -q --tries=3 -O "${TMP_SCRIPT}" "${ZETA_INSTALL_SCRIPT_URL}"
else
  printf '[ERR] Neither curl nor wget is installed. Please install curl and retry.\n' >&2
  exit 1
fi

ZETA_VERSION="${ZETA_VERSION:-nightly}" bash "${TMP_SCRIPT}" "$@"
