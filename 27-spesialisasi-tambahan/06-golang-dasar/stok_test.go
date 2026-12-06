package stok

import (
	"reflect"
	"testing"
)

func TestRingkas(t *testing.T) {
	kasus := []struct {
		nama  string
		input []Barang
		ingin map[string]int
	}{
		{"kode berulang", []Barang{{"A", 2}, {"B", 1}, {"A", 3}}, map[string]int{"A": 5, "B": 1}},
		{"kosong", nil, map[string]int{}},
		{"nol tetap sah", []Barang{{"A", 0}}, map[string]int{"A": 0}},
	}
	for _, k := range kasus {
		t.Run(k.nama, func(t *testing.T) {
			hasil, err := Ringkas(k.input)
			if err != nil || !reflect.DeepEqual(hasil, k.ingin) {
				t.Fatalf("mendapat (%v, %v), mengharapkan %v", hasil, err, k.ingin)
			}
		})
	}
}

func TestRingkasMenolakInputTidakValid(t *testing.T) {
	for _, barang := range []Barang{{"", 1}, {"A", -1}} {
		hasil, err := Ringkas([]Barang{{"B", 1}, barang})
		if err == nil || hasil != nil {
			t.Fatalf("mengharapkan error tanpa hasil parsial untuk %+v", barang)
		}
	}
}
