#!/usr/bin/env bash
set -euo pipefail
source "$(dirname "$0")/../lab.sh"

buat_repo "$lab/latihan"
cd "$lab/latihan"
printf '%s\n' 'Waktu: 09.00' > catatan.txt
commit_catatan 'Catat waktu awal'
git switch --quiet -c fitur
printf '%s\n' 'Waktu: 10.00' > catatan.txt
commit_catatan 'Usul waktu baru'
git switch --quiet main
printf '%s\n' 'Waktu: 08.00' > catatan.txt
commit_catatan 'Koreksi waktu utama'

if git merge fitur > "$lab/merge.txt" 2>&1; then
  exit 1
fi
git status --short
printf '%s\n' 'Waktu: 08.30' > catatan.txt
commit_catatan 'Sepakati waktu'
git show HEAD:catatan.txt
git rev-list --parents -n 1 HEAD | awk '{ print NF - 1 " induk" }'
