package stok

import "fmt"

type Barang struct {
	Kode string
	Unit int
}

func Ringkas(daftar []Barang) (map[string]int, error) {
	hasil := make(map[string]int)
	for _, barang := range daftar {
		if barang.Kode == "" || barang.Unit < 0 {
			return nil, fmt.Errorf("barang tidak valid dengan kode %q", barang.Kode)
		}
		hasil[barang.Kode] += barang.Unit
	}
	return hasil, nil
}
