package main

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestStatus(t *testing.T) {
	t.Setenv("APP_KEY", "01234567890123456789012345678901")
	app := boot()
	t.Cleanup(func() {
		if err := app.Shutdown(); err != nil {
			t.Error(err)
		}
	})
	handler := app.MakeRoute()
	kasus := []struct {
		path  string
		kode  int
		kunci string
		nilai string
	}{
		{"/api/status/booking", http.StatusOK, "status", "siap"},
		{"/api/status/lain", http.StatusNotFound, "pesan", "Layanan tidak dikenal"},
	}
	for _, k := range kasus {
		t.Run(k.path, func(t *testing.T) {
			w := httptest.NewRecorder()
			r := httptest.NewRequest(http.MethodGet, k.path, nil)
			handler.ServeHTTP(w, r)

			if w.Code != k.kode {
				t.Fatalf("status %d, mengharapkan %d", w.Code, k.kode)
			}
			var isi map[string]string
			if err := json.Unmarshal(w.Body.Bytes(), &isi); err != nil {
				t.Fatalf("respons harus JSON: %v", err)
			}
			if isi[k.kunci] != k.nilai {
				t.Fatalf("%s = %q, mengharapkan %q", k.kunci, isi[k.kunci], k.nilai)
			}
		})
	}
}
