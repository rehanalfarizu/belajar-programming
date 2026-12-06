package main

import (
	"errors"
	"log"
	"net/http"
	"os"
	"time"

	contracts "github.com/goravel/framework/contracts/foundation"
	ghttp "github.com/goravel/framework/contracts/http"
	routing "github.com/goravel/framework/contracts/route"
	"github.com/goravel/framework/foundation"
	frameworkhttp "github.com/goravel/framework/http"
	frameworklog "github.com/goravel/framework/log"
	"github.com/goravel/framework/route"
	"github.com/goravel/framework/validation"
	"github.com/goravel/framework/view"
	"github.com/goravel/gin"
	ginfacades "github.com/goravel/gin/facades"
)

func status(ctx ghttp.Context) ghttp.Response {
	if ctx.Request().Route("layanan") != "booking" {
		return ctx.Response().Json(http.StatusNotFound, map[string]string{"pesan": "Layanan tidak dikenal"})
	}

	return ctx.Response().Json(http.StatusOK, map[string]string{"layanan": "booking", "status": "siap"})
}

func boot() contracts.Application {
	return foundation.Setup().
		WithProviders(func() []contracts.ServiceProvider {
			return []contracts.ServiceProvider{
				&frameworklog.ServiceProvider{}, &frameworkhttp.ServiceProvider{},
				&validation.ServiceProvider{}, &view.ServiceProvider{},
				&route.ServiceProvider{}, &gin.ServiceProvider{},
			}
		}).
		WithConfig(func() {
			config := foundation.App.MakeConfig()
			config.Add("app.debug", false)
			config.Add("http.default", "gin")
			config.Add("http.drivers.gin.route", func() (routing.Route, error) {
				return ginfacades.Route("gin"), nil
			})
		}).
		WithRouting(func() {
			foundation.App.MakeRoute().Get("/api/status/{layanan}", status)
		}).
		Create()
}

func main() {
	if len(os.Getenv("APP_KEY")) != 32 {
		log.Fatal("isi APP_KEY dengan 32 karakter khusus praktikum")
	}
	app := boot()
	defer app.Shutdown()
	server := http.Server{
		Addr: "127.0.0.1:8082", Handler: app.MakeRoute(),
		ReadHeaderTimeout: 5 * time.Second,
	}
	go func() {
		<-app.Context().Done()
		if err := server.Close(); err != nil {
			log.Printf("gagal menutup server: %v", err)
		}
	}()
	log.Printf("server praktikum mendengarkan di http://%s", server.Addr)
	if err := server.ListenAndServe(); !errors.Is(err, http.ErrServerClosed) {
		log.Fatal(err)
	}
}
