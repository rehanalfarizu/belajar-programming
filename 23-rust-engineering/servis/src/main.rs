use std::io;

#[tokio::main]
async fn main() -> io::Result<()> {
    tracing_subscriber::fmt().init();
    let listener = tokio::net::TcpListener::bind("127.0.0.1:32123").await?;
    tracing::info!(address = %listener.local_addr()?, "layanan latihan");
    axum::serve(listener, akademi_rust_servis::app())
        .with_graceful_shutdown(async {
            if let Err(error) = tokio::signal::ctrl_c().await {
                tracing::error!(%error, "gagal menerima sinyal penghentian");
            }
        })
        .await
}
