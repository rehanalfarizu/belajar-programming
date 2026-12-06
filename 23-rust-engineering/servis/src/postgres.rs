use sqlx::PgPool;

/// Menyimpan semua ringkasan dalam satu transaksi.
pub async fn store(pool: &PgPool, rows: &[(&str, i32)]) -> Result<(), sqlx::Error> {
    let mut transaction = pool.begin().await?;
    for (sku, units) in rows {
        if let Err(error) = sqlx::query("INSERT INTO rust_stock (sku, units) VALUES ($1, $2)")
            .bind(sku)
            .bind(units)
            .execute(&mut *transaction)
            .await
        {
            transaction.rollback().await?;
            return Err(error);
        }
    }
    transaction.commit().await
}
