use akademi_telemetri::{
    Reports,
    metrics::{ReadingBatch, reports_client::ReportsClient, reports_server::ReportsServer},
};
use tokio::{net::TcpListener, sync::oneshot, time::timeout};
use tokio_stream::wrappers::TcpListenerStream;
use tonic::{Code, Request, transport::Server};

#[tokio::test]
async fn sends_bounded_rpc_over_loopback_and_shuts_down() {
    let deadline = std::time::Duration::from_secs(3);
    let listener = TcpListener::bind("127.0.0.1:0").await.unwrap();
    let address = listener.local_addr().unwrap();
    let (stopping, stopped) = oneshot::channel();
    let worker = tokio::spawn(async move {
        Server::builder()
            .add_service(ReportsServer::new(Reports).max_decoding_message_size(8_192))
            .serve_with_incoming_shutdown(TcpListenerStream::new(listener), async {
                let _ = stopped.await;
            })
            .await
            .unwrap();
    });

    let mut client = timeout(
        deadline,
        ReportsClient::connect(format!("http://{address}")),
    )
    .await
    .unwrap()
    .unwrap();
    let mut request = Request::new(ReadingBatch {
        readings: vec![5, 7],
    });
    request.set_timeout(deadline);
    let result = client.count(request).await.unwrap().into_inner();
    assert_eq!((result.count, result.total), (2, 12));

    let mut bad = Request::new(ReadingBatch { readings: vec![] });
    bad.set_timeout(deadline);
    assert_eq!(
        client.count(bad).await.unwrap_err().code(),
        Code::InvalidArgument
    );
    drop(client);
    stopping.send(()).unwrap();
    timeout(deadline, worker).await.unwrap().unwrap();
}
