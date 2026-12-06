use std::thread;

#[derive(Debug, PartialEq, Eq)]
pub enum WorkError {
    InvalidWorkers,
    WorkerStopped,
}

pub fn sum_parallel(values: &[u16], workers: usize) -> Result<u64, WorkError> {
    if !(1..=16).contains(&workers) {
        return Err(WorkError::InvalidWorkers);
    }
    if values.is_empty() {
        return Ok(0);
    }
    let size = values.len().div_ceil(workers);
    thread::scope(|scope| {
        let mut handles = Vec::new();
        for chunk in values.chunks(size) {
            handles.push(
                scope.spawn(move || chunk.iter().map(|&value| u64::from(value)).sum::<u64>()),
            );
        }
        let mut sum = 0;
        for handle in handles {
            sum += handle.join().map_err(|_| WorkError::WorkerStopped)?;
        }
        Ok(sum)
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn uneven_work_matches_serial_result() {
        let values = [9, 5, 21, 2, 7, 12, 4];
        let wanted: u64 = values.iter().map(|&value| u64::from(value)).sum();
        assert_eq!(sum_parallel(&values, 3), Ok(wanted));
        assert_eq!(sum_parallel(&values, 16), Ok(wanted));
        assert_eq!(sum_parallel(&[], 3), Ok(0));
        assert_eq!(sum_parallel(&values, 0), Err(WorkError::InvalidWorkers));
    }
}
