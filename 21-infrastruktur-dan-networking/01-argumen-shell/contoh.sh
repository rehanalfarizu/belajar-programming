set -- 'laporan toko.txt' 'stok.json'
printf 'Jumlah: %s\n' "$#"
printf 'Pertama: %s\n' "$1"
printf '<%s>\n' "$@"
