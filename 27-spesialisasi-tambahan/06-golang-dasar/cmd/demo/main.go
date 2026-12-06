package main

import (
	"fmt"
	"log"

	stok "example.com/akademi/stok"
)

func main() {
	daftar := []stok.Barang{{Kode: "A", Unit: 2}, {Kode: "B", Unit: 1}, {Kode: "A", Unit: 3}}
	total, err := stok.Ringkas(daftar)
	if err != nil {
		log.Fatal(err)
	}
	fmt.Printf("A = %d, B = %d\n", total["A"], total["B"])
}
