#!/usr/bin/env bash
set -euo pipefail

station="${1:-lid-04}"
if [[ "$station" =~ ^[a-z]{3}-[0-9]{2}$ ]]; then
    printf 'Reading for %s\n' "$station"
fi
