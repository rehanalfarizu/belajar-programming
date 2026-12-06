use akademi_rust_servis::app;
use axum::{
    body::{Body, to_bytes},
    http::{Request, StatusCode},
};
use tower::ServiceExt;

async fn send(json: String) -> (StatusCode, String) {
    let request = Request::post("/summary")
        .header("content-type", "application/json")
        .body(Body::from(json))
        .unwrap();
    let response = app().oneshot(request).await.unwrap();
    let status = response.status();
    let bytes = to_bytes(response.into_body(), 16_384).await.unwrap();
    (status, String::from_utf8(bytes.to_vec()).unwrap())
}

#[tokio::test]
async fn converts_rows_to_structured_totals() {
    let response = send(r#"{"csv":"A,2\nA,5"}"#.into()).await;
    assert_eq!(response, (StatusCode::OK, r#"{"totals":{"A":7}}"#.into()));
}

#[tokio::test]
async fn checks_body_shape_and_redacts_bad_input() {
    let response = send(r#"{"csv":"pelajar,tidak-valid"}"#.into()).await;
    assert_eq!(
        response,
        (
            StatusCode::UNPROCESSABLE_ENTITY,
            r#"{"code":"invalid_stock","line":1}"#.into()
        )
    );
    let response = send(r#"{"csv":"A,2","debug":true}"#.into()).await;
    assert_eq!(response.0, StatusCode::UNPROCESSABLE_ENTITY);
    let response = send(format!(r#"{{"csv":"{}"}}"#, "x".repeat(9_000))).await;
    assert_eq!(response.0, StatusCode::PAYLOAD_TOO_LARGE);
}
