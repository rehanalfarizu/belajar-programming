use axum::{
    Json, Router,
    extract::Path,
    http::StatusCode,
    response::{IntoResponse, Response},
};
use rustavel_core::route::routing::Route;

async fn status(Path(layanan): Path<String>) -> Response {
    match layanan.as_str() {
        "booking" => {
            Json(serde_json::json!({"layanan": "booking", "status": "siap"})).into_response()
        }
        _ => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({"pesan": "Layanan tidak dikenal"})),
        )
            .into_response(),
    }
}

pub fn router() -> Router {
    let mut routes: Route<()> = Route::new();
    routes.group(|group| {
        group.prefix("/api");
        group.get("/status/{layanan}", status).name("status.show");
    });
    routes.build().expect("rute praktikum harus valid").router
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::{body::Body, body::to_bytes, http::Request};
    use serde_json::json;
    use tower::ServiceExt;

    #[tokio::test]
    async fn layanan_dikenal_menghasilkan_json() {
        let request = Request::get("/api/status/booking")
            .body(Body::empty())
            .unwrap();
        let response = router().oneshot(request).await.unwrap();

        assert_eq!(response.status(), StatusCode::OK);
        let body = to_bytes(response.into_body(), 4096).await.unwrap();
        assert_eq!(
            serde_json::from_slice::<serde_json::Value>(&body).unwrap(),
            json!({"layanan": "booking", "status": "siap"})
        );
    }

    #[tokio::test]
    async fn layanan_asing_menghasilkan_pesan_json() {
        let request = Request::get("/api/status/lain")
            .body(Body::empty())
            .unwrap();
        let response = router().oneshot(request).await.unwrap();

        assert_eq!(response.status(), StatusCode::NOT_FOUND);
        let body = to_bytes(response.into_body(), 4096).await.unwrap();
        assert_eq!(
            serde_json::from_slice::<serde_json::Value>(&body).unwrap(),
            json!({"pesan": "Layanan tidak dikenal"})
        );
    }

    #[tokio::test]
    async fn path_tanpa_prefix_tidak_cocok_dengan_rute() {
        let request = Request::get("/status/booking").body(Body::empty()).unwrap();
        let response = router().oneshot(request).await.unwrap();

        assert_eq!(response.status(), StatusCode::NOT_FOUND);
        let body = to_bytes(response.into_body(), 4096).await.unwrap();
        assert!(body.is_empty());
    }
}
