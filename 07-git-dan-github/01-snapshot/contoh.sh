#!/usr/bin/env bash
set -euo pipefail
source "$(dirname "$0")/../lab.sh"

buat_repo "$lab/latihan"
cd "$lab/latihan"
printf '%s\n' 'Awal' > catatan.txt
commit_catatan 'Simpan catatan awal'
printf '%s\n' 'Perubahan calon commit' >> catatan.txt
git add catatan.txt
printf '%s\n' 'Perubahan berikutnya' >> catatan.txt
git status --short
git diff --cached --numstat
git diff --numstat
