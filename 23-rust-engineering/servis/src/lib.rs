use akademi_stok::summarize;
use axum::{
    Json, Router,
    extract::DefaultBodyLimit,
    http::StatusCode,
    response::{IntoResponse, Response},
    routing::{get, post},
};
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct Input {
    csv: String,
}

#[derive(Serialize)]
struct Totals<'a> {
    totals: BTreeMap<&'a str, u32>,
}

#[derive(Serialize)]
struct Invalid {
    code: &'static str,
    line: usize,
}

async fn summarize_stock(Json(input): Json<Input>) -> Response {
    match summarize(&input.csv) {
        Ok(totals) => Json(Totals { totals }).into_response(),
        Err(error) => (
            StatusCode::UNPROCESSABLE_ENTITY,
            Json(Invalid {
                code: "invalid_stock",
                line: error.line,
            }),
        )
            .into_response(),
    }
}

pub fn app() -> Router {
    Router::new()
        .route("/health", get(|| async { "ready" }))
        .route("/summary", post(summarize_stock))
        .layer(DefaultBodyLimit::max(8_192))
}

#[cfg(feature = "postgres")]
pub mod postgres;
