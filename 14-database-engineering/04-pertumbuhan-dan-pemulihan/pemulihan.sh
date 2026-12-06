#!/usr/bin/env bash
set -euo pipefail

: "${PGDATABASE:?Isi PGDATABASE dengan database lab sumber.}"
: "${AKADEMI_DB_RESTORE:?Isi AKADEMI_DB_RESTORE dengan database lab tujuan yang kosong.}"
if [[ "$PGDATABASE" == "$AKADEMI_DB_RESTORE" ]]; then
  printf '%s\n' 'Pilih database tujuan yang berbeda dari sumber.' >&2
  exit 1
fi

archive_dir=$(mktemp -d)
trap 'rm -rf -- "$archive_dir"' EXIT

pg_dump --schema=akademi14 --format=custom --file="$archive_dir/akademi14.dump"
pg_restore --exit-on-error --no-owner --no-acl --dbname="$AKADEMI_DB_RESTORE" "$archive_dir/akademi14.dump"

query="SELECT format('%s ruang, %s pemesanan',
  (SELECT count(*) FROM akademi14.rooms), (SELECT count(*) FROM akademi14.bookings));"
original=$(psql -XAt -v ON_ERROR_STOP=1 --dbname="$PGDATABASE" -c "$query")
restored=$(psql -XAt -v ON_ERROR_STOP=1 --dbname="$AKADEMI_DB_RESTORE" -c "$query")
printf 'Sumber: %s\nPemulihan: %s\n' "$original" "$restored"
[[ "$original" == "$restored" ]]
