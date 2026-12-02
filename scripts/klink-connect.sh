#!/usr/bin/env bash
set -euo pipefail
# Run inside Linux (S26 Debian: proot-distro login --user klink debian).
if [[ $# != 1 || ! "$1" =~ ^[A-Za-z0-9_-]+$ ]]; then
  echo "Usage: klink-connect.sh CURRENT_KERNEL_BROWSER_SESSION_ID" >&2
  exit 2
fi
for dependency in kernel websocat ssh; do
  command -v "$dependency" >/dev/null || { echo "Missing: $dependency" >&2; exit 1; }
done
export KERNEL_PROJECT="${KERNEL_PROJECT:-p40c3q6ib5kvtzpp1fuaxut4}"
exec kernel browsers ssh "$1" -R 8792:127.0.0.1:8792
