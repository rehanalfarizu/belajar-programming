package status

import (
	"encoding/json"
	"net/http"
)

type report struct {
	Service string `json:"service"`
	Ready   bool   `json:"ready"`
}

func Handler() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /status/{service}", func(w http.ResponseWriter, r *http.Request) {
		name := r.PathValue("service")
		if name != "booking" && name != "catalog" {
			http.NotFound(w, r)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(report{Service: name, Ready: true})
	})
	return mux
}
