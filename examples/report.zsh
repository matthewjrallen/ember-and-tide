#!/usr/bin/env zsh
set -euo pipefail

typeset -A stations=(lid-04 'Lido East' bay-07 'South Bay')
for id in ${(ok)stations}; do
  printf '%s: %s\n' "$id" "$stations[$id]"
done
