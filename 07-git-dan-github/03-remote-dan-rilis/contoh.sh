#!/usr/bin/env bash
set -euo pipefail
source "$(dirname "$0")/../lab.sh"

git init --quiet --template= --bare --initial-branch=main "$lab/pusat.git"
buat_repo "$lab/pengirim"
cd "$lab/pengirim"
printf '%s\n' 'Versi awal' > catatan.txt
commit_catatan 'Simpan sumber'
git remote add origin "$lab/pusat.git"
git push --quiet -u origin main
git clone --quiet --template= "$lab/pusat.git" "$lab/pemeriksa"
printf '%s\n' 'Versi rilis' >> catatan.txt
commit_catatan 'Tandai perubahan siap'
git tag -a v0.1.0 -m 'Rilis latihan'
git push --quiet origin main v0.1.0

git -C "$lab/pemeriksa" fetch --quiet --tags origin
git -C "$lab/pemeriksa" show HEAD:catatan.txt
git -C "$lab/pemeriksa" merge --quiet --ff-only origin/main
git -C "$lab/pemeriksa" show v0.1.0:catatan.txt
