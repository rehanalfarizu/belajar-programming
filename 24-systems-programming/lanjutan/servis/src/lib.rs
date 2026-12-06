use akademi_record_derive::RecordName;
use tonic::{Request, Response, Status};

pub mod metrics {
    tonic::include_proto!("metrics");
}

pub trait RecordName {
    const NAME: &'static str;
}

#[derive(RecordName)]
pub struct Reports;

#[tonic::async_trait]
impl metrics::reports_server::Reports for Reports {
    async fn count(
        &self,
        request: Request<metrics::ReadingBatch>,
    ) -> Result<Response<metrics::BatchResult>, Status> {
        let readings = request.into_inner().readings;
        if readings.is_empty() || readings.len() > 64 {
            return Err(Status::invalid_argument("jumlah bacaan harus 1–64"));
        }
        let count = readings.len() as u32;
        let total = readings.into_iter().map(u64::from).sum();
        tracing::info!(kind = Reports::NAME, count, "ringkasan latihan");
        Ok(Response::new(metrics::BatchResult { count, total }))
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[derive(RecordName)]
    struct Named<T>(T);

    #[test]
    fn derives_names_without_dropping_generics() {
        assert_eq!(Named::<u32>::NAME, "Named");
        assert_eq!(Reports::NAME, "Reports");
    }
}
