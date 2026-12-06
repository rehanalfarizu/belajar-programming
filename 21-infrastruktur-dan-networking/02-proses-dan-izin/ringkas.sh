#!/usr/bin/env bash

set -o pipefail
if [ "$#" -ne 1 ]; then
  printf '%s\n' 'pakai: bash ringkas.sh BERKAS' >&2
  exit 2
fi
path=$1
if [ ! -f "$path" ] || [ ! -r "$path" ]; then
  printf '%s\n' 'berkas tidak tersedia untuk dibaca' >&2
  exit 3
fi
LC_ALL=C awk '
  $0 == "READY" { ready++ }
  $0 == "ERROR" { errors++ }
  END { printf "READY=%d ERROR=%d\n", ready, errors }
' < "$path" | sed 's/ $//'
