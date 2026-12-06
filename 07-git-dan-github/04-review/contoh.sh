#!/usr/bin/env bash
set -euo pipefail
source "$(dirname "$0")/../lab.sh"

buat_repo "$lab/latihan"
cd "$lab/latihan"
printf '%s\n' 'Panduan kerja' > catatan.txt
commit_catatan 'Awali panduan'
git switch --quiet -c perjelas-panduan
printf '%s\n' 'Periksa hasil setiap langkah' >> catatan.txt
commit_catatan 'Tambah cek hasil'
git diff --name-only main...HEAD
printf 'Commit usulan: '
git rev-list --count main..HEAD
