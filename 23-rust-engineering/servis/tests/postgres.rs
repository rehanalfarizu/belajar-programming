#![cfg(feature = "postgres")]

use akademi_rust_servis::postgres::store;
use sqlx::postgres::PgPoolOptions;

#[tokio::test]
#[ignore = "requires a new isolated PostgreSQL database"]
async fn invalid_batch_rolls_back_both_rows() -> Result<(), Box<dyn std::error::Error>> {
    let url = std::env::var("AKADEMI_RUST_TEST_URL")?;
    let pool = PgPoolOptions::new()
        .max_connections(1)
        .connect(&url)
        .await?;
    sqlx::query(
        "CREATE TABLE rust_stock (sku text PRIMARY KEY, units integer NOT NULL CHECK (units >= 0))",
    )
    .execute(&pool)
    .await?;
    store(&pool, &[("A", 3)]).await?;
    let failed = store(&pool, &[("B", 7), ("C", -1)]).await;
    assert!(failed.is_err());
    let rows: Vec<(String, i32)> = sqlx::query_as("SELECT sku, units FROM rust_stock ORDER BY sku")
        .fetch_all(&pool)
        .await?;
    assert_eq!(rows, [("A".into(), 3)]);
    pool.close().await;
    Ok(())
}
