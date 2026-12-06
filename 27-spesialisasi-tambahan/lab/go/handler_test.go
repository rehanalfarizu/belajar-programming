package status

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestStatus(t *testing.T) {
	handler := Handler()
	known := httptest.NewRecorder()
	handler.ServeHTTP(known, httptest.NewRequest(http.MethodGet, "/status/booking", nil))
	var got report
	if err := json.Unmarshal(known.Body.Bytes(), &got); err != nil {
		t.Fatal(err)
	}
	if known.Code != http.StatusOK || got != (report{Service: "booking", Ready: true}) {
		t.Fatalf("hasil tak sesuai: %v, %+v", known.Code, got)
	}
	unknown := httptest.NewRecorder()
	handler.ServeHTTP(unknown, httptest.NewRequest(http.MethodGet, "/status/lain", nil))
	if unknown.Code != http.StatusNotFound {
		t.Fatalf("status layanan asing: %d", unknown.Code)
	}
}
